# 3D CHESS KING MODEL ASSET SPECIFICATION
## OM PAWAR DIGITAL STUDIO

This directory is designated for the production 3D asset of the signature silver chess king.

### File Location & Naming
- **Target Path**: `/public/assets/models/king.glb`
- When a file named `king.glb` is placed in this directory, the 3D pipeline (`KingModel.tsx`) will automatically load it.
- If `king.glb` is absent or fails to load, the system seamlessly activates the built-in procedural lathe geometry fallback with zero downtime or visual breakage.

---

### Asset Specifications
1. **Format**:
   - Binary glTF (`.glb`).
   - Compression: Draco compression or Meshopt compression recommended.
   - Wire target size: `< 500 KB` (ideal: 250-400 KB).
2. **Polygon Budget**:
   - Target: `15,000` to `25,000` triangles (smooth fluted bevels without performance penalty).
   - Maximum: `35,000` triangles.
3. **Geometry & Topology**:
   - Reference: Matches `public/assets/images/king-reference.png` (weighted pedestal, scalloped flare, fluted column stem, collar rings, flaring crown, beveled cross finial).
   - Pivot / Origin: Centered at the geometric base `(0, 0, 0)` so it sits naturally on the reflective floor plane.
   - Up Axis: `+Y` is Up. Forward is `+Z`.
   - Scale: Normalized to approximately `3.5` to `4.0` units in height.
4. **Materials & Textures**:
   - Standard PBR workflow (Metallic/Roughness).
   - If embedded: Metalness map = `1.0`, Roughness map = `0.10 - 0.16`, Normal map (1024x1024 or 2048x2048 16-bit) for crisp fluted channeling.
   - If untextured: The code will apply the studio's calibrated `MeshPhysicalMaterial` (`metalness: 0.98, roughness: 0.12, clearcoat: 0.95`).

---

### Quick Optimization Command (via gltf-transform)
If you have a raw `.obj`, `.fbx`, or uncompressed `.gltf`:
```bash
npx @gltf-transform/cli optimize raw_king.glb public/assets/models/king.glb --draco
```
