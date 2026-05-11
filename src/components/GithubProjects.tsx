// @ts-nocheck
"use client";

import { useEffect, useState, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import projectsData from "@/data/projects.json";

interface Repo {
  name: string;
  description: string;
  html_url: string;
  homepage?: string;
  stars?: number;
  forks?: number;
  language?: string;
  updated_at?: string;
  topics?: string[];
}

function ProjectVisual({ index }: { index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((_, dt) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += dt * 0.5;
      meshRef.current.rotation.x += dt * 0.2;
    }
  });

  // Different shapes based on index
  if (index % 3 === 0) {
    return (
      <mesh ref={meshRef}>
        <octahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial color="#0a0a0a" wireframe emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>
    );
  } else if (index % 3 === 1) {
    return (
      <mesh ref={meshRef}>
        <torusGeometry args={[0.5, 0.2, 16, 100]} />
        <meshStandardMaterial color="#0a0a0a" wireframe emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>
    );
  } else {
    return (
      <mesh ref={meshRef}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#0a0a0a" wireframe emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>
    );
  }
}

export default function GithubProjects() {
  const [repos] = useState<Repo[]>(projectsData);

  return (
    <div className="grid md:grid-cols-3 gap-8 [perspective:1000px]">
      {repos.map((repo, i) => {
        return (
          <div 
            key={repo.name}
            className="relative bg-zinc-900/80 rounded-lg border border-zinc-800 p-5 transition-all duration-500 group hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] overflow-hidden"
          >
            {/* Neon Accent Line */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            
            {/* Window Controls (Mac/Terminal style) */}
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70"></div>
              </div>
              <span className="text-xs font-mono text-zinc-600 group-hover:text-cyan-400/70 transition-colors">
                {repo.name.toLowerCase()}.exe
              </span>
            </div>
            
            {/* 3D Visual with Grid Overlay */}
            <div className="relative w-full h-40 bg-black/40 rounded-md mb-4 overflow-hidden border border-white/5">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20"></div>
              
              <Canvas camera={{ position: [0, 0, 2], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Suspense fallback={null}>
                  <ProjectVisual index={i} />
                </Suspense>
              </Canvas>
            </div>
            
            {/* Content */}
            <h3 className="text-lg font-bold text-white mb-2 font-mono flex items-center gap-2 group-hover:text-cyan-400 transition-colors">
              <span className="text-cyan-500">{">"}</span> {repo.name}
            </h3>
            
            <p className="text-zinc-400 text-xs mb-4 font-mono leading-relaxed line-clamp-3 h-12">
              {repo.description || "No description provided."}
            </p>
            
            {/* Tags & Stats */}
            <div className="flex flex-wrap gap-2 mb-4 font-mono">
              {repo.language && (
                <span className="text-xs bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 text-cyan-300">
                  {repo.language.toLowerCase()}
                </span>
              )}
              <span className="text-xs bg-white/5 px-2 py-0.5 rounded text-zinc-500 flex items-center gap-1">
                stars: {repo.stars || 0}
              </span>
            </div>
            
            {/* Links */}
            <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-4 font-mono">
              <a 
                href={repo.html_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-zinc-500 font-bold flex items-center gap-1 hover:text-white transition-colors"
              >
                git_repo() <span className="material-symbols-outlined text-xs">code</span>
              </a>
              
              {repo.homepage && (
                <a 
                  href={repo.homepage} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-purple-400 font-bold flex items-center gap-1 hover:text-purple-300 transition-colors"
                >
                  live_demo() <span className="material-symbols-outlined text-xs">open_in_new</span>
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
