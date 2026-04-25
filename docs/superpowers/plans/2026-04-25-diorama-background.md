# 3D Diorama Background Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mount a fixed GLTF diorama behind the entire portfolio that rotates on its Y-axis as the user scrolls, with the portal project panels becoming semi-transparent so the diorama bleeds through each page's color wash.

**Architecture:** A `DiоramaCanvas` client component (React Three Fiber) renders at `position: fixed; z-index: 0` in the root layout, behind all page content. The hero section becomes transparent to expose the dark canvas. Portal panels switch to semi-transparent `rgba` backgrounds. Scroll position maps linearly to a 0→2π Y-axis rotation on the diorama group.

**Tech Stack:** React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), Three.js (`three`, `@types/three`), Next.js 16 App Router.

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `public/3d/scene.gltf` | Static GLTF descriptor served by Next.js |
| Create | `public/3d/scene.bin` | Binary mesh data |
| Create | `public/3d/textures/*` | All texture files (10 images) |
| Create | `components/DiоramaCanvas.tsx` | Fixed R3F canvas: model load, rotation, vignette |
| Modify | `next.config.ts` | Add `transpilePackages` for Three.js ESM modules |
| Modify | `app/layout.tsx` | Mount `<DiоramaCanvas />` before `{children}` |
| Modify | `app/globals.css` | Dark html/body bg; white hero text; nav colors |
| Modify | `components/Navigation.tsx` | Remove multiply blend mode; white text |
| Modify | `app/page.tsx` | Hero section: transparent background |
| Modify | `components/PortalProjects.tsx` | Semi-transparent panels; clip-path pill bug fix |

---

## Task 1: Install dependencies and extract 3D assets

**Files:**
- Modify: `package.json` (via npm install)
- Modify: `next.config.ts`
- Create: `public/3d/` (all GLTF assets)

- [ ] **Step 1: Install Three.js and R3F packages**

```bash
npm install three @react-three/fiber @react-three/drei
npm install -D @types/three
```

Expected: no errors, packages appear in `package.json`.

- [ ] **Step 2: Add transpilePackages to next.config.ts**

Open `next.config.ts` and replace its contents with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
};

export default nextConfig;
```

- [ ] **Step 3: Extract GLTF assets into public/3d/**

```bash
mkdir -p public/3d
unzip -o "3d/stylised_sky_player_home_diorama.zip" -d public/3d/
```

Verify the output contains exactly:
```
public/3d/scene.gltf
public/3d/scene.bin
public/3d/textures/Material_413_baseColor.jpeg
public/3d/textures/Material_650_baseColor.png
public/3d/textures/bark_baseColor.jpeg
public/3d/textures/door__barrels_baseColor.jpeg
public/3d/textures/grass_baseColor.jpeg
public/3d/textures/op_branches_baseColor.png
public/3d/textures/planks_baseColor.jpeg
public/3d/textures/roof_baseColor.jpeg
public/3d/textures/wall_baseColor.jpeg
public/3d/textures/wooden_skel_no_op_baseColor.jpeg
```

- [ ] **Step 4: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors. If you see "Cannot find module 'three'", confirm `@types/three` is in devDependencies and re-run `npm install`.

- [ ] **Step 5: Commit**

```bash
git add next.config.ts package.json package-lock.json public/3d/
git commit -m "feat: install R3F deps and extract GLTF diorama assets"
```

---

## Task 2: Switch globals and nav to dark-canvas palette

**Files:**
- Modify: `app/globals.css`
- Modify: `components/Navigation.tsx`

- [ ] **Step 1: Update globals.css**

In `app/globals.css`, make the following targeted replacements:

**Change html and body backgrounds to dark** (two separate blocks, both need the change):
```css
/* BEFORE */
html {
  scroll-behavior: smooth;
  background: var(--white);
  ...
}
body {
  font-family: var(--mono);
  background: var(--white);
  ...
}

/* AFTER */
html {
  scroll-behavior: smooth;
  background: #0d1117;
  ...
}
body {
  font-family: var(--mono);
  background: #0d1117;
  ...
}
```

**Change hero-name color to white:**
```css
/* BEFORE */
.hero-name {
  ...
  color: var(--black);
  ...
}

/* AFTER */
.hero-name {
  ...
  color: var(--white);
  ...
}
```

`hero-name span` (the red "F") stays unchanged — `color: var(--red)` is already correct.

**Change hero-statement color to white:**
```css
/* BEFORE */
.hero-statement {
  ...
  color: var(--black);
  ...
}

/* AFTER */
.hero-statement {
  ...
  color: var(--white);
  ...
}
```

**Change scroll-hint color and line to white:**
```css
/* BEFORE */
.scroll-hint {
  ...
  color: var(--black);
  ...
}
.scroll-hint::after {
  ...
  background: var(--black);
  ...
}

/* AFTER */
.scroll-hint {
  ...
  color: var(--white);
  ...
}
.scroll-hint::after {
  ...
  background: var(--white);
  ...
}
```

**Change .nav-link color to white:**
```css
/* BEFORE */
.nav-link {
  ...
  color: var(--black);
  ...
}

/* AFTER */
.nav-link {
  ...
  color: var(--white);
  ...
}
```

Also update the scrollbar to dark theme (so it doesn't flash white on a dark page):
```css
/* BEFORE */
::-webkit-scrollbar-track { background: var(--white); }
::-webkit-scrollbar-thumb { background: var(--black); border-radius: 2px; }

/* AFTER */
::-webkit-scrollbar-track { background: #0d1117; }
::-webkit-scrollbar-thumb { background: #444; border-radius: 2px; }
```

- [ ] **Step 2: Update Navigation.tsx — remove multiply blend mode**

In `components/Navigation.tsx`, change the nav's `mixBlendMode` from `"multiply"` to `"normal"`, and change the date span color from `"var(--black)"` to `"var(--white)"`:

```tsx
<nav
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "28px 40px",
    mixBlendMode: "normal",
    pointerEvents: "none",
  }}
>
  <span
    style={{
      fontFamily: "var(--mono)",
      fontSize: "11px",
      letterSpacing: "0.12em",
      color: "var(--white)",
      opacity: 0.5,
    }}
  >
    {date}
  </span>
```

The nav-link anchor elements pull their color from `.nav-link` in globals.css (already updated to white in Step 1).

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css components/Navigation.tsx
git commit -m "feat: switch site palette to dark canvas — white hero text and nav"
```

---

## Task 3: Transparent hero + semi-transparent portal panels + clip-path fix

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/PortalProjects.tsx`

- [ ] **Step 1: Make hero section transparent in app/page.tsx**

In `app/page.tsx`, find the hero `<section>` inline style and remove the `background` property (change it to `"transparent"`):

```tsx
<section
  id="hero"
  style={{
    width: "100%",
    height: "100%",
    background: "transparent",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    overflow: "hidden",
  }}
>
```

- [ ] **Step 2: Add hexToRgba helper to PortalProjects.tsx**

At the top of `components/PortalProjects.tsx`, after the THEME_FG constant, add:

```ts
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
```

- [ ] **Step 3: Fix clip-path formula to eliminate pill artifact**

In `components/PortalProjects.tsx`, find the scroll update function and replace the clipPath line:

```ts
// BEFORE
el.style.clipPath = `inset(${100 * (1 - t)}% ${42 * (1 - t)}% 0% ${42 * (1 - t)}% round ${6 * (1 - t)}px)`;

// AFTER
const r = t < 0.05 ? 0 : 6 * (1 - t);
el.style.clipPath = `inset(${100 * (1 - t)}% ${42 * (1 - t)}% 0% ${42 * (1 - t)}% round ${r}px)`;
```

This suppresses the border-radius at t=0 where a 0-height rounded clip renders as a tiny pill on some browsers.

- [ ] **Step 4: Update panel inline styles — transparent bg, fixed initial clip-path**

In `components/PortalProjects.tsx`, in the `.map()` that renders portal panels, update the `<div>` inline style:

```tsx
// BEFORE
style={{
  position: "absolute",
  inset: 0,
  zIndex: i + 1,
  background: bg,
  color: fg,
  clipPath: "inset(100% 42% 0% 42% round 6px)",
  willChange: "clip-path",
  ...
}}

// AFTER
style={{
  position: "absolute",
  inset: 0,
  zIndex: i + 1,
  background: hexToRgba(bg, 0.65),
  color: fg,
  clipPath: "inset(100% 50% 0% 50%)",
  willChange: "clip-path",
  ...
}}
```

The initial `inset(100% 50% 0% 50%)` has zero width AND zero height — no rounding, no artifact.
The `bg` variable is already resolved from `THEME_BG[work.theme]` earlier in the map.

- [ ] **Step 5: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx components/PortalProjects.tsx
git commit -m "feat: transparent hero, semi-transparent portal panels, fix clip-path pill bug"
```

---

## Task 4: Create DiоramaCanvas component

**Files:**
- Create: `components/DiоramaCanvas.tsx`

- [ ] **Step 1: Create the component file**

Create `components/DiоramaCanvas.tsx` with the following content:

```tsx
"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

function Diorama() {
  const { scene } = useGLTF("/3d/scene.gltf");
  const groupRef = useRef<THREE.Group>(null);
  const rotY = useRef(0);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    // Center model at world origin
    scene.position.set(-center.x, -center.y, -center.z);
    // Scale so model height = 38% of the visible world height at z=0
    // Camera: fov=45, z=5 → visibleHeight = 2 * tan(22.5°) * 5 ≈ 4.14 units
    const visH = 2 * Math.tan((45 / 2) * (Math.PI / 180)) * 5;
    const scale = (visH * 0.38) / size.y;
    groupRef.current?.scale.setScalar(scale);
  }, [scene]);

  useEffect(() => {
    function onScroll() {
      const max = document.body.scrollHeight - window.innerHeight;
      rotY.current = max > 0 ? (window.scrollY / max) * Math.PI * 2 : 0;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame(() => {
    if (groupRef.current) groupRef.current.rotation.y = rotY.current;
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/3d/scene.gltf");

export default function DiоramaCanvas() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        background: "#0d1117",
      }}
    >
      <Canvas
        camera={{ fov: 45, position: [0, 1.5, 5] }}
        gl={{ antialias: true, alpha: false }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 2]} intensity={0.8} />
        <Suspense fallback={null}>
          <Diorama />
        </Suspense>
      </Canvas>
      {/* Radial vignette: punches dark frame around the centered diorama */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 42% 42% at 50% 50%, transparent 30%, #0d1117 85%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors. If you see "Module not found" for `@react-three/fiber` or `@react-three/drei`, confirm Task 1 Step 1 was completed and run `npm install` again.

- [ ] **Step 3: Commit**

```bash
git add components/DiоramaCanvas.tsx
git commit -m "feat: add DiоramaCanvas — fixed R3F diorama with scroll Y-rotation and vignette"
```

---

## Task 5: Wire DiоramaCanvas into root layout

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Import and mount DiоramaCanvas in layout.tsx**

In `app/layout.tsx`, add the import and render `<DiоramaCanvas />` as the first child of `<body>`, before `<CustomCursor />`:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import DiоramaCanvas from "@/components/DiоramaCanvas";

export const metadata: Metadata = {
  title: "UFO — Inventor",
  description: "I invent things. Some of them exist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">
        <DiоramaCanvas />
        <CustomCursor />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Start dev server and visually verify**

```bash
npm run dev
```

Open `http://localhost:3000`. Confirm:
- [ ] Page background is dark (`#0d1117`), not white
- [ ] Diorama is visible, centered, occupying ~35-40% of viewport height
- [ ] Hero "UFO" text is white/light and still slams in on load
- [ ] Scrolling rotates the diorama on its Y-axis
- [ ] Portal panels have translucent colored tints (diorama visible through them)
- [ ] No visible rectangle on any portal panel before it opens
- [ ] About and contact sections have solid backgrounds (diorama not visible through them)
- [ ] Nav links are white and readable

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: wire DiоramaCanvas into root layout — diorama now behind all pages"
```

---

## Self-Review Checklist

### Spec coverage

| Spec requirement | Task |
|-----------------|------|
| Fixed 3D canvas at z-0, dark bg #0d1117 | Task 4 |
| GLTF loaded from public/3d/ | Task 1 |
| Model centered at origin, scaled to 38% viewport height | Task 4 Step 1 |
| Ambient + directional lighting | Task 4 Step 1 |
| Scroll maps 0→maxScroll to 0→2π Y rotation | Task 4 Step 1 |
| Radial vignette CSS overlay | Task 4 Step 1 |
| Hero: transparent background | Task 3 Step 1 |
| Hero: white text | Task 2 Step 1 |
| Portal panels: rgba 65% opacity | Task 3 Steps 2+4 |
| Clip-path pill bug fix | Task 3 Steps 3+4 |
| transpilePackages for ESM Three.js | Task 1 Step 2 |
| DiоramaCanvas in layout | Task 5 |

All spec requirements covered. ✅

### Placeholder scan

No TBDs, TODOs, or vague steps — all code is complete. ✅

### Type consistency

- `hexToRgba(hex: string, alpha: number): string` — defined in Task 3 Step 2, used in Task 3 Step 4 ✅
- `groupRef` typed as `useRef<THREE.Group>(null)`, used as `groupRef.current?.scale` and `groupRef.current.rotation.y` ✅
- `useGLTF.preload` called after component definition (module scope) ✅
