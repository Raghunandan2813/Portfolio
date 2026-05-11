// @ts-nocheck
"use client";

import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import projectsData from "@/data/projects.json";

interface Repo {
  name: string;
  description: string;
  html_url: string;
  homepage?: string;
  language?: string;
  stars?: number;
}

function ProjectCard({ repo, position, rotation, index }: { repo: Repo, position: [number, number, number], rotation: [number, number, number], index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [btn1Hovered, setBtn1Hovered] = useState(false);
  const [btn2Hovered, setBtn2Hovered] = useState(false);

  // Create a gradient texture
  const gradientTexture = useRef<THREE.CanvasTexture>();
  if (!gradientTexture.current && typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 1;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, '#0aa05fff'); // Cyan
    grad.addColorStop(1, '#014b70ff'); // Pink (matches Workstation "Backend" node)
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 1);
    gradientTexture.current = new THREE.CanvasTexture(canvas);
  }

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (meshRef.current) {
      // Subtle floating animation
      meshRef.current.position.y = position[1] + Math.sin(time + index) * 0.1;

      // Smooth scale on hover
      const targetScale = hovered ? 1.05 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }

    if (lineRef.current) {
      // Moves up and down between -1.8 and 1.8
      lineRef.current.position.y = Math.sin(time * 2) * 1.8;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* 3D Card Background */}
      <boxGeometry args={[3, 4, 0.1]} />
      <meshStandardMaterial
        color={hovered ? "#0a0a0a" : "#141414"}
        roughness={0.6}
        metalness={0.1}
        emissive={hovered ? "#42a96bff" : "#000000"}
        emissiveIntensity={hovered ? 0.2 : 0.0}
      />

      {/* Gradient Hover Overlay */}
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[2.95, 3.95]} />
        <meshBasicMaterial
          map={gradientTexture.current}
          transparent
          opacity={hovered ? 0.3 : 0.0}
        />
      </mesh>

      {/* Neon Border Effect */}
      <lineSegments>
        <edgesGeometry attach="geometry" args={[new THREE.BoxGeometry(3, 4, 0.1)]} />
        <lineBasicMaterial attach="material" color={hovered ? "#1e8d63ff" : "#333333"} linewidth={2} />
      </lineSegments>

      {/* Moving Scanning Line */}
      <mesh ref={lineRef} position={[0, 0, 0.07]}>
        <planeGeometry args={[2.9, 0.1]} />
        <meshBasicMaterial
          map={gradientTexture.current}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Header */}
      <Text
        position={[0, 1.7, 0.06]}
        fontSize={0.12}
        color="#00f0ff"
        anchorX="center"
        anchorY="middle"
      >
        {`> project 0${index + 1}`}
      </Text>

      {/* Title */}
      <Text
        position={[0, 1.3, 0.06]}
        fontSize={0.22}
        color="#ffffff"
        maxWidth={2.6}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
      >
        {repo.name}
      </Text>

      {/* Description */}
      <Text
        position={[0, 0.3, 0.06]}
        fontSize={0.12}
        color="#cccccc"
        maxWidth={2.6}
        textAlign="center"
        anchorX="center"
        anchorY="top"
        lineHeight={1.4}
      >
        {repo.description || "No description provided."}
      </Text>

      {/* Stats */}
      <Text
        position={[0, -0.8, 0.06]}
        fontSize={0.1}
        color="#666666"
        anchorX="center"
        anchorY="middle"
      >
        {`${repo.language ? repo.language.toLowerCase() : "unknown"} | stars: ${repo.stars || 0}`}
      </Text>

      {/* Buttons */}

      {/* Repo Button */}
      <mesh
        position={[-0.7, -1.4, 0.06]}
        onPointerOver={(e) => { e.stopPropagation(); setBtn1Hovered(true); }}
        onPointerOut={() => setBtn1Hovered(false)}
        onClick={(e) => { e.stopPropagation(); window.open(repo.html_url, '_blank'); }}
      >
        <planeGeometry args={[1.1, 0.4]} />
        <meshStandardMaterial color={btn1Hovered ? "#00f0ff" : "#222222"} emissive={btn1Hovered ? "#00f0ff" : "#000000"} emissiveIntensity={btn1Hovered ? 1.0 : 0.0} />
        <Text
          position={[0, 0, 0.01]}
          fontSize={0.1}
          color={btn1Hovered ? "#000000" : "#ffffff"}
          anchorX="center"
          anchorY="middle"
        >
          git_repo()
        </Text>
      </mesh>

      {/* Live Demo Button (if available) */}
      {repo.homepage && (
        <mesh
          position={[0.7, -1.4, 0.06]}
          onPointerOver={(e) => { e.stopPropagation(); setBtn2Hovered(true); }}
          onPointerOut={() => setBtn2Hovered(false)}
          onClick={(e) => { e.stopPropagation(); window.open(repo.homepage, '_blank'); }}
        >
          <planeGeometry args={[1.1, 0.4]} />
          <meshStandardMaterial color={btn2Hovered ? "#7c3aed" : "#222222"} emissive={btn2Hovered ? "#7c3aed" : "#000000"} emissiveIntensity={btn2Hovered ? 1.0 : 0.0} />
          <Text
            position={[0, 0, 0.01]}
            fontSize={0.1}
            color={btn2Hovered ? "#ffffff" : "#cccccc"}
            anchorX="center"
            anchorY="middle"
          >
            live_demo()
          </Text>
        </mesh>
      )}
    </mesh>
  );
}

function Carousel({ repos }: { repos: Repo[] }) {
  const carouselRef = useRef<THREE.Group>(null);

  return (
    <group ref={carouselRef}>
      {repos.map((repo, i) => {
        // Arrange in a curved arc in front of the camera
        const spread = 0.6; // Distance between cards in radians
        const totalWidth = (repos.length - 1) * spread;
        const angle = -totalWidth / 2 + i * spread;

        const radius = 5;
        const x = Math.sin(angle) * radius;
        // Center card (angle=0) will be at z=0
        const z = -Math.cos(angle) * radius + radius;
        const y = 0;

        // Rotate to face the camera
        const ry = -angle;

        return (
          <ProjectCard
            key={repo.name}
            repo={repo}
            position={[x, y, z]}
            rotation={[0, ry, 0]}
            index={i}
          />
        );
      })}
    </group>
  );
}

export default function ProjectCarousel() {
  const [repos] = useState<Repo[]>(projectsData);

  return (
    <div className="w-full h-[600px] relative">
      <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
        <ambientLight intensity={0.2} />

        {/* Spotlight from top, like a desk lamp */}
        <spotLight
          position={[0, 6, 3]}
          angle={0.5}
          penumbra={0.5}
          intensity={50}
          color="#ffffff"
          castShadow
        />

        <Suspense fallback={null}>
          <Carousel repos={repos} />

          {/* Grid Background in 3D */}
          <gridHelper args={[20, 20, "#333333", "#111111"]} position={[0, -3, 0]} />

          {/* Subtle Glow Effect */}
          <EffectComposer>
            <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} intensity={0.5} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      {/* Overlay instructions */}
      {repos.length > 1 ? (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono text-zinc-600 pointer-events-none">
          Rotating carousel. Hover cards to pause or click buttons.
        </div>
      ) : (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono text-zinc-600 pointer-events-none">
          Click buttons on the card to open links.
        </div>
      )}
    </div>
  );
}
