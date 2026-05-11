// @ts-nocheck
"use client";

import { useState, useEffect, useRef } from "react";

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
    const rotateX = ((y - centerY) / centerY) * 10; // Max 10 degrees
    const rotateY = ((centerX - x) / centerX) * 10; // Max 10 degrees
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
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139,92,246,0.1), transparent 40%)`,
          }}
        ></div>
      )}
      
      {/* Floating Content */}
      <div style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }} className="h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

interface Message {
  id: string;
  sender: "visitor" | "me";
  text: string;
  isPills?: boolean;
  pills?: string[];
  isProjects?: boolean;
  projects?: Array<{ title: string, tech: string, url: string }>;
  isButtons?: boolean;
  buttons?: Array<{ label: string, url: string, color: string }>;
}

export default function ChatAbout() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingFor, setTypingFor] = useState<"visitor" | "me" | null>(null);
  const [inputValue, setInputValue] = useState("");
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const fullConversation: Message[] = [
    { id: "1", sender: "visitor", text: "Hey, who are you?" },
    { id: "2", sender: "me", text: "Hey! I'm Raghunandan Kumar 👋\nFull Stack Developer and AI Engineer\nbased in India 🇮🇳" },
    { id: "3", sender: "visitor", text: "What do you actually build?" },
    { id: "4", sender: "me", text: "I build two kinds of things —\n\nFull stack web apps with MERN,\nNext.js and TypeScript.\n\nAnd AI agents that actually think —\nusing LangChain, LangGraph,\nRAG pipelines and MCP servers." },
    { id: "5", sender: "visitor", text: "What are you working on right now?" },
    {
      id: "6", sender: "me", text: "Two projects right now 🔥", isProjects: true, projects: [
        { title: "🤖 AI Interview Coach", tech: "LangGraph · RAG · Next.js", url: "https://github.com/Raghunandan2813" },
        { title: "💸 Expense Tracker MCP Server", tech: "MCP · Node.js · Python", url: "https://github.com/Raghunandan2813" }
      ]
    },
    { id: "7", sender: "visitor", text: "What's your stack look like?" },
    { id: "8", sender: "me", text: "Here's my full stack 👇", isPills: true, pills: ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "FastAPI", "Python", "Express", "LangChain", "LangGraph", "RAG", "MCP", "MongoDB", "PostgreSQL"] },
    { id: "9", sender: "visitor", text: "Are you open to work?" },
    { id: "10", sender: "me", text: "Yes! 🟢\nOpen to full-time roles and\ninteresting AI projects.\nLet's build something together." },
    { id: "11", sender: "visitor", text: "How do I reach you?" },
    {
      id: "12", sender: "me", text: "Hit me up here 👇", isButtons: true, buttons: [
        { label: "💼 LinkedIn", url: "https://linkedin.com/in/raghunandan-kumar-730747253", color: "#0077b5" },
        { label: "🐙 GitHub", url: "https://github.com/Raghunandan2813", color: "#161b22" }
      ]
    }
  ];

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMessages([]);
          setHasStarted(false);
          setTimeout(() => setHasStarted(true), 100);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let currentMessageIndex = 0;

    const showNextMessage = () => {
      if (currentMessageIndex >= fullConversation.length) return;

      const nextMsg = fullConversation[currentMessageIndex];

      setIsTyping(true);
      setTypingFor(nextMsg.sender);

      const typingDuration = nextMsg.sender === "visitor" ? 600 : 1200;

      timeoutRef.current = setTimeout(() => {
        setIsTyping(false);
        setTypingFor(null);
        setMessages((prev) => [...prev, nextMsg]);
        currentMessageIndex++;

        if (currentMessageIndex < fullConversation.length) {
          const nextNextMsg = fullConversation[currentMessageIndex];
          const delay = nextNextMsg.sender === "visitor" ? 800 : 1500;
          timeoutRef.current = setTimeout(showNextMessage, delay);
        }
      }, typingDuration);
    };

    timeoutRef.current = setTimeout(showNextMessage, 1000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [hasStarted]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "visitor",
      text: inputValue
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    setIsTyping(true);
    setTypingFor("me");

    setTimeout(() => {
      setIsTyping(false);
      setTypingFor(null);
      const aiReply: Message = {
        id: (Date.now() + 1).toString(),
        sender: "me",
        text: "I'm on it! I'm an AI agent trained on Raghunandan's profile. I know all about his skills, projects, and experience. How can I help you more?"
      };
      setMessages((prev) => [...prev, aiReply]);
    }, 2000);
  };

  return (
    <div ref={sectionRef} className="w-full max-w-[1440px] mx-auto mt-16 font-sans">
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
        .float-1 { animation: float-slow 6s ease-in-out infinite; }
        .float-2 { animation: float-medium 5s ease-in-out infinite; }
        .float-3 { animation: float-slow 5.5s ease-in-out infinite; animation-delay: 1s; }
      `}</style>

      {/* Section Header */}
      <div className="mb-12 text-left">
        <span className="text-xs font-mono text-purple-400 tracking-widest">ABOUT_ME.EXE</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Get to know me.</h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md">Interactive chat and quick facts about my journey.</p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Card 1: Chat Window (Large) */}
        <div className="md:col-span-2 md:row-span-2 float-1">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-500 group h-[600px] flex flex-col">
            {/* macOS Style Top Bar */}
            <div className="bg-zinc-900/80 px-4 py-3 flex items-center justify-between border-b border-zinc-800">
              <div className="flex gap-1.5 items-center">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-center flex-1 ml-4">
                <div className="text-white font-sans text-sm font-bold flex items-center justify-center gap-1.5">
                  Raghunandan Kumar
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                </div>
                <div className="text-gray-500 font-sans text-xs">AI Agent Persona</div>
              </div>
            </div>

            {/* Chat Messages */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2.5 ${msg.sender === "me" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono ${msg.sender === "me"
                    ? "bg-purple-600 text-white border-2 border-purple-400"
                    : "bg-zinc-800 text-gray-400 border border-zinc-700"
                    }`}>
                    {msg.sender === "me" ? "RK" : "?"}
                  </div>

                  <div
                    className={`max-w-[75%] p-3.5 rounded-2xl whitespace-pre-line text-sm font-sans ${msg.sender === "me"
                      ? "bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-br-none"
                      : "bg-zinc-800/90 text-white rounded-bl-none"
                      }`}
                  >
                    {msg.text}

                    {msg.isProjects && msg.projects && (
                      <div className="mt-3 flex flex-col gap-2">
                        {msg.projects.map((proj, i) => (
                          <a
                            key={i}
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-black/30 p-3 rounded-lg border border-zinc-700 hover:border-purple-400/50 transition-all hover:-translate-y-0.5"
                          >
                            <div className="font-bold text-white text-xs">{proj.title}</div>
                            <div className="text-gray-400 text-xs mt-0.5">{proj.tech}</div>
                            <div className="text-purple-300 text-xs mt-1 text-right">View on GitHub →</div>
                          </a>
                        ))}
                      </div>
                    )}

                    {msg.isPills && msg.pills && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {msg.pills.map((pill, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-0.5 bg-white/10 rounded-full text-gray-300"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    )}

                    {msg.isButtons && msg.buttons && (
                      <div className="mt-3 flex flex-col gap-2">
                        {msg.buttons.map((btn, i) => (
                          <a
                            key={i}
                            href={btn.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center p-2.5 rounded-lg text-white font-bold text-xs transition-opacity hover:opacity-90"
                            style={{ backgroundColor: btn.color }}
                          >
                            {btn.label} →
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className={`flex items-end gap-2.5 ${typingFor === "me" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono ${typingFor === "me"
                    ? "bg-purple-600 text-white"
                    : "bg-zinc-800 text-gray-400"
                    }`}>
                    {typingFor === "me" ? "RK" : "?"}
                  </div>
                  <div className={`p-3.5 rounded-2xl ${typingFor === "me"
                    ? "bg-gradient-to-br from-purple-600 to-indigo-700 rounded-br-none"
                    : "bg-zinc-800/90 rounded-bl-none"
                    }`}>
                    <div className="flex gap-1 items-center h-5">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce animation-delay-200"></span>
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce animation-delay-400"></span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-zinc-900/50 border-t border-zinc-800 flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Ask Raghunandan anything..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="w-full bg-zinc-800/80 border border-zinc-700 rounded-full py-2.5 px-5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                />
              </div>
              <button
                onClick={handleSendMessage}
                className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white hover:bg-purple-700 transition-colors"
              >
                →
              </button>
            </div>
          </BentoCard>
        </div>

        {/* Card 2: Quick Stats (Small) */}
        <div className="md:col-span-1 md:row-span-1 float-2">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-6 hover:border-emerald-500/50 transition-all duration-500 group h-full flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-emerald-400">01. STATS</span>
              <h3 className="text-xl font-bold text-white mt-2 mb-4">At a Glance</h3>
            </div>
            
            <div className="space-y-3">
              <div className="bg-zinc-800/50 p-3 rounded-lg border border-zinc-700 flex items-center gap-2">
                <span>⭐</span>
                <span className="text-white text-xs font-bold">2+ Years Experience</span>
              </div>
              <div className="bg-zinc-800/50 p-3 rounded-lg border border-zinc-700 flex items-center gap-2">
                <span>🚀</span>
                <span className="text-white text-xs font-bold">5+ Projects Shipped</span>
              </div>
              <div className="bg-zinc-800/50 p-3 rounded-lg border border-zinc-700 flex items-center gap-2">
                <span>🤖</span>
                <span className="text-white text-xs font-bold">AI Specialist</span>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Card 3: Recent Activity (Small) */}
        <div className="md:col-span-1 md:row-span-1 float-3">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-6 hover:border-blue-500/50 transition-all duration-500 group h-full flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-blue-400">02. ACTIVITY</span>
              <h3 className="text-xl font-bold text-white mt-2 mb-4">Latest Logs</h3>
            </div>
            
            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex gap-2">
                <span>⬆️</span>
                <div>Pushed to ai-coach <span className="text-gray-600">· 2d ago</span></div>
              </div>
              <div className="flex gap-2">
                <span>⭐</span>
                <div>Starred langchain <span className="text-gray-600">· 4d ago</span></div>
              </div>
              <div className="flex gap-2">
                <span>🍴</span>
                <div>Forked RAG template <span className="text-gray-600">· 1w ago</span></div>
              </div>
            </div>
          </BentoCard>
        </div>

      </div>
    </div>
  );
}
