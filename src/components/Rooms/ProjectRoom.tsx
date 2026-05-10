// @ts-nocheck
"use client";

import Room from "../World/Room";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function ProjectRoom() {
  return (
    <Room position={[0, 0, 0]} color="#06b6d4">
      {/* Room Title */}
      <Text
        position={[0, 5, -5]}
        fontSize={0.6}
        color="#e8dfee"
        anchorX="center"
        anchorY="middle"
      >
        PROJECT ROOM
      </Text>

      <Text
        position={[0, 4.5, -5]}
        fontSize={0.2}
        color="#06b6d4"
        anchorX="center"
        anchorY="middle"
      >
        Active Repositories &amp; Deployments
      </Text>

      {/* Central Holographic Display */}
      <mesh position={[0, 1.5, -2]}>
        <boxGeometry args={[4, 2.5, 0.1]} />
        <meshPhysicalMaterial
          color="#06b6d4"
          roughness={0.0}
          transmission={0.9}
          thickness={0.1}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Project Details Text */}
      <Text
        position={[0, 2, -1.9]}
        fontSize={0.15}
        color="#fff"
        anchorX="center"
        anchorY="middle"
      >
        Project: AI Interview Coach
      </Text>
      <Text
        position={[0, 1.5, -1.9]}
        fontSize={0.1}
        color="#ccc"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
      >
        A full-stack application using Gemini to simulate realistic interview scenarios.
      </Text>

      {/* Interactive Pedestal */}
      <mesh position={[0, -0.5, -2]}>
        <cylinderGeometry args={[1, 1.2, 1, 6]} />
        <meshStandardMaterial color="#1d1a24" roughness={0.8} />
      </mesh>

      {/* Glowing ring on pedestal */}
      <mesh position={[0, 0.01, -2]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.8, 0.9, 32]} />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>
    </Room>
  );
}
