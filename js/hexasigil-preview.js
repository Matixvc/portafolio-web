import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const host = document.getElementById('viewer');
const fallback = document.getElementById('fallback');
const status = document.getElementById('status');
const reset = document.getElementById('reset');
const zoomIn = document.getElementById('zoom-in');
const zoomOut = document.getElementById('zoom-out');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, .01, 100);
let renderer, controls, environment, resizeObserver, intersectionObserver, model;
let frame = 0, previous = 0, visible = true, disposed = false;
let failed = false, radius = 1;
const disposers = [];
const angularVelocity = new THREE.Vector2();
const orbit = new THREE.Spherical();
const offset = new THREE.Vector3();
const lastAngles = new THREE.Vector2();
const MAX_SPEED = 3.2;
const FRICTION = 0.85;
let dragging = false;
let dragSamples = [], zoom = 1, fittedDistance = 4;

function stopInertia() { angularVelocity.set(0, 0); }
function trackDrag() {
    if (!dragging || motion.matches) return;
    const now = performance.now();
    const angles = new THREE.Vector2(controls.getAzimuthalAngle(), controls.getPolarAngle());
    const turn = Math.atan2(Math.sin(angles.x - lastAngles.x), Math.cos(angles.x - lastAngles.x));
    const previousSample = dragSamples.at(-1);
    dragSamples.push({ time: now, theta: (previousSample?.theta || 0) + turn, phi: angles.y });
    while (dragSamples.length > 2 && now - dragSamples[0].time > 120) dragSamples.shift();
    const first = dragSamples[0], latest = dragSamples.at(-1);
    const elapsed = (now - first.time) / 1000;
    if (elapsed > .001) angularVelocity.set((latest.theta - first.theta) / elapsed, (latest.phi - first.phi) / elapsed).clampLength(0, MAX_SPEED);
    lastAngles.copy(angles);
}
function advanceOrbit(delta) {
    if (dragging || motion.matches || !delta) return;
    const decay = Math.exp(-FRICTION * delta);
    offset.copy(camera.position).sub(controls.target);
    orbit.setFromVector3(offset);
    orbit.theta += angularVelocity.x * (1 - decay) / FRICTION;
    orbit.phi += angularVelocity.y * (1 - decay) / FRICTION;
    orbit.phi = THREE.MathUtils.clamp(orbit.phi, controls.minPolarAngle, controls.maxPolarAngle);
    angularVelocity.x *= decay;
    angularVelocity.y *= decay;
    if (Math.abs(angularVelocity.x) < .001) angularVelocity.x = 0;
    if (Math.abs(angularVelocity.y) < .001) angularVelocity.y = 0;
    camera.position.copy(controls.target).add(offset.setFromSpherical(orbit));
}
function addEdgeLight(root) {
    const materials = new Set();
    root.traverse(object => [].concat(object.material || []).forEach(material => materials.add(material)));
    for (const material of materials) {
        if (!material.isMeshStandardMaterial) continue;
        material.onBeforeCompile = shader => {
            shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
                #include <emissivemap_fragment>
                float mvRim = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
                totalEmissiveRadiance += vec3(0.012, 0.32, 0.16) * mvRim * 1.1;
            `);
        };
        material.customProgramCacheKey = () => 'mv-hexasigil-rim-v2';
        material.needsUpdate = true;
    }
}

function listen(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    disposers.push(() => target.removeEventListener(type, handler, options));
}

function releaseModel(root) {
    const textures = new Set(), materials = new Set(), geometries = new Set();
    root.traverse(object => {
        if (object.geometry) geometries.add(object.geometry);
        for (const material of [].concat(object.material || [])) materials.add(material);
    });
    for (const material of materials) {
        for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
        material.dispose();
    }
    for (const texture of textures) {
        texture.dispose();
        if (typeof texture.source?.data?.close === 'function') texture.source.data.close();
    }
    for (const geometry of geometries) geometry.dispose();
}

function halt() { cancelAnimationFrame(frame); frame = 0; previous = 0; }
function fail(message) {
    failed = true;
    halt();
    fallback.hidden = false;
    if (renderer) renderer.domElement.hidden = true;
    reset.disabled = true;
    if (zoomIn) zoomIn.disabled = true;
    if (zoomOut) zoomOut.disabled = true;
    status.textContent = message + ' Se muestra el logo estático.';
}
function active() { return !disposed && !failed && model && visible && !document.hidden; }
function render(time = 0) {
    frame = 0;
    if (!active()) return;
    const delta = previous ? Math.max(0, (time - previous) / 1000) : 0;
    previous = time;
    advanceOrbit(delta);
    controls.update(delta);
    try { renderer.render(scene, camera); } catch { fail('No se pudo renderizar el modelo.'); return; }
    fallback.hidden = true;
    renderer.domElement.hidden = false;
    if (!frame && !motion.matches && angularVelocity.lengthSq() > .000001) frame = requestAnimationFrame(render);
}
function requestRender() { if (active() && !frame) frame = requestAnimationFrame(render); }
function updateZoomButtons() {
    if (zoomIn) zoomIn.disabled = !model || failed || zoom >= 1.6;
    if (zoomOut) zoomOut.disabled = !model || failed || zoom <= .75;
}
function setZoom(value) {
    zoom = THREE.MathUtils.clamp(value, .75, 1.6);
    camera.position.sub(controls.target).normalize().multiplyScalar(fittedDistance / zoom).add(controls.target);
    controls.update();
    updateZoomButtons();
    requestRender();
}
function resetView() {
    stopInertia();
    zoom = 1;
    camera.position.set(0, 0, fittedDistance);
    controls.target.set(0, 0, 0);
    controls.update();
    updateZoomButtons();
    requestRender();
}
function fit() {
    const width = host.clientWidth, height = host.clientHeight;
    // Ignore transient zero-size observations while the layout is changing.
    if (width <= 0 || height <= 0) return;
    stopInertia();
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, matchMedia('(max-width: 767px)').matches ? 1 : 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const angle = Math.min(camera.fov * Math.PI / 360, Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect));
    fittedDistance = radius / Math.sin(angle) * 1.15;
    controls.minDistance = fittedDistance / 1.6;
    controls.maxDistance = fittedDistance / .75;
    if (camera.position.lengthSq() < .000001) camera.position.set(0, 0, fittedDistance / zoom);
    else camera.position.normalize().multiplyScalar(fittedDistance / zoom);
    camera.near = radius / 100;
    camera.far = radius * 100;
    camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0);
    controls.update();
    controls.saveState();
    updateZoomButtons();
    requestRender();
}
function dispose() {
    if (disposed) return;
    disposed = true;
    stopInertia();
    dragSamples = [];
    halt();
    resizeObserver?.disconnect();
    intersectionObserver?.disconnect();
    disposers.forEach(remove => remove());
    controls?.dispose();
    if (model) releaseModel(model);
    environment?.dispose();
    renderer?.dispose();
}

try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.domElement.hidden = true;
    renderer.domElement.setAttribute('aria-label', 'Modelo HexaSigil. Arrastra para girar y usa la rueda o el gesto de pellizco para acercar y alejar.');
    renderer.domElement.setAttribute('role', 'img');
    host.append(renderer.domElement);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    environment = pmrem.fromScene(room, .04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xe4fff3, 0x18201f, 1));
    const key = new THREE.DirectionalLight(0xffffff, 3);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xb5e5d1, 2);
    rim.position.set(-4, 1, -2);
    scene.add(rim);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.enableDamping = false;
    controls.minPolarAngle = Math.PI * .25;
    controls.maxPolarAngle = Math.PI * .75;
    controls.mouseButtons.MIDDLE = null;
    renderer.domElement.style.touchAction = 'pan-y';
    controls.touches.ONE = THREE.TOUCH.ROTATE;
    controls.touches.TWO = THREE.TOUCH.DOLLY_PAN;
    listen(controls, 'start', () => {
        dragging = true;
        stopInertia();
        lastAngles.set(controls.getAzimuthalAngle(), controls.getPolarAngle());
        dragSamples = [{ time: performance.now(), theta: 0, phi: lastAngles.y }];
        requestRender();
    });
    listen(controls, 'end', () => {
        dragging = false;
        if (motion.matches) stopInertia();
        dragSamples = [];
        requestRender();
    });
    listen(controls, 'change', () => {
        trackDrag();
        zoom = THREE.MathUtils.clamp(fittedDistance / controls.getDistance(), .75, 1.6);
        updateZoomButtons();
        requestRender();
    });
    listen(reset, 'click', resetView);
    if (zoomIn) listen(zoomIn, 'click', () => setZoom(zoom + .15));
    if (zoomOut) listen(zoomOut, 'click', () => setZoom(zoom - .15));
    listen(renderer.domElement, 'pointercancel', stopInertia);
    listen(motion, 'change', () => { stopInertia(); halt(); requestRender(); });
    listen(document, 'visibilitychange', () => { halt(); requestRender(); });
    listen(renderer.domElement, 'webglcontextlost', event => { event.preventDefault(); fail('Se perdió el contexto gráfico.'); });
    listen(window, 'pagehide', dispose);
    resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(host);
    intersectionObserver = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; halt(); requestRender(); });
    intersectionObserver.observe(host);
    fit();
    new GLTFLoader().load(new URL('../assets/models/mv-hexasigil-web.glb', import.meta.url).href, gltf => {
        if (disposed || failed) { releaseModel(gltf.scene); return; }
        model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const sphere = box.getBoundingSphere(new THREE.Sphere());
        if (!Number.isFinite(sphere.radius) || sphere.radius <= 0) { releaseModel(model); model = null; fail('El modelo no tiene dimensiones válidas.'); return; }
        radius = sphere.radius;
        model.position.sub(sphere.center);
        addEdgeLight(model);
        scene.add(model);
        reset.disabled = false;
        fit();
        resetView();
        status.textContent = 'Modelo cargado. Arrastra para explorar.';
    }, undefined, () => fail('No se pudo cargar el modelo 3D.'));
} catch {
    fail('WebGL no está disponible o no pudo iniciarse.');
    dispose();
}
