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
    if (size.y > 0) {
      const visH = 2 * Math.tan((45 / 2) * (Math.PI / 180)) * 5;
      const scale = (visH * 0.38) / size.y;
      groupRef.current?.scale.setScalar(scale);
    }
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
