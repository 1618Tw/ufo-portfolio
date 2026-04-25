# 3D Diorama Background — Design Spec

**Date:** 2026-04-25
**Status:** Approved

## Summary

A fixed 3D diorama (GLTF scene) sits behind the entire portfolio as a dark, centered jewel. It rotates on its Y-axis as the user scrolls. Portal project panels become semi-transparent so the diorama bleeds through each page's tinted color wash.

---

## Layer Stack

```
z-0   DiоramaCanvas     fixed, full viewport, background #0d1117
z-1   hero section      transparent background; "UFO" text becomes white
z-1   portal panels     semi-transparent rgba backgrounds (65% opacity)
z-1   about section     solid var(--black) — diorama not visible
z-1   contact section   solid var(--white) — diorama not visible
z-10  Navigation        solid, always on top
```

---

## Asset Preparation

Source: `3d/stylised_sky_player_home_diorama.zip`

Unzip into `public/3d/`:
```
public/3d/scene.gltf
public/3d/scene.bin
public/3d/textures/   (all texture files)
```

Next.js serves `public/` statically, so the GLTF's relative texture paths resolve correctly.

---

## DiоramaCanvas Component

**File:** `components/DiоramaCanvas.tsx`

**Render setup:**
- R3F `<Canvas>` with `position: fixed`, `inset: 0`, `z-index: 0`, `pointer-events: none`
- `gl={{ antialias: true, alpha: false }}`, `camera={{ fov: 45, position: [0, 1.5, 5] }}`
- No orbit controls — camera is locked

**Model:**
- Loaded with `useGLTF('/3d/scene.gltf')` from `@react-three/drei`
- Centered at origin via `Box3` centering on load
- Scaled so the diorama occupies ~35-40% of viewport height (computed once on mount from camera FOV + distance)
- Lighting: `<ambientLight intensity={0.6} />` + `<directionalLight position={[3, 5, 2]} intensity={0.8} />`

**Y-axis rotation:**
- `useEffect` attaches a passive scroll listener
- Maps `window.scrollY / (document.body.scrollHeight - window.innerHeight)` → `0 → Math.PI * 2`
- Value written to a `useRef`; applied each frame via `useFrame(() => { mesh.rotation.y = rotRef.current })`

**Vignette:**
- A `<div>` absolutely positioned over the canvas (inside the same wrapper, `pointer-events: none`)
- `background: radial-gradient(ellipse 42% 42% at 50% 50%, transparent 30%, #0d1117 85%)`
- Punches a dark frame around the diorama, keeping edge-to-edge darkness

---

## Hero Section Changes

**File:** `app/page.tsx`

- Remove `background: "var(--white)"` from the hero `<section>` → replace with `background: "transparent"`
- Text colors: `h1.hero-name` and `.hero-statement` switch to white/light (currently dark)
- The red bottom rule and scroll hint stay as-is

---

## Portal Panel Changes

**File:** `components/PortalProjects.tsx`

**Backgrounds:** Convert hex colors in `THEME_BG` to `rgba` at 65% opacity so the diorama bleeds through each panel.

```ts
// Convert THEME_BG values to rgba at 0.65 opacity
function hexToRgba(hex: string, alpha: number): string { ... }
```

Apply in the panel's inline style: `background: hexToRgba(bg, 0.65)`

**Rectangle bug fix:** The `round 6px` radius on a 0-height clip appears to cause sub-pixel bleed on panels 3 & 4. Fix: set the initial inline style to `inset(100% 50% 0% 50%)` (no radius, zero-width) and keep the JS formula interpolating from `inset(${100*(1-t)}% ${42*(1-t)}% 0% ${42*(1-t)}% round ${6*(1-t)}px)`. The tiny difference between 50% and 42% at t=0 is invisible (height is still 0), so no jump occurs.

---

## Dependencies to Install

```bash
npm install @react-three/fiber @react-three/drei three
npm install -D @types/three
```

---

## Files Changed

| File | Change |
|------|--------|
| `components/DiоramaCanvas.tsx` | **New** — fixed 3D canvas |
| `app/layout.tsx` | Add `<DiоramaCanvas />` before `{children}` |
| `app/page.tsx` | Hero: transparent bg, white text |
| `components/PortalProjects.tsx` | Semi-transparent panels, clip-path fix |
| `public/3d/` | **New** — unzipped GLTF assets |

---

## Out of Scope

- No post-processing (bloom, color grading) — vignette is CSS only
- No touch/mouse parallax on the diorama
- About and contact sections keep solid backgrounds
- No auto-spin when idle
