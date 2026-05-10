// @ts-nocheck
"use client";

import { useRef, useState, useCallback, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

/* ── Camera Rig ── */
function CameraRig({ phase }: { phase: number }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 2, 4));
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, dt) => {
    if (phase === 0) {
      targetPos.current.set(0, 2, 4);
      lookTarget.current.set(0, 0, 0);
    } else if (phase >= 1) {
      // Slight zoom in when open
      targetPos.current.set(0, 1.5, 3.2);
      lookTarget.current.set(0, 0.3, 0);
    }

    camera.position.lerp(targetPos.current, dt * 1.5);
    camera.lookAt(lookTarget.current);
  });

  return null;
}

/* ── Rocket Component ── */
function Rocket({ active, onComplete }: { active: boolean, onComplete: () => void }) {
  const ref = useRef<THREE.Group>(null);
  const [landed, setLanded] = useState(false);

  useFrame((_, dt) => {
    if (!ref.current || !active || landed) return;

    // Move rocket from keyboard towards the screen
    // Start: [0, 0.05, 0.2]
    // Target: [0, 0.6, -0.5] (into the screen)
    ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, -0.5, dt * 2);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, 0.6, dt * 2);

    // Tilt forward as it flies
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -Math.PI / 4, dt * 2);

    // Check if reached screen
    if (ref.current.position.z < -0.4) {
      setLanded(true);
      onComplete();
    }
  });

  return (
    <group ref={ref} position={[0, 0.05, 0.2]} rotation={[0, 0, 0]}>
      {/* Rocket Body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.03, 0.04, 0.15, 16]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Nose Cone */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <coneGeometry args={[0.03, 0.06, 16]} />
        <meshStandardMaterial color="#ff3333" />
      </mesh>
      {/* Fins */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[0.12, 0.02, 0.01]} />
        <meshStandardMaterial color="#ff3333" />
      </mesh>
      <mesh position={[0, -0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.12, 0.02, 0.01]} />
        <meshStandardMaterial color="#ff3333" />
      </mesh>
      {/* Engine Glow/Fire */}
      <mesh position={[0, -0.09, 0]}>
        <coneGeometry args={[0.02, 0.04, 16]} rotation={[Math.PI, 0, 0]} />
        <meshBasicMaterial color="#ffaa00" />
      </mesh>
      <pointLight position={[0, -0.1, 0]} color="#ffaa00" intensity={1} distance={0.5} />
    </group>
  );
}

/* ── The Laptop ── */
function Laptop({ phase, onOpen }: any) {
  const lidRef = useRef<THREE.Group>(null);
  const open = phase >= 1;
  const targetAngle = open ? -Math.PI / 2 : 0;

  useFrame((_, dt) => {
    if (!lidRef.current) return;
    lidRef.current.rotation.x = THREE.MathUtils.lerp(
      lidRef.current.rotation.x, targetAngle, dt * 3.0
    );
  });

  const bW = 1.7, bD = 1.1, bH = 0.01;
  const lW = 1.6, lD = 0.005, lL = 1.1;

  return (
    <group
      position={[0, 0, 0]}
      onClick={(e) => { e.stopPropagation(); if (phase === 0) onOpen(); }}
      onPointerOver={() => { if (phase === 0) document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = ''; }}
    >
      {/* ── BASE ── */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[bW, bH, bD]} />
        <meshPhysicalMaterial color="#a0a0a5" metalness={0.95} roughness={0.05} />
      </mesh>

      {/* Keyboard bed */}
      <mesh position={[0, bH / 2 + 0.001, -0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[bW - 0.2, bD - 0.3]} />
        <meshStandardMaterial color="#0b0b0d" roughness={0.9} />
      </mesh>

      {/* ── LID (Pivot at back edge) ── */}
      <group position={[0, bH / 2, -bD / 2]} ref={lidRef}>
        {/* Lid Mesh */}
        <mesh position={[0, lD / 2, lL / 2]} castShadow>
          <boxGeometry args={[lW, lD, lL]} />
          <meshPhysicalMaterial color="#a0a0a5" metalness={0.95} roughness={0.05} />
        </mesh>

        {/* Screen */}
        <group position={[0, -lD / 2 - 0.001, lL / 2]}>
          <mesh>
            <planeGeometry args={[lW, lL]} />
            <meshStandardMaterial color="#050507" roughness={1} />
          </mesh>
          <mesh position={[0, 0, 0.001]}>
            <planeGeometry args={[lW - 0.1, lL - 0.1]} />
            <meshBasicMaterial color="#020203" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ── Main ── */
export default function LaptopHero({ onStart }: { onStart: () => void }) {
  const [phase, setPhase] = useState(0);

  const handleOpen = useCallback(() => {
    if (phase !== 0) return;
    setPhase(1); // Step 1: Open laptop
  }, [phase]);

  const handleRocketComplete = useCallback(() => {
    setPhase(3); // Rocket landed/hit screen
    setTimeout(onStart, 500); // Transition to portfolio
  }, [onStart]);

  return (
    <div
      className="fixed inset-0 z-[100]"
      style={{
        background: '#020203',
        opacity: phase >= 3 ? 0 : 1,
        transition: 'opacity 0.5s ease',
        pointerEvents: phase >= 3 ? 'none' : 'auto',
      }}
    >
      <Canvas shadows camera={{ position: [0, 2, 4], fov: 35 }}>
        <color attach="background" args={["#010103"]} />

        <spotLight
          position={[0, 4, 0]}
          angle={0.28}
          penumbra={0.4}
          intensity={1000}
          color="#ffe8b5"
          castShadow
        />

        <mesh position={[0, 2, 0]}>
          <cylinderGeometry args={[0.02, 1.12, 4, 32, 1, true]} />
          <meshBasicMaterial color="#ffe8b5" transparent opacity={0.05} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>

        <Sparkles count={800} scale={[15, 8, 15]} size={2.5} speed={0.2} color="#ffffff" opacity={0.6} />
        <Sparkles count={200} scale={[10, 5, 10]} size={3} speed={0.4} color="#00f0ff" opacity={0.4} />

        <ambientLight intensity={0.01} />

        <Suspense fallback={null}>
          <CameraRig phase={phase} />
          <Laptop phase={phase} onOpen={handleOpen} />

          {/* Rocket appears and flies when laptop is open */}
          {phase >= 1 && (
            <Rocket active={phase === 1} onComplete={handleRocketComplete} />
          )}

          {/* Table */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
            <planeGeometry args={[10, 10]} />
            <meshStandardMaterial color="#0c0c10" roughness={0.8} metalness={0.1} />
          </mesh>
        </Suspense>
      </Canvas>

      {phase === 0 && (
        <div className="absolute bottom-10 left-0 w-full text-center pointer-events-none">
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.05em' }}>
            Click to open
          </p>
        </div>
      )}
    </div>
  );
}
