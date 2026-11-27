# 3D PIPELINE & ASSET ARCHITECTURE
## SIGNATURE CHESS KING — OM PAWAR DIGITAL STUDIO

**Role**: Central Hero Visual Signature & Metaphor for Strategic Dominance  
**Reference Asset**: `assets/references/king_reference.png`  
**Target Engine**: Three.js / React Three Fiber (@react-three/fiber + @react-three/drei)

---

## 1. Philosophical & Symbolic Meaning

The silver chess king is **not decorative filler**; it is the conceptual cornerstone of the portfolio:
- **Strategy & Forethought**: High-level systems architecture and anticipating edge cases before writing code.
- **Precision**: Pixel-level engineering and zero-tolerance for sloppy implementation.
- **Command & Mastery**: Connecting **CODE** (technical execution), **LIFT** (physical gymnastics discipline), and **DOMINATE** (competitive gaming mindset).

---

## 2. Technical 3D Pipeline Architecture

```
                    ┌──────────────────────────────────────────────┐
                    │               3D Stage Canvas                │
                    │   (WebGL2 / Three.js / React Three Fiber)    │
                    └──────────────────────┬───────────────────────┘
                                           │
                ┌──────────────────────────┴──────────────────────────┐
                ▼                                                     ▼
    ┌───────────────────────┐                             ┌───────────────────────┐
    │  Primary Model Path   │                             │  Procedural Fallback  │
    │  - Optimized GLB/GLTF │ (Network/Load Fail)         │  - THREE.LatheGeometry│
    │  - Draco/Meshopt      ├────────────────────────────►│  - Parametric Fluting │
    │  - ~18k-24k tris      │                             │  - Custom Cross Finial│
    └───────────┬───────────┘                             └───────────┬───────────┘
                │                                                     │
                └──────────────────────────┬──────────────────────────┘
                                           │
                                           ▼
                    ┌──────────────────────────────────────────────┐
                    │          Physical Material System            │
                    │  MeshPhysicalMaterial / Studio PBR           │
                    │  - Metalness: 0.98                           │
                    │  - Roughness: 0.12                           │
                    │  - Clearcoat: 0.95 (Reflective Glaze)        │
                    │  - Studio HDR Environment Map                │
                    └──────────────────────┬───────────────────────┘
                                           │
                                           ▼
                    ┌──────────────────────────────────────────────┐
                    │               Studio Lighting                │
                    │  - Key Light: Directional (Warm-White, 4.0)  │
                    │  - Rim Light: Directional (Cool-Silver, 6.0) │
                    │  - Fill Light: Soft Area / Ambient (0.8)     │
                    │  - Ground Plane: MeshReflectorMaterial       │
                    │    with Contact Shadows                      │
                    └──────────────────────┬───────────────────────┘
                                           │
                                           ▼
                    ┌──────────────────────────────────────────────┐
                    │          Motion & Interaction Logic          │
                    │  - Smooth mouse inertia tracking (damping)   │
                    │  - Subtle idle floating & 360° micro-rotation│
                    │  - Scroll-triggered orbit & section morph    │
                    │  - Prefers-reduced-motion fallback           │
                    └──────────────────────────────────────────────┘
```

---

## 3. Geometry & Profile Reconstruction

Based directly on `king_reference.png`:
1. **Weighted Pedestal Base**: Smooth rounded dual-torus footing tapering upward with weighted presence.
2. **Scalloped Flare**: Flared bell skirt featuring 12-16 radial carved flutes.
3. **Fluted Column Shaft**: Tapered columnar stem with vertical architectural channeling.
4. **Neck Ring & Collar**: Dual-band collar separating the column from the crown.
5. **Crenellated Crown**: Flaring concave crown with scalloped finial platform.
6. **Cross Finial**: Symmetrical beveled patonce / maltese cross crowning the piece.

### Asset Delivery Specifications:
- **Formats**: `.glb` (binary GLTF) with Draco compression (< 450 KB total wire weight).
- **LODs**:
  - `LOD 0` (Desktop): ~22,000 polygons, detailed fluted bevels.
  - `LOD 1` (Mobile): ~8,000 polygons, simplified collar geometry.
- **Procedural Backup**: Implemented via custom Bezier spline passed to `THREE.LatheGeometry` combined with a CSG/extrusion cross finial, ensuring immediate first-paint rendering even if the external GLB is downloading or blocked.

---

## 4. Realistic Lighting & Ground Environment

To match the studio depth of `ref_image_3.png` and `king_reference.png`:
- **Studio Void**: Canvas clear color `#080808`.
- **Reflective Ground**:
  - High-precision ground plane positioned at `y = 0`.
  - Material: `MeshReflectorMaterial` from `@react-three/drei` with:
    - Resolution: 1024x1024
    - Blur: [300, 100]
    - MixBlur: 1.0
    - MixStrength: 2.2
    - Roughness: 0.25
    - Mirror: 0.65
- **Contact Shadows**: Soft contact AO directly underneath the pedestal footing (`opacity: 0.85, blur: 2.5, frames: 1`).

---

## 5. Interaction & Scroll Integration

1. **Mouse Parallax**:
   - The King rotates subtly on X/Y axes in response to normalized pointer position with smooth spring damping (`lerp(current, target, 0.05)`).
   - Maximum tilt constrained to `±12°` to preserve its dignified upright stance.
2. **Scroll Timeline**:
   - **Hero (0% Scroll)**: Center stage, heroic frontal perspective.
   - **Identity / Ethos (20% Scroll)**: King slides slightly to the right third or rotates to reveal profile silhouette as developer copy appears on the left.
   - **Selected Projects (50% Scroll)**: King transitions to subtle background watermarked depth layer with reduced scale or docks to an interactive HUD badge.
3. **Mobile & Low-End Optimization**:
   - Fallback to high-res WebP pre-rendered sequence or static pristine render on low-tier mobile devices (`WebGL` benchmark check) or when `prefers-reduced-motion` is active.
