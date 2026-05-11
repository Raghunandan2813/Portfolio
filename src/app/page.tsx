// @ts-nocheck
"use client";

import { useRef, useState, useEffect, useCallback, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import LaptopHero from "@/components/LaptopHero";
import Workstation from "@/components/Workstation";
import ProjectCarousel from "@/components/ProjectCarousel";
import ChatAbout from "@/components/ChatAbout";
import EmailContact from "@/components/EmailContact";
import BentoTechStack from "@/components/BentoTechStack";
/* ── Reveal on Scroll Component ── */
function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-20 scale-95"
        }`}
    >
      {children}
    </div>
  );
}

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

function FloatingCubes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          child.position.y += Math.sin(time * 1.5 + i) * 0.002;
          child.rotation.x += dt * 0.5;
          child.rotation.y += dt * 0.2;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-2, 1, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshPhongMaterial color="#00f0ff" shininess={100} transparent opacity={0.7} emissive="#00f0ff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[2, -1, -1]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshPhongMaterial color="#ff007f" shininess={100} transparent opacity={0.7} emissive="#ff007f" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[1, 2, 1]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshPhongMaterial color="#00f0ff" shininess={100} transparent opacity={0.7} emissive="#00f0ff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-1, -2, 2]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshPhongMaterial color="#7c3aed" shininess={100} transparent opacity={0.7} emissive="#7c3aed" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0, -2]}>
        <boxGeometry args={[1.0, 1.0, 1.0]} />
        <meshPhongMaterial color="#ff007f" shininess={100} transparent opacity={0.7} emissive="#ff007f" emissiveIntensity={0.5} />
      </mesh>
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
  const [bootStage, setBootStage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (bootStage !== 2) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [bootStage]);

  return (
    <>
      {/* Portfolio Content */}
      <div className="opacity-100">
        <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] md:w-[90%] max-w-5xl z-50 bg-black/80 backdrop-blur-md border border-zinc-800 rounded-2xl md:rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="flex justify-between items-center px-6 py-3 md:px-8 md:py-3">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-white font-sans font-bold text-base md:text-lg tracking-wider">RK.DEV</span>
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
            </div>

            {/* Nav Links - Desktop Only */}
            <div className={`hidden md:flex items-center gap-8 font-sans text-sm font-medium ${bootStage !== 2 ? 'pointer-events-none opacity-50' : 'transition-all'}`}>
              <a className="text-white hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all" href="#hero">Home</a>
              <a className="text-gray-400 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all" href="#about">About</a>
              <a className="text-gray-400 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all" href="#projects">Projects</a>
              <a className="text-gray-400 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all" href="#contact">Contact</a>
            </div>

            {/* Action Button & Socials */}
            <div className={`flex items-center gap-4 md:gap-6 ${bootStage !== 2 ? 'pointer-events-none opacity-50' : 'transition-all'}`}>
              {/* Social Icons - Desktop Only */}
              <div className="hidden md:flex items-center gap-4 text-gray-400">
                <a href="https://github.com/Raghunandan2813" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all" title="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                </a>
                <a href="https://www.linkedin.com/in/raghunandan-kumar-730747253/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all" title="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </div>

              {/* Hire Me Button - Desktop */}
              <a href="#contact" className="hidden md:block bg-emerald-600 text-white px-5 py-2 rounded-full font-bold text-xs hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
                Hire Me
              </a>

              {/* Hire Me Icon - Mobile */}
              <a href="#contact" className="md:hidden bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20" title="Hire Me">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
              </a>

              {/* Menu Button - Mobile */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden bg-zinc-800 text-white p-2 rounded-full border border-zinc-700 hover:border-emerald-500 transition-all"
              >
                {isMenuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 w-full md:hidden border border-zinc-800 py-4 px-6 flex flex-col gap-4 font-sans text-sm font-medium bg-black/95 rounded-2xl mt-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <a className="text-white hover:text-emerald-400 transition-colors" href="#hero" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a className="text-gray-400 hover:text-white hover:text-emerald-400 transition-colors" href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
              <a className="text-gray-400 hover:text-white hover:text-emerald-400 transition-colors" href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
              <a className="text-gray-400 hover:text-white hover:text-emerald-400 transition-colors" href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
              
              <hr className="border-zinc-800" />
              
              <div className="flex gap-4 text-gray-400 text-xs">
                <a href="https://github.com/Raghunandan2813" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                <a href="https://www.linkedin.com/in/raghunandan-kumar-730747253/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              </div>
            </div>
          )}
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
              <Canvas camera={{ position: isMobile ? [0, 1.5, 4.5] : [0, 1, 3], fov: 45 }} shadows>
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
                <Suspense fallback={null}>
                  <Workstation bootStage={bootStage} setBootStage={setBootStage} />
                </Suspense>
              </Canvas>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="relative py-16 md:py-32 px-6 md:px-24 bg-transparent">
            <Reveal>
              <ChatAbout />
            </Reveal>
          </section>

          {/* Tech Stack Section */}
          <section id="tech-stack" className="relative py-16 md:py-32 px-6 md:px-24 bg-transparent overflow-hidden">
            <Reveal>
              <BentoTechStack />
            </Reveal>
          </section>

          {/* Projects Section (3D Tilted Grid) */}
          <section id="projects" className="relative py-16 md:py-32 px-6 md:px-24 bg-transparent overflow-hidden">
            <Reveal>
              <div className="relative z-10 max-w-[1440px] mx-auto">
                <div className="mb-16">
                  <span className="text-xs font-mono text-cyan-400">PORTFOLIO.EXE</span>
                  <h2 className="text-4xl md:text-5xl font-bold font-sans text-white mt-2">Featured Projects</h2>
                  <ProjectCarousel />
                </div>
              </div>
            </Reveal>
          </section>

          {/* Contact Section */}
          <section id="contact" className="relative py-16 md:py-32 px-6 md:px-24 bg-transparent overflow-hidden">
            <Reveal>
              <EmailContact />
            </Reveal>
          </section>

        </main>
      </div>
    </>
  );
}
