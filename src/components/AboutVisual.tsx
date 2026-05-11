// @ts-nocheck
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingCube({ position, size, speed, color }: { position: [number, number, number], size: number, speed: number, color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      meshRef.current.position.y = position[1] + Math.sin(time * speed + position[0]) * 0.5;
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.02 * speed;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshPhongMaterial 
        color={color} 
        shininess={100}
        transparent
        opacity={0.7}
        emissive={color}
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}

function Cubes() {
  const cubes = [
    { position: [-2, 1, 0], size: 0.6, speed: 1.2, color: "#00f0ff" },
    { position: [2, -1, -1], size: 0.8, speed: 0.8, color: "#ff007f" },
    { position: [1, 2, 1], size: 0.4, speed: 1.5, color: "#00f0ff" },
    { position: [-1, -2, 2], size: 0.5, speed: 1.0, color: "#7c3aed" },
    { position: [0, 0, -2], size: 1.0, speed: 0.5, color: "#ff007f" },
    { position: [-2, -1, -1], size: 0.3, speed: 1.8, color: "#00f0ff" },
    { position: [2, 1, 2], size: 0.5, speed: 1.2, color: "#7c3aed" },
  ];

  return (
    <group>
      {cubes.map((cube, i) => (
        <FloatingCube key={i} {...cube} />
      ))}
    </group>
  );
}

export default function AboutVisual() {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={50} />
        <pointLight position={[-5, -5, -5]} intensity={25} color="#00f0ff" />
        <Cubes />
        {/* Grid Floor */}
        <gridHelper args={[10, 10, "#333333", "#111111"]} position={[0, -2, 0]} />
      </Canvas>
    </div>
  );
}
