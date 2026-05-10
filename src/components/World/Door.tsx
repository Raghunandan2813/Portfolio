// @ts-nocheck
"use client";

import { useRef } from "react";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface DoorProps {
  position: [number, number, number];
  rotation: [number, number, number];
  title: string;
  color?: string;
}

export default function Door({ position, rotation, title, color = "#06b6d4" }: DoorProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group position={position} rotation={rotation}>
      {/* Door Frame */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[2.2, 3.2, 0.2]} />
        <meshStandardMaterial color="#1d1a24" roughness={0.5} />
      </mesh>

      {/* Glass Door Panel */}
      <mesh position={[0, 1.5, 0.05]} ref={meshRef}>
        <boxGeometry args={[2, 3, 0.05]} />
        <meshPhysicalMaterial 
          color={color}
          roughness={0.1}
          transmission={0.8}
          thickness={0.2}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Glowing Edge (Inner Frame) */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[2.05, 3.05, 0.1]} />
        <meshBasicMaterial color={color} wireframe />
      </mesh>

      {/* Door Label */}
      <Text
        position={[0, 3.5, 0.2]}
        fontSize={0.25}
        color="#e8dfee"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>

      {/* Tech Indicator / Status */}
      <Text
        position={[0, 3.2, 0.2]}
        fontSize={0.12}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        [ STATUS: SECURE ]
      </Text>
    </group>
  );
}
