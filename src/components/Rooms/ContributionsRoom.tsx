// @ts-nocheck
"use client";

import Room from "../World/Room";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function ContributionsRoom() {
  const gridData = Array.from({ length: 10 }, () =>
    Array.from({ length: 10 }, () => ({
      height: Math.random() * 3 + 0.2,
      intensity: Math.random(),
    }))
  );

  return (
    <Room position={[0, 0, 0]} color="#7c3aed">
      {/* Room Title */}
      <Text
        position={[0, 5, -5]}
        fontSize={0.6}
        color="#e8dfee"
        anchorX="center"
        anchorY="middle"
      >
        CONTRIBUTIONS CITY
      </Text>

      <Text
        position={[0, 4.5, -5]}
        fontSize={0.2}
        color="#7c3aed"
        anchorX="center"
        anchorY="middle"
      >
        GitHub Activity Visualization
      </Text>

      {/* 3D Bar Grid (The City) */}
      <group position={[-2.25, -1, -2.25]}>
        {gridData.map((row, i) =>
          row.map((cell, j) => (
            <mesh
              key={`${i}-${j}`}
              position={[i * 0.5, cell.height / 2, j * 0.5]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.4, cell.height, 0.4]} />
              <meshStandardMaterial
                color={cell.intensity > 0.5 ? "#7c3aed" : "#8b5cf6"}
                roughness={0.1}
                metalness={0.5}
                emissive={cell.intensity > 0.8 ? "#7c3aed" : "#000"}
                emissiveIntensity={0.5}
              />
            </mesh>
          ))
        )}
      </group>

      {/* Ambient floor glow */}
      <mesh position={[0, -0.99, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color="#7c3aed" opacity={0.1} transparent />
      </mesh>
    </Room>
  );
}
