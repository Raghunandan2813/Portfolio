// @ts-nocheck
"use client";

import { useRef, useState, useEffect, useCallback, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import LaptopHero from "@/components/LaptopHero";
import Workstation from "@/components/Workstation";

/* ── Global Background: Particle Sphere ── */
function HeroVisual() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const [positions, colors] = useMemo(() => {
    const count = 2000; // Reduced slightly for performance with cubes
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      
      const r = 1.5 + Math.random() * 0.3; // Large sphere
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      const mix = i / count;
      cols[i * 3] = 0;
      cols[i * 3 + 1] = 0.9 * (1 - mix) + 0.3 * mix;
      cols[i * 3 + 2] = 1 * (1 - mix) + 0.9 * mix;
    }
    return [pos, cols];
  }, []);

  useFrame((state, dt) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.03;
      pointsRef.current.rotation.x += dt * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.01} sizeAttenuation={true} vertexColors={true} transparent opacity={0.4} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ── Global Background: Floating Code Cubes (Now Full Screen) ── */
function GlobalCubes() {
  const groupRef = useRef<THREE.Group>(null);
  
  const cubes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 80; i++) { // More cubes
      arr.push({
        pos: [
          (Math.random() - 0.5) * 8, // Spread wider
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 5  // Depth
        ],
        size: Math.random() * 0.2 + 0.05,
        speed: Math.random() * 0.3 + 0.1,
        isWireframe: Math.random() > 0.4,
      });
    }
    return arr;
  }, []);

  useFrame((state, dt) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.05;
      const time = state.clock.getElapsedTime();
      
      groupRef.current.children.forEach((child, i) => {
        const c = cubes[i];
        if (c) {
          child.position.y += Math.sin(time * c.speed + i) * 0.001;
          child.rotation.x += dt * 0.1;
          child.rotation.z += dt * 0.05;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {cubes.map((c, i) => (
        <mesh key={i} position={c.pos}>
          <boxGeometry args={[c.size, c.size, c.size]} />
          <meshStandardMaterial 
            color={c.isWireframe ? "#00f0ff" : "#7c3aed"} 
            wireframe={c.isWireframe}
            transparent
            opacity={0.5} // Lower opacity for background
            emissive={c.isWireframe ? "#00f0ff" : "#7c3aed"}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── Project Visuals ── */
function Project1Visual() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (meshRef.current) meshRef.current.rotation.y += dt * 0.5; });
  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.8, 0]} />
      <meshStandardMaterial color="#00f0ff" wireframe emissive="#00f0ff" emissiveIntensity={0.3} />
    </mesh>
  );
}

function Project2Visual() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.children.forEach((child, i) => {
        child.position.x = ((i * 0.8 + time) % 3) - 1.5;
      });
    }
  });
  return (
    <group ref={groupRef}>
      <mesh position={[-1, 0, 0]}><boxGeometry args={[0.2, 0.2, 0.2]} /><meshStandardMaterial color="#7c3aed" /></mesh>
      <mesh position={[0, 0, 0]}><boxGeometry args={[0.2, 0.2, 0.2]} /><meshStandardMaterial color="#7c3aed" /></mesh>
      <mesh position={[1, 0, 0]}><boxGeometry args={[0.2, 0.2, 0.2]} /><meshStandardMaterial color="#7c3aed" /></mesh>
    </group>
  );
}

function Project3Visual() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += dt * 0.5;
    }
  });
  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[0.5, 0.15, 16, 100]} />
      <meshStandardMaterial color="#10b981" wireframe emissive="#10b981" emissiveIntensity={0.3} />
    </mesh>
  );
}

export default function Home() {
  return (
    <>
      {/* Portfolio Content */}
      <div className="opacity-100">
        {/* TopNavBar */}
        <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <div className="flex justify-between items-center px-6 md:px-margin-desktop py-4 max-w-[1440px] mx-auto">
            <span className="font-sans text-xl font-bold text-white tracking-tight">RK.DEV</span>
            <div className="hidden md:flex items-center gap-8">
              <a className="text-white border-b-2 border-white pb-1 font-sans text-sm font-medium" href="#hero">Home</a>
              <a className="text-gray-400 hover:text-white transition-colors font-sans text-sm font-medium" href="#about">About</a>
              <a className="text-gray-400 hover:text-white transition-colors font-sans text-sm font-medium" href="#projects">Projects</a>
              <a className="text-gray-400 hover:text-white transition-colors font-sans text-sm font-medium" href="#pipeline">Experience</a>
              <a className="text-gray-400 hover:text-white transition-colors font-sans text-sm font-medium" href="#contact">Contact</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="#contact" className="bg-white text-black px-5 py-2 rounded-lg font-bold text-sm hover:bg-gray-200 transition-all">Hire Me</a>
            </div>
          </div>
        </nav>

        {/* Global 3D Background Canvas (Now with both particles and cubes) */}
        <div className="fixed inset-0 z-0 pointer-events-none bg-black">
          <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
            <Suspense fallback={null}>
              <HeroVisual />
              <GlobalCubes />
            </Suspense>
          </Canvas>
        </div>

        {/* Main Content */}
        <main className="ml-0 text-white relative z-10 bg-transparent">
          {/* Global Subtle Grid covering all sections */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

          {/* Hero Section */}
          <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-transparent">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,240,255,0.05)_0%,_transparent_70%)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(124,58,237,0.03)_0%,_transparent_50%)]"></div>
            </div>
            
            {/* Full Screen 3D Workstation */}
            <div className="w-full h-full relative z-10">
              <Canvas camera={{ position: [0, 1, 3], fov: 45 }} shadows>
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
                <Suspense fallback={null}>
                  <Workstation />
                </Suspense>
              </Canvas>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="relative py-32 px-6 md:px-24 grid md:grid-cols-2 gap-16 items-center bg-transparent">
            {/* Left Side: VS Code Terminal */}
            <div className="glass-pane rounded-xl overflow-hidden border border-white/10 shadow-2xl h-[450px] bg-zinc-900/50 relative z-10">
              <div className="bg-zinc-800 px-4 py-3 flex gap-2">
                <div className="w-3 h-3 rounded-[50%] bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-[50%] bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-[50%] bg-green-500/50"></div>
                <span className="ml-4 font-mono text-xs text-gray-500">bash — 80x24</span>
              </div>
              <div className="p-6 font-mono text-sm text-white leading-relaxed overflow-y-auto h-[calc(100%-40px)]">
                <div className="mb-4"><span className="text-cyan-400">$</span> whoami</div>
                <div className="mb-6 text-gray-300">Raghunandan Kumar: A Full Stack Developer based in the digital ether. I specialize in turning complex logic into seamless experiences.</div>
                
                <div className="mb-4"><span className="text-cyan-400">$</span> cat skills.json</div>
                <div className="mb-6 text-gray-300">
                  <span className="text-yellow-300">{"{"}</span><br />
                  &nbsp;&nbsp;<span className="text-purple-400">&quot;frontend&quot;</span>: <span className="text-green-300">[&quot;React&quot;, &quot;Next.js&quot;, &quot;Tailwind&quot;]</span>,<br />
                  &nbsp;&nbsp;<span className="text-purple-400">&quot;backend&quot;</span>: <span className="text-green-300">[&quot;Node.js&quot;, &quot;Python&quot;, &quot;Go&quot;]</span>,<br />
                  &nbsp;&nbsp;<span className="text-purple-400">&quot;ai&quot;</span>: <span className="text-green-300">[&quot;LangChain&quot;, &quot;RAG&quot;, &quot;PromptEng&quot;]</span><br />
                  <span className="text-yellow-300">{"}"}</span>
                </div>
                
                <div className="mt-8 terminal-cursor text-cyan-400 font-bold">$ ready_</div>
              </div>
            </div>
            
            {/* Right Side: Replaced specific visual with a message or kept it empty to let global background shine */}
            <div className="h-[450px] relative z-10 flex flex-col justify-center">
              <div className="mb-4 inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full w-fit">
                <span className="text-xs font-mono text-purple-400">SYSTEM_COMPONENTS</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Modular Architecture</h3>
              <p className="text-gray-400 leading-relaxed max-w-md">
                The floating cubes you see in the background represent the modular, scalable components I build. Each block is a service, a component, or an API working in harmony.
              </p>
            </div>
          </section>

          {/* Projects Section (3D Tilted Grid) */}
          <section id="projects" className="relative py-32 px-6 md:px-24 bg-transparent overflow-hidden">
            <div className="relative z-10 max-w-[1440px] mx-auto">
              <div className="mb-16">
                <span className="text-xs font-mono text-cyan-400">PORTFOLIO.EXE</span>
                <h2 className="text-4xl md:text-5xl font-bold font-sans text-white mt-2">Featured Projects</h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-12 [perspective:1000px]">
                
                {/* Project 1: Tilted Left */}
                <div className="glass-pane rounded-xl border border-white/10 p-6 bg-zinc-900/30 transition-all duration-500 group [transform:rotateY(15deg)_rotateX(5deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.05)] hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] hover:z-20">
                  <div className="w-full h-48 bg-zinc-800/50 rounded-lg mb-6 overflow-hidden">
                    <Canvas camera={{ position: [0, 0, 2], fov: 45 }}>
                      <ambientLight intensity={0.5} />
                      <pointLight position={[10, 10, 10]} intensity={1} />
                      <Suspense fallback={null}>
                        <Project1Visual />
                      </Suspense>
                    </Canvas>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">AI Code Reviewer</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    Automated pull request reviewer using LLMs to detect bugs and suggest optimizations.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Next.js</span>
                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">LangChain</span>
                  </div>
                  <a href="#" className="text-sm text-white font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    View Repository <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>

                {/* Project 2: Center (Flat) */}
                <div className="glass-pane rounded-xl border border-white/10 p-6 bg-zinc-900/30 transition-all duration-500 group [transform:rotateY(0deg)_rotateX(5deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.05)] hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] hover:z-20">
                  <div className="w-full h-48 bg-zinc-800/50 rounded-lg mb-6 overflow-hidden">
                    <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
                      <ambientLight intensity={0.5} />
                      <pointLight position={[10, 10, 10]} intensity={1} />
                      <Suspense fallback={null}>
                        <Project2Visual />
                      </Suspense>
                    </Canvas>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">Distributed Queue</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    High-performance distributed task queue built in Go with Redis as the broker.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Go</span>
                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Redis</span>
                  </div>
                  <a href="#" className="text-sm text-white font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    View Repository <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>

                {/* Project 3: Tilted Right */}
                <div className="glass-pane rounded-xl border border-white/10 p-6 bg-zinc-900/30 transition-all duration-500 group [transform:rotateY(-15deg)_rotateX(5deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.05)] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] hover:z-20">
                  <div className="w-full h-48 bg-zinc-800/50 rounded-lg mb-6 overflow-hidden">
                    <Canvas camera={{ position: [0, 0, 2], fov: 45 }}>
                      <ambientLight intensity={0.5} />
                      <pointLight position={[10, 10, 10]} intensity={1} />
                      <Suspense fallback={null}>
                        <Project3Visual />
                      </Suspense>
                    </Canvas>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">Smart Search</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    RAG-based search engine for technical documentation using vector embeddings.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Python</span>
                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Pinecone</span>
                  </div>
                  <a href="#" className="text-sm text-white font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    View Repository <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>

              </div>
            </div>
          </section>

        </main>
      </div>
    </>
  );
}
