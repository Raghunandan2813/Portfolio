// @ts-nocheck
"use client";

import { useRef } from "react";
import * as THREE from "three";

interface RoomProps {
  position: [number, number, number];
  children: React.ReactNode;
  color?: string;
}

export default function Room({ position, children, color = "#7c3aed" }: RoomProps) {
  return (
    <group position={position}>
      {/* Room Floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#100d16" roughness={0.2} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 2.5, -6]} receiveShadow>
        <boxGeometry args={[12, 7, 0.2]} />
        <meshPhysicalMaterial
          color="#15121b"
          roughness={0.1}
          transmission={0.6}
          thickness={0.5}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-6, 2.5, 0]} rotation-y={Math.PI / 2} receiveShadow>
        <boxGeometry args={[12, 7, 0.2]} />
        <meshPhysicalMaterial
          color="#15121b"
          roughness={0.1}
          transmission={0.6}
          thickness={0.5}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Right Wall */}
      <mesh position={[6, 2.5, 0]} rotation-y={-Math.PI / 2} receiveShadow>
        <boxGeometry args={[12, 7, 0.2]} />
        <meshPhysicalMaterial
          color="#15121b"
          roughness={0.1}
          transmission={0.6}
          thickness={0.5}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Accent Glow Lines in corners */}
      <mesh position={[-5.9, 2.5, -5.9]}>
        <boxGeometry args={[0.05, 7, 0.05]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[5.9, 2.5, -5.9]}>
        <boxGeometry args={[0.05, 7, 0.05]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Room Content */}
      <group position={[0, 0, 0]}>
        {children}
      </group>

      {/* Ambient light specific to the room */}
      <pointLight position={[0, 4, 0]} color={color} intensity={1.5} distance={10} />
    </group>
  );
}
