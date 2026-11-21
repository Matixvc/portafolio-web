// Publish only the pinned runtime and the transitive modules used by HexaSigil.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'node_modules/three');
const output = path.join(root, 'assets/vendor/three');
const visited = new Set();
function copy(relative) {
    if (visited.has(relative)) return;
    visited.add(relative);
    const text = fs.readFileSync(path.join(source, relative), 'utf8');
    const target = path.join(output, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.join(source, relative), target);
    for (const match of text.matchAll(/from\s*['"]([^'"]+)['"]/g)) {
        if (match[1].startsWith('.')) copy(path.normalize(path.join(path.dirname(relative), match[1])));
    }
}
for (const file of ['build/three.module.js', 'examples/jsm/loaders/GLTFLoader.js', 'examples/jsm/controls/OrbitControls.js', 'examples/jsm/environments/RoomEnvironment.js', 'LICENSE']) copy(file);
console.log(`three: ${visited.size} runtime/license files copied`);
