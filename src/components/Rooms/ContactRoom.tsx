// @ts-nocheck
"use client";

import Room from "../World/Room";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function ContactRoom() {
  return (
    <Room position={[0, 0, 0]} color="#03b5d3">
      {/* Room Title */}
      <Text
        position={[0, 5, -5]}
        fontSize={0.6}
        color="#e8dfee"
        anchorX="center"
        anchorY="middle"
      >
        MISSION CONTROL
      </Text>

      <Text
        position={[0, 4.5, -5]}
        fontSize={0.2}
        color="#03b5d3"
        anchorX="center"
        anchorY="middle"
      >
        Contact Hub &amp; Communications
      </Text>

      {/* Main Terminal Console */}
      <mesh position={[0, 1, -2]} rotation-x={-0.3}>
        <boxGeometry args={[5, 3, 0.1]} />
        <meshPhysicalMaterial
          color="#15121b"
          roughness={0.2}
          transmission={0.4}
          thickness={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Console Base */}
      <mesh position={[0, -0.5, -2]}>
        <boxGeometry args={[5.2, 0.5, 0.5]} />
        <meshStandardMaterial color="#100d16" roughness={0.8} />
      </mesh>

      {/* Screen Text */}
      <Text
        position={[0, 2, -1.9]}
        fontSize={0.25}
        color="#06b6d4"
        anchorX="center"
        anchorY="middle"
      >
        COMMUNICATION CHANNELS
      </Text>

      <group position={[-1.8, 1.2, -1.9]}>
        <Text
          position={[0, 0, 0]}
          fontSize={0.15}
          color="#eaddff"
          anchorX="left"
          anchorY="middle"
        >
          &gt; EMAIL: raghunandan@example.com
        </Text>
        <Text
          position={[0, -0.3, 0]}
          fontSize={0.15}
          color="#eaddff"
          anchorX="left"
          anchorY="middle"
        >
          &gt; LINKEDIN: linkedin.com/in/raghunandan
        </Text>
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.15}
          color="#eaddff"
          anchorX="left"
          anchorY="middle"
        >
          &gt; GITHUB: github.com/Raghunandan2813
        </Text>
      </group>

      {/* Status Line */}
      <Text
        position={[0, 0.1, -1.9]}
        fontSize={0.1}
        color="#03b5d3"
        anchorX="center"
        anchorY="middle"
      >
        [ SYSTEM READY FOR INCOMING MESSAGES ]
      </Text>

      {/* Interactive Button Mesh */}
      <mesh position={[0, -0.2, -1.85]}>
        <boxGeometry args={[2, 0.4, 0.05]} />
        <meshStandardMaterial color="#7c3aed" />
      </mesh>
      <Text
        position={[0, -0.2, -1.8]}
        fontSize={0.15}
        color="#e8dfee"
        anchorX="center"
        anchorY="middle"
      >
        INITIALIZE UPLINK
      </Text>
    </Room>
  );
}
