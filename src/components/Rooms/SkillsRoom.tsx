// @ts-nocheck
"use client";

import Room from "../World/Room";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function SkillsRoom() {
  const skills = [
    { name: "React", level: 0.9 },
    { name: "Next.js", level: 0.85 },
    { name: "Three.js", level: 0.75 },
    { name: "TypeScript", level: 0.9 },
    { name: "Node.js", level: 0.8 },
    { name: "Python", level: 0.7 },
    { name: "PyTorch", level: 0.6 },
    { name: "LLMs", level: 0.85 },
  ];

  return (
    <Room position={[0, 0, 0]} color="#d0bcff">
      {/* Room Title */}
      <Text
        position={[0, 5, -5]}
        fontSize={0.6}
        color="#e8dfee"
        anchorX="center"
        anchorY="middle"
      >
        THE LAB
      </Text>

      <Text
        position={[0, 4.5, -5]}
        fontSize={0.2}
        color="#d0bcff"
        anchorX="center"
        anchorY="middle"
      >
        Skills &amp; Core Competencies
      </Text>

      {/* Skills Nodes (Floating Orbs with Text) */}
      <group position={[0, 1.5, -2]}>
        {skills.map((skill, i) => {
          const angle = (i / skills.length) * Math.PI * 2;
          const radius = 3;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = Math.sin(i) * 0.5;

          return (
            <group key={skill.name} position={[x, y, z]}>
              {/* Skill Orb */}
              <mesh castShadow>
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshPhysicalMaterial
                  color="#d0bcff"
                  roughness={0.1}
                  transmission={0.6}
                  thickness={0.5}
                  transparent
                  opacity={0.8}
                  emissive="#7c3aed"
                  emissiveIntensity={skill.level}
                />
              </mesh>

              {/* Glowing ring around orb */}
              <mesh rotation-x={Math.PI / 2}>
                <torusGeometry args={[0.5, 0.02, 16, 32]} />
                <meshBasicMaterial color="#06b6d4" opacity={skill.level} transparent />
              </mesh>

              {/* Skill Label */}
              <Text
                position={[0, 0.6, 0]}
                fontSize={0.2}
                color="#e8dfee"
                anchorX="center"
                anchorY="middle"
              >
                {skill.name}
              </Text>

              {/* Skill Level */}
              <Text
                position={[0, 0.4, 0]}
                fontSize={0.1}
                color="#06b6d4"
                anchorX="center"
                anchorY="middle"
              >
                {`${Math.round(skill.level * 100)}%`}
              </Text>
            </group>
          );
        })}
      </group>

      {/* Central Holographic Core */}
      <mesh position={[0, 1.5, -2]}>
        <octahedronGeometry args={[0.6]} />
        <meshBasicMaterial color="#06b6d4" wireframe />
      </mesh>
    </Room>
  );
}
