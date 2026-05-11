// @ts-nocheck
"use client";

import { useRef, useState } from "react";

function BentoCard({ children, className }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 15; // Max 15 degrees
    const rotateY = ((centerX - x) / centerX) * 15; // Max 15 degrees
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div 
      className={`${className} transition-transform duration-200 ease-out relative overflow-hidden`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Spotlight effect */}
      {isHovered && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16,185,129,0.1), transparent 40%)`,
          }}
        ></div>
      )}
      
      {/* Floating Content */}
      <div style={{ transform: 'translateZ(40px)', transformStyle: 'preserve-3d' }} className="h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

export default function BentoTechStack() {
  return (
    <div className="w-full max-w-[1440px] mx-auto py-10">
      {/* CSS for Floating Animation */}
      <style jsx>{`
        @keyframes float-slow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        @keyframes float-medium {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes float-fast {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        .float-1 { animation: float-slow 6s ease-in-out infinite; }
        .float-2 { animation: float-medium 5s ease-in-out infinite; }
        .float-3 { animation: float-fast 4s ease-in-out infinite; }
        .float-4 { animation: float-slow 5.5s ease-in-out infinite; animation-delay: 1s; }
        .float-5 { animation: float-medium 4.5s ease-in-out infinite; animation-delay: 0.5s; }
      `}</style>

      {/* Section Header */}
      <div className="mb-12">
        <span className="text-xs font-mono text-emerald-400 tracking-widest">TECH_STACK.EXE</span>
        <h2 className="text-4xl md:text-5xl font-bold font-sans text-white mt-2">Core Arsenal</h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md">A curated list of technologies I use to build production-ready applications and AI agents.</p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Card 1: Frontend (Large Wide) */}
        <div className="md:col-span-2 md:row-span-1 float-1">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 hover:border-emerald-500/50 transition-all duration-500 group h-full">
            <div>
              <span className="text-xs font-mono text-emerald-400">01. FRONTEND</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-4">User Interfaces & Experience</h3>
              <p className="text-gray-400 text-sm mb-6">Building highly interactive, responsive, and pixel-perfect UIs with a focus on performance and animations.</p>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-auto">
              <span className="bg-zinc-800/50 text-white px-4 py-2 rounded-full text-xs font-medium border border-zinc-700 hover:border-emerald-500 transition-colors">⚛️ React</span>
              <span className="bg-zinc-800/50 text-white px-4 py-2 rounded-full text-xs font-medium border border-zinc-700 hover:border-emerald-500 transition-colors">▲ Next.js</span>
              <span className="bg-zinc-800/50 text-white px-4 py-2 rounded-full text-xs font-medium border border-zinc-700 hover:border-emerald-500 transition-colors">🔷 TypeScript</span>
              <span className="bg-zinc-800/50 text-white px-4 py-2 rounded-full text-xs font-medium border border-zinc-700 hover:border-emerald-500 transition-colors">🍃 Tailwind CSS</span>
            </div>
          </BentoCard>
        </div>

        {/* Card 2: AI & Agents (Tall Card) */}
        <div className="md:col-span-1 md:row-span-2 float-2">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500 group h-full">
            <div>
              <span className="text-xs font-mono text-purple-400">02. AI STACK</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-4">Intelligent Agents</h3>
              <p className="text-gray-400 text-sm">Developing advanced AI agents, RAG pipelines, and integrating Large Language Models into applications.</p>
            </div>
            
            <div className="space-y-3 mt-6">
              <div className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-zinc-700/50 hover:border-purple-500 transition-colors">
                <span className="text-xl">🦜</span>
                <div>
                  <div className="text-white text-xs font-bold">LangChain</div>
                  <div className="text-gray-500 text-[10px]">Orchestration</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-zinc-700/50 hover:border-purple-500 transition-colors">
                <span className="text-xl">🕸️</span>
                <div>
                  <div className="text-white text-xs font-bold">LangGraph</div>
                  <div className="text-gray-500 text-[10px]">Multi-Agent Systems</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-zinc-700/50 hover:border-purple-500 transition-colors">
                <span className="text-xl">🔍</span>
                <div>
                  <div className="text-white text-xs font-bold">RAG</div>
                  <div className="text-gray-500 text-[10px]">Retrieval Augmented Gen</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-zinc-700/50 hover:border-purple-500 transition-colors">
                <span className="text-xl">🤖</span>
                <div>
                  <div className="text-white text-xs font-bold">Agentic AI</div>
                  <div className="text-gray-500 text-[10px]">Autonomous Systems</div>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 3: Backend (Square) */}
        <div className="md:col-span-1 md:row-span-1 float-3">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 hover:border-blue-500/50 transition-all duration-500 group h-full">
            <div>
              <span className="text-xs font-mono text-blue-400">03. BACKEND</span>
              <h3 className="text-xl font-bold text-white mt-2">Architecture</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="text-center p-2 bg-zinc-800/50 rounded-lg border border-zinc-700">
                <div className="text-lg">🟢</div>
                <div className="text-white text-xs mt-1">Node.js</div>
              </div>
              <div className="text-center p-2 bg-zinc-800/50 rounded-lg border border-zinc-700">
                <div className="text-lg">🚀</div>
                <div className="text-white text-xs mt-1">FastAPI</div>
              </div>
              <div className="text-center p-2 bg-zinc-800/50 rounded-lg border border-zinc-700">
                <div className="text-lg">🐍</div>
                <div className="text-white text-xs mt-1">Python</div>
              </div>
              <div className="text-center p-2 bg-zinc-800/50 rounded-lg border border-zinc-700">
                <div className="text-lg">⚡</div>
                <div className="text-white text-xs mt-1">Express</div>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 4: Databases (Small Square) */}
        <div className="md:col-span-1 md:row-span-1 float-4">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 hover:border-orange-500/50 transition-all duration-500 group h-full">
            <div>
              <span className="text-xs font-mono text-orange-400">04. DATA</span>
              <h3 className="text-xl font-bold text-white mt-2">Storage</h3>
            </div>
            
            <div className="space-y-3 mt-4">
              <div className="flex items-center justify-between bg-zinc-800/50 p-3 rounded-lg border border-zinc-700">
                <span className="text-white text-xs font-bold">MongoDB</span>
                <span className="text-orange-400 text-xs">NoSQL</span>
              </div>
              <div className="flex items-center justify-between bg-zinc-800/50 p-3 rounded-lg border border-zinc-700">
                <span className="text-white text-xs font-bold">PostgreSQL</span>
                <span className="text-blue-400 text-xs">SQL</span>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 5: Currently Building (Wide) */}
        <div className="md:col-span-2 md:row-span-1 float-5">
          <BentoCard className="bg-gradient-to-br from-emerald-900/20 to-zinc-900/50 backdrop-blur-md border border-emerald-900/50 rounded-3xl p-8 hover:border-emerald-500/50 transition-all duration-500 group h-full">
            <div>
              <span className="text-xs font-mono text-emerald-400">05. FOCUS</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-2">Currently Building</h3>
              <p className="text-gray-400 text-sm">Focusing on multi-agent systems and Model Context Protocol (MCP) servers.</p>
            </div>
            
            <div className="flex items-center gap-4 mt-4">
              <div className="flex-1 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                <div className="text-emerald-400 text-xs font-bold">AI Interview Coach</div>
                <div className="text-gray-500 text-[10px] mt-0.5">LangGraph · Next.js</div>
              </div>
              <div className="flex-1 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                <div className="text-emerald-400 text-xs font-bold">Expense Tracker MCP</div>
                <div className="text-gray-500 text-[10px] mt-0.5">Node.js · MongoDB</div>
              </div>
            </div>
          </BentoCard>
        </div>

      </div>
    </div>
  );
}
