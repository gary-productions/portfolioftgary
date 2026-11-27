# IMPLEMENTATION ROADMAP & PHASE SPECIFICATION
## OM PAWAR DIGITAL STUDIO

**Current Phase**: Phase 1 (Architecture, Design System & Creative Direction Update)  
**Execution Gate**: Awaiting User Approval before Phase 2 initialization.

---

## Phase Breakdown

### Phase 1: Creative Direction & Architecture Foundation (Current)
- [x] Download, inspect, and analyze all reference visual assets (`ref_image_1`, `ref_image_2`, `ref_image_3`, `king_reference`).
- [x] Ingest new monochrome color system (Obsidian, Carbon, Graphite, Silver, Chrome, White).
- [x] Formalize 3D Pipeline specification for the Polished Chrome Chess King (GLTF + Procedural fallback).
- [x] Define Hero composition resolving King vs. Avatar hierarchy.
- [x] Construct Tri-Facet Content Architecture (Developer 70% / Gamer 15% / Gymnast 15%) under "CODE. LIFT. DOMINATE.".
- [x] Update project planning artifacts and await user approval.

---

### Phase 2: Tech Stack Setup, Scaffolding & Design Tokens (Next)
- [ ] Initialize modern production framework: Next.js 14+ (App Router) or React + Vite with TypeScript.
- [ ] Configure Tailwind CSS with custom monochrome design tokens and typographic scale.
- [ ] Establish strict asset pipeline directory structure (`public/models/`, `public/textures/`, `public/fonts/`).
- [ ] Build shared architectural layout components (Custom cursor, Grid guides, Studio header, Minimal HUD footer).
- [ ] Set up verified content configuration schema (`content/portfolio-data.ts`).

---

### Phase 3: The 3D King Stage & Studio Lighting Engine
- [ ] Implement Three.js / React Three Fiber canvas stage with zero-latency load.
- [ ] Build dual geometry loader:
  1. High-poly optimized GLTF/GLB loader with Draco decompression.
  2. Procedural `THREE.LatheGeometry` + fluted profile + cross finial fallback for instant first paint.
- [ ] Configure Studio PBR shader (`MeshPhysicalMaterial`): high metalness, low roughness, clearcoat glaze, studio HDR reflections.
- [ ] Build dynamic reflective ground plane with contact shadows.
- [ ] Implement mouse inertia parallax and subtle breathing rotation.
- [ ] Implement responsive fallbacks and reduced-motion modes.

---

### Phase 4: Hero Section & Studio Experience
- [ ] Compose editorial hero layout combining 3D King stage with high-contrast typography.
- [ ] Implement split-reveal headline animations and monospaced metadata brackets.
- [ ] Integrate slogan: `CODE. LIFT. DOMINATE.` with sub-phrase.
- [ ] Test viewport scalability across Ultra-wide, Desktop (1440px/1080px), Tablet, and Mobile.

---

### Phase 5: Core Portfolio Sections & Identity Facets
- [ ] **Selected Works / Engineering Projects**: Editorial cards with high-contrast chrome hover states, technical specs, and live preview links.
- [ ] **Technical Capabilities / Systems Architecture**: Interactive stack matrix (Full-stack, AI, Performance).
- [ ] **The Tri-Facet Studio Identity**:
  - Developer Core (verified background & engineering ethos).
  - Competitive Gaming (strategic thinking, decision velocity).
  - Hardcore Gymnastics (unwavering physical discipline, body mastery).
- [ ] **Studio Contact & Terminal Communication**: Minimalist inquiry form, social channels, and technical resume access.

---

### Phase 6: Performance Optimization, Audio/Haptics & Final Verification
- [ ] WebGL draw-call optimization, geometry instancing, texture mipmaps.
- [ ] Lighthouse audit (Target 95+ across Performance, Accessibility, SEO).
- [ ] Cross-browser testing (Chrome, Safari, Firefox, Edge).
- [ ] User review and deployment readiness.
