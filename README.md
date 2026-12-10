<p align="center">
  <a href="https://matixvc.github.io/portafolio-web/">
    <img src="assets/brand/mv-spatial.svg" width="100" alt="MV Spatial Logo">
  </a>
</p>

<h1 align="center">MV Spatial</h1>

<p align="center">
  <strong>Matías Villalobos</strong><br>
  Unity Developer | XR / VR Developer
</p>

<p align="center">
  A professional portfolio focused on game development, interactive 3D, and immersive technologies.
</p>

<p align="center">
  <a href="https://matixvc.github.io/portafolio-web/">
    <img src="https://img.shields.io/badge/Explore_Portfolio-20D58F?style=for-the-badge&logo=githubpages&logoColor=white" alt="Explore Portfolio">
  </a>
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white" alt="Three.js">
</p>

---

## Overview

**MV Spatial** is my personal and professional portfolio, designed to showcase my projects, technical skills, and creative work in **Unity, C#, game development, interactive 3D, and XR/VR**.

The website brings together projects developed across different technologies, from gameplay prototypes and mobile applications to 3D environments and interactive web experiences.

Its design reflects my approach to development: combining technical implementation, visual identity, usability, and experimentation.

The portfolio is available online through **GitHub Pages**.

**Live website:** https://matixvc.github.io/portafolio-web/

## Portfolio Features

The website was designed to provide a responsive, accessible, and visually consistent experience across desktop and mobile devices.

### Main Features

- **Responsive interface:** Adapted for desktop, tablet, and mobile screens.
- **Appearance settings:** Light, Dark, and System themes, with saved preferences.
- **Project Showcase:** Selected projects with descriptions, development status, and repository links.
- **Interactive 3D identity:** HexaSigil, a custom Three.js experience integrated into the Hero section.
- **Accessible interactions:** Keyboard navigation, visible focus states, and reduced-motion support.
- **Professional information:** Technical skills, development tools, academic background, and professional profile.
- **Bilingual CV:** Downloadable résumés in Spanish and English.
- **Contact options:** Contact form, email, GitHub, and LinkedIn.

## HexaSigil — Interactive 3D Experience

**HexaSigil** is a custom interactive 3D representation of the MV Spatial visual identity.

Integrated into the portfolio's Hero section, it combines a geometric design with real-time rendering, lighting, and camera interaction.

### Technical Features

- Optimized GLB model with PBR materials.
- Real-time rendering using **Three.js 0.180.0**.
- Studio-style lighting and environment reflections.
- Automatic rotation at `0.20 rad/s`.
- Manual rotation through mouse and touch interaction.
- Inertia-based movement after dragging.
- Smooth transition back to automatic rotation.
- Mouse-wheel and pinch-to-zoom support.
- Camera reset control.
- Respect for `prefers-reduced-motion`.
- Lazy loading and a static SVG fallback when 3D rendering is unavailable.
- Rendering and resource management designed to avoid unnecessary work.

HexaSigil is part of the portfolio's identity, rather than a separate application.

## Featured Projects

The portfolio highlights a selection of personal and academic projects across game development, interactive systems, and digital content creation.

| Project | Description | Technologies | Status | Links |
| --- | --- | --- | --- | --- |
| **Impact Run** | Circuito de obstáculos en tercera persona con impactos, físicas Ragdoll y cinemática de celebración. Proyecto académico de Animación Avanzada. | Unreal Engine 5.6 | Completado (académico) | [GitHub](https://github.com/Matixvc/Impact-Run) · [YouTube](https://youtu.be/Tjxgp9OA-K8) |
| **PhysicsVR Prototype** | Physics-based interaction prototype currently in development, with future VR integration planned. It is not yet functional with a VR headset. | Unity, C# | Completado (académico) | [Repository](https://github.com/Matixvc/PhysicsVR_Prototype) |
| **Basura Fighters** | Browser-based recycling roguelike featuring gameplay systems developed with JavaScript and Canvas 2D. | JavaScript, Canvas 2D | [Repository](https://github.com/Matixvc/Trash-Roguelike) · [Live Demo](https://trash-rogelike.netlify.app) |
| **NexusDay** | Mobile application focused on personal organization and everyday productivity. | React Native, Expo | [Repository](https://github.com/Matixvc/App-Mobile) |
| **Jefferson Motel** | Recreación académica del interior de Jefferson Motel (referencia GTA: San Andreas) con pipeline Blender → Unity URP: modelado, UVs, baking, LOD, iluminación horneada y oclusión. Proyecto universitario completado en 2026. | Blender · Unity URP | Completado (académico) | [GitHub](https://github.com/Matixvc/Jefferson-Motel) · [ArtStation](https://www.artstation.com/artwork/dLQmQX) |

Projects are presented according to their actual development status. Planned features and future integrations are not represented as completed functionality.

### Additional XR Experience

Academic XR collaboration involving functional testing on **Meta Quest 3**, usability observations, and issue reporting.

Project-specific details and assets are excluded from public documentation due to confidentiality restrictions.

## Technology Stack

### Website Development

| Technology | Role |
| --- | --- |
| **HTML5** | Semantic structure and content |
| **CSS3** | Custom styling and responsive layouts |
| **Tailwind CSS 3** | Utility-based styling and design consistency |
| **JavaScript** | Interactive components and website functionality |
| **Three.js** | Real-time 3D rendering and HexaSigil interactions |
| **GLTF / GLB** | Optimized 3D asset delivery |
| **Web3Forms** | Contact form integration |
| **GitHub Pages** | Static website hosting |

The website uses a static architecture without a frontend framework.

### Development Tools and Skills

My main development focus includes:

- **Game Development:** Unity, C#, gameplay systems, and prototyping.
- **XR / VR:** Immersive interaction concepts, testing, and experimentation.
- **3D Development:** Blender, modeling, materials, and environment creation.
- **Additional Engines:** Unreal Engine.
- **Programming and Tools:** Python, Git, GitHub, and Visual Studio Code.
- **Mobile Development:** React Native and Expo.
- **Visual Tools:** Photoshop and complementary design workflows.

These technologies represent different areas of my work and are not all dependencies of this website.

## Project Architecture

The portfolio follows a lightweight static architecture using HTML, CSS, and JavaScript.

```text
portafolio-web/
├── index.html
├── js/
│   ├── main.js
│   ├── theme.js
│   ├── hexasigil-loader.js
│   └── hexasigil-preview.js
├── src/
│   └── input.css
├── dist/
│   └── styles.css
├── assets/
│   ├── brand/
│   ├── models/
│   │   └── mv-hexasigil-web.glb
│   ├── vendor/
│   │   └── three/
│   └── icons.svg
├── scripts/
│   ├── build-three.mjs
│   └── build-icons.mjs
├── docs/
│   └── PROJECT_STATUS.md
├── README.md
├── README.es.md
├── package.json
├── package-lock.json
└── tailwind.config.js
```

### Architecture Highlights

- Static website optimized for GitHub Pages.
- Modular JavaScript for interface behavior and 3D rendering.
- Tailwind CSS compiled into versioned production assets.
- Local Three.js modules without a runtime CDN dependency.
- Lazy loading of the HexaSigil experience.
- Separate brand, model, and generated asset directories.

## Local Development

### Requirements

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Matixvc/portafolio-web.git
cd portafolio-web
```

Install dependencies:

```bash
npm ci
```

Generate production assets:

```bash
npm run build
```

Start a local server:

```bash
npm run serve
```

Open the URL displayed in the terminal.

### Available Commands

| Command | Description |
| --- | --- |
| `npm run build` | Generate local Three.js assets, SVG icons, and production CSS |
| `npm run watch` | Watch Tailwind CSS source changes |
| `npm run icons` | Regenerate the SVG icon sprite |
| `npm run serve` | Start a local static server |
| `npm run set-url` | Update website URL references |
| `npm run og` | Generate Open Graph artwork |
| `npm run cv` | Export the legacy CV template |

Generated files should be rebuilt from their source files instead of modified manually.

## Accessibility and Performance

The portfolio includes several considerations intended to improve usability and performance:

- Responsive layouts and mobile-friendly navigation.
- Keyboard-accessible controls and visible focus states.
- Theme preferences with System mode support.
- Reduced-motion compatibility.
- Lazy-loaded 3D assets.
- Static SVG fallback for the HexaSigil viewer.
- Visibility-aware rendering.
- WebGL resource cleanup.
- Locally hosted 3D runtime dependencies.

Browser compatibility, physical-device performance, and accessibility remain areas for continuous validation and improvement.

## AI-Assisted Development

AI tools are used as complementary resources for development, debugging, documentation, research, and technical planning.

My workflow includes tools such as **ChatGPT, Gemini, and Claude**.

AI-generated suggestions are reviewed, adapted, and verified before being incorporated into my projects. Technical decisions, implementation, and final validation remain part of my development process.

## Development and Future Improvements

MV Spatial is a published portfolio that can continue evolving as new projects and technical experiences become available.

Potential improvements include:

- Expanded technical case studies.
- Real screenshots and videos from completed projects.
- Additional interactive 3D experiences.
- Performance and accessibility refinements.
- Broader cross-browser testing.
- An English-language version of the website.

Implementation notes and technical verification records are maintained in [PROJECT_STATUS.md](docs/PROJECT_STATUS.md).

## Contact

I am interested in opportunities involving **Unity development, gameplay programming, interactive 3D, and XR/VR technologies**, including junior roles and professional internships.

<p align="center">
  <a href="https://matixvc.github.io/portafolio-web/">Portfolio</a> ·
  <a href="https://github.com/Matixvc">GitHub</a> ·
  <a href="https://www.linkedin.com/in/matias-vc-dev">LinkedIn</a> ·
  <a href="mailto:Matias.villalobos.dev@gmail.com">Email</a>
</p>

<p align="center">
  <a href="assets/Matias_Villalobos_CV_Unity_XR_ES.pdf">Spanish CV</a> ·
  <a href="assets/Matias_Villalobos_CV_Unity_XR_EN.pdf">English CV</a>
</p>

---

<p align="center">
  <strong>MV Spatial</strong><br>
  Interactive Experiences · Game Development · XR / VR
</p>

<p align="center">
  <sub>© 2026 Matías Villalobos. All rights reserved.</sub>
</p>
