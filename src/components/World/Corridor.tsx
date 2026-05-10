// @ts-nocheck
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Corridor() {
  const groupRef = useRef<THREE.Group>(null);

  // Subtle animation or interaction logic can go here
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Example: make lights pulse slightly
  });

  return (
    <group ref={groupRef}>
      {/* Floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[20, 100]} />
        <meshStandardMaterial 
          color="#0a0a0f" 
          roughness={0.1} 
          metalness={0.9} 
        />
      </mesh>

      {/* Left Wall (Glass-like) */}
      <mesh position={[-10, 2, 0]} receiveShadow>
        <boxGeometry args={[0.2, 6, 100]} />
        <meshPhysicalMaterial 
          color="#1d1a24"
          roughness={0.0}
          transmission={0.9}
          thickness={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Right Wall (Glass-like) */}
      <mesh position={[10, 2, 0]} receiveShadow>
        <boxGeometry args={[0.2, 6, 100]} />
        <meshPhysicalMaterial 
          color="#1d1a24"
          roughness={0.0}
          transmission={0.9}
          thickness={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Ceiling Grid */}
      <mesh rotation-x={Math.PI / 2} position={[0, 5, 0]}>
        <planeGeometry args={[20, 100]} />
        <meshStandardMaterial 
          color="#050505" 
          wireframe
        />
      </mesh>

      {/* Neon Guideways (Lines on the floor) */}
      <mesh position={[-5, -0.99, 0]}>
        <planeGeometry args={[0.05, 100]} />
        <meshBasicMaterial color="#7c3aed" />
      </mesh>
      <mesh position={[5, -0.99, 0]}>
        <planeGeometry args={[0.05, 100]} />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>

      {/* Volumetric-like lights along the path */}
      {Array.from({ length: 10 }).map((_, i) => (
        <pointLight
          key={i}
          position={[0, 3, -i * 10 + 40]}
          color={i % 2 === 0 ? "#7c3aed" : "#06b6d4"}
          intensity={2}
          distance={15}
        />
      ))}
    </group>
  );
}
