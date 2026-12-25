"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Scanline,
  Noise,
  Vignette,
  Glitch,
} from "@react-three/postprocessing";
import { GlitchMode } from "postprocessing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** A slowly drifting cloud of glowing green points. */
function Particles({ count = 2600 }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    let seed = 12345;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (random() - 0.5) * 20;
      arr[i * 3 + 1] = (random() - 0.5) * 13;
      arr[i * 3 + 2] = (random() - 0.5) * 16;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.035;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.06;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.036}
        color="#3dffa2"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** A receding wireframe grid floor for depth (very "tron"). */
function GridFloor() {
  const ref = useRef<THREE.GridHelper>(null!);
  useFrame((_, delta) => {
    // Scroll the grid toward the camera, looping, so it feels alive.
    ref.current.position.z = ((ref.current.position.z + delta * 0.6) % 4);
  });
  return (
    <gridHelper
      ref={ref}
      args={[80, 80, "#1f8a5b", "#0f261a"]}
      position={[0, -4.5, 0]}
    />
  );
}

/**
 * Eases the camera toward the mouse (tracked on window, since the canvas sits
 * behind the page and never receives pointer events) and drifts it as you
 * scroll down the page.
 */
function ParallaxRig() {
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    const { camera } = state;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const scroll = max > 0 ? window.scrollY / max : 0;

    const px = target.current.x * 2.6;
    const py = target.current.y * 1.6 + scroll * 3; // also rises as you scroll
    camera.position.x += (px - camera.position.x) * 0.05;
    camera.position.y += (py - camera.position.y) * 0.05;
    camera.position.z = 9 - scroll * 2.5; // ease slightly inward on scroll
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Scene() {
  const caOffset = useMemo(() => new THREE.Vector2(0.0006, 0.0006), []);
  const glitchDelay = useMemo(() => new THREE.Vector2(6, 13), []);
  const glitchDuration = useMemo(() => new THREE.Vector2(0.1, 0.25), []);
  const glitchStrength = useMemo(() => new THREE.Vector2(0.02, 0.07), []);

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 62 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#060907"]} />
        <fog attach="fog" args={["#060907", 9, 24]} />
        <Particles />
        <GridFloor />
        <ParallaxRig />

        {/* CRT / hacker post-processing — kept subtle for readability. */}
        <EffectComposer>
          <Bloom
            intensity={0.35}
            luminanceThreshold={0.35}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <ChromaticAberration offset={caOffset} />
          <Scanline density={1.1} opacity={0.05} />
          <Noise opacity={0.02} />
          <Vignette offset={0.25} darkness={0.6} />
          <Glitch
            mode={GlitchMode.SPORADIC}
            delay={glitchDelay}
            duration={glitchDuration}
            strength={glitchStrength}
            ratio={0.85}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
