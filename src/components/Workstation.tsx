// @ts-nocheck
"use client";

import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sparkles, Html, RoundedBox } from "@react-three/drei";
import BentoTechStack from "./BentoTechStack";
import * as THREE from "three";
import { gsap } from "gsap";

/* ── Live IDE / OS Canvas Texture ── */
function useCodeTexture(bootStage, screenContent, hoveredIcon) {
  const canvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    return c;
  }, []);

  const texture = useMemo(() => new THREE.CanvasTexture(canvas), [canvas]);

  const profileImg = useMemo(() => {
    if (typeof window === "undefined") return null;
    const img = new Image();
    img.src = "/profile.jpg";
    return img;
  }, []);

  const fullCode = `const Raghunandan = {
  role: "Full Stack + AI Engineer",
  stack: {
    frontend : ["React", "Next.js", "TS"],
    backend  : ["Node.js", "FastAPI"],
    ai       : ["LangChain", "RAG"],
  },
  location: "India 🇮🇳",
}`;

  const terminalOutput = [
    "$ git status",
    "On branch main",
    "nothing to commit ✓",
    "",
    "$ npm run dev",
    "▲ Next.js 14 ready",
    "Local: localhost:3000",
    "",
    "$ python agent.py",
    "🤖 Agent initialized...",
    "📚 RAG pipeline loaded",
    "✓ Ready to think"
  ];

  const [codeIndex, setCodeIndex] = useState(0);
  const [bootProgress, setBootProgress] = useState(0);
  const [githubData, setGithubData] = useState({
    public_repos: 18,
    followers: 47,
    commits: 250,
    prs: 32
  });

  // Fetch GitHub Data
  useEffect(() => {
    fetch("https://api.github.com/users/Raghunandan2813")
      .then(res => res.json())
      .then(data => {
        setGithubData(prev => ({
          ...prev,
          public_repos: data.public_repos || prev.public_repos,
          followers: data.followers || prev.followers
        }));
      })
      .catch(err => console.log("GitHub fetch error:", err));
  }, []);

  // Typing effect for code
  useEffect(() => {
    if (bootStage !== 2 || screenContent !== "ide") return;

    const interval = setInterval(() => {
      setCodeIndex(prev => {
        if (prev >= fullCode.length) return 0;
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [bootStage, screenContent]);

  // Boot progress simulation
  useEffect(() => {
    if (bootStage !== 1) return;

    const interval = setInterval(() => {
      setBootProgress(prev => {
        if (prev >= 100) return 100;
        return prev + 5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [bootStage]);

  useEffect(() => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const interval = setInterval(() => {
      // Clear
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, 1024, 512);

      if (bootStage === 0) {
        // Stage 0: Standby
        ctx.fillStyle = "#0a0a10"; ctx.fillRect(0, 0, 1024, 512);
        ctx.strokeStyle = "rgba(0, 240, 255, 0.05)"; ctx.lineWidth = 1;
        for (let x = 0; x < 1024; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke(); }
        for (let y = 0; y < 512; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke(); }

        const pulse = Math.sin(Date.now() * 0.003) * 0.5 + 0.5;
        const cx = 512, cy = 200, r = 60;
        ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 3, Math.PI + Math.PI / 3);
        ctx.strokeStyle = `rgba(0, 240, 255, ${0.5 + pulse * 0.5})`; ctx.lineWidth = 6; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy - r + 10); ctx.lineTo(cx, cy + 10); ctx.stroke();

        ctx.strokeStyle = `rgba(0, 240, 255, ${1 - pulse})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, r + pulse * 40, 0, Math.PI * 2); ctx.stroke();

        ctx.fillStyle = "#fff"; ctx.font = "bold 28px monospace"; ctx.textAlign = "center";
        ctx.fillText("SYSTEM STANDBY", cx, cy + 110);
        ctx.fillStyle = `rgba(0, 240, 255, ${0.7 + pulse * 0.3})`; ctx.font = "bold 18px monospace";
        ctx.fillText("▶ CLICK ANYWHERE OR PRESS POWER TO BOOT ◀", cx, cy + 145);
        ctx.fillStyle = "#666"; ctx.font = "14px monospace";
        ctx.fillText("Experience the full interactive portfolio", cx, cy + 180);
        ctx.textAlign = "left";
      }
      else if (bootStage === 1) {
        // Stage 1: Boot Sequence
        ctx.fillStyle = "#00ff00"; ctx.font = "16px monospace";
        ctx.fillText("RK OS v1.0", 50, 50);
        ctx.fillText("──────────────────────", 50, 70);
        ctx.fillText("Initializing systems...", 50, 100);
        ctx.fillText("Loading portfolio...", 50, 130);
        ctx.fillRect(250, 115, bootProgress * 2, 15);
        ctx.fillText(`${Math.min(bootProgress, 100)}%`, 460, 130);

        if (bootProgress > 30) { ctx.fillText("Mounting projects...", 50, 160); ctx.fillRect(250, 145, Math.max(0, bootProgress - 30) * 2.8, 15); }
        if (bootProgress > 60) { ctx.fillText("Starting AI agents...", 50, 190); ctx.fillRect(250, 175, Math.max(0, bootProgress - 60) * 5, 15); }
        if (bootProgress >= 100) { ctx.fillText("Welcome, Raghunandan.", 50, 240); }
      }
      else if (bootStage === 2) {
        // Stage 2: Desktop Loaded

        if (screenContent === "welcome") {
          ctx.fillStyle = "#0a0a10"; ctx.fillRect(0, 0, 1024, 512);

          // Draw profile image (Circular with Object-Fit: Cover)
          if (profileImg && profileImg.complete) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(200, 220, 100, 0, Math.PI * 2);
            ctx.clip();

            // Handle aspect ratio to prevent squishing
            const iw = profileImg.width;
            const ih = profileImg.height;
            if (iw < ih) {
              // Portrait: use full width, crop height
              const size = iw;
              const sy = 0; // Crop from the top to ensure face is visible!
              ctx.drawImage(profileImg, 0, sy, size, size, 100, 120, 200, 200);
            } else {
              // Landscape or Square: use full height, crop width
              const size = ih;
              const sx = (iw - ih) / 2; // Center horizontally
              ctx.drawImage(profileImg, sx, 0, size, size, 100, 120, 200, 200);
            }

            ctx.restore();

            ctx.strokeStyle = "#00f0ff";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(200, 220, 100, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            // Placeholder if image not loaded yet
            ctx.fillStyle = "#1a1a24";
            ctx.beginPath();
            ctx.arc(200, 220, 100, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fff"; ctx.font = "bold 24px monospace"; ctx.textAlign = "center";
            ctx.fillText("RK", 200, 230);
            ctx.textAlign = "left";
          }

          ctx.fillStyle = "#fff"; ctx.font = "bold 28px monospace"; ctx.textAlign = "left";
          ctx.fillText("HELLO! WELCOME TO MY SPACE", 350, 170);
          ctx.fillStyle = "#00f0ff"; ctx.font = "bold 36px monospace";
          ctx.fillText("I'M RAGHUNANDAN", 350, 220);

          ctx.fillStyle = "#8b949e"; ctx.font = "16px monospace";
          ctx.fillText("Full Stack + AI Engineer", 350, 265);
          ctx.font = "14px monospace";
          ctx.fillText("Building web apps & teaching agents to think.", 350, 290);

          ctx.fillStyle = "#555"; ctx.font = "12px monospace";
          ctx.textAlign = "center";
          ctx.fillText("Select an application from the dock below to begin", 512, 410);
          ctx.textAlign = "left";
        }
        else if (screenContent === "ide") {
          ctx.fillStyle = "#1e1e1e"; ctx.fillRect(0, 0, 1024, 512);
          ctx.fillStyle = "#323233"; ctx.fillRect(0, 0, 1024, 35);
          ctx.fillStyle = "#ff5f56"; ctx.beginPath(); ctx.arc(20, 17, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ffbd2e"; ctx.beginPath(); ctx.arc(35, 17, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#27c93f"; ctx.beginPath(); ctx.arc(50, 17, 6, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = "#1e1e1e"; ctx.fillRect(80, 5, 150, 30);
          ctx.fillStyle = "#fff"; ctx.font = "14px monospace"; ctx.fillText("raghunandan.tsx", 95, 25);

          ctx.fillStyle = "#252526"; ctx.fillRect(0, 35, 200, 407);
          ctx.fillStyle = "#888"; ctx.font = "bold 11px monospace"; ctx.fillText("EXPLORER", 15, 60);
          ctx.fillStyle = "#fff"; ctx.font = "13px monospace"; ctx.fillText("📁 portfolio", 15, 85);
          ctx.fillText("  📄 about.md", 15, 110);
          ctx.fillText("  📄 contact.ts", 15, 135);

          ctx.fillStyle = "#858585"; ctx.font = "12px monospace";
          for (let i = 1; i <= 15; i++) ctx.fillText(i.toString(), 215, 35 + i * 20);

          const currentCode = fullCode.slice(0, codeIndex);
          const lines = currentCode.split("\n");
          lines.forEach((line, idx) => {
            ctx.fillStyle = line.includes("const") ? "#c586c0" : line.includes('"') ? "#ce9178" : "#9cdcfe";
            ctx.fillText(line, 240, 35 + (idx + 1) * 20);
          });

          ctx.fillStyle = "#1e1e1e"; ctx.fillRect(800, 35, 224, 407);
          ctx.fillStyle = "#333"; ctx.fillRect(800, 35, 1, 407);
          ctx.fillStyle = "#fff"; ctx.font = "bold 12px monospace"; ctx.fillText("TERMINAL", 815, 60);
          ctx.font = "11px monospace";
          terminalOutput.slice(0, 8).forEach((line, idx) => {
            ctx.fillStyle = line.startsWith("$") ? "#00f0ff" : "#aaa";
            ctx.fillText(line, 815, 85 + idx * 18);
          });
        }
        else if (screenContent === "about") {
          ctx.fillStyle = "#0d1117"; ctx.fillRect(0, 0, 1024, 512);
          ctx.strokeStyle = "#30363d"; ctx.lineWidth = 2; ctx.strokeRect(20, 20, 984, 420);

          ctx.fillStyle = "#1a1a24"; ctx.beginPath(); ctx.arc(80, 80, 40, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(80, 80, 40, Date.now() * 0.002, Date.now() * 0.002 + Math.PI * 1.5); ctx.stroke();
          ctx.fillStyle = "#fff"; ctx.font = "bold 24px monospace"; ctx.textAlign = "center"; ctx.fillText("RK", 80, 88); ctx.textAlign = "left";

          ctx.fillStyle = "#fff"; ctx.font = "bold 22px sans-serif"; ctx.fillText("Raghunandan Kumar", 140, 70);
          ctx.fillStyle = "#8b949e"; ctx.font = "16px sans-serif"; ctx.fillText("Raghunandan2813", 140, 90);
          ctx.fillStyle = "#fff"; ctx.font = "14px sans-serif"; ctx.fillText("Full Stack Dev + AI Engineer | Building apps & teaching agents to think 🤖", 140, 115);

          const drawPill = (text, x, y, isLive) => {
            ctx.fillStyle = "#21262d"; ctx.fillRect(x, y, 100, 25);
            ctx.strokeStyle = "#30363d"; ctx.strokeRect(x, y, 100, 25);
            ctx.fillStyle = "#fff"; ctx.font = "11px sans-serif";
            if (isLive) {
              ctx.fillStyle = "#238636"; ctx.beginPath(); ctx.arc(x + 12, y + 12, 4, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#fff"; ctx.fillText(text, x + 22, y + 16);
            } else {
              ctx.fillText(text, x + 10, y + 16);
            }
          };
          drawPill("📍 India", 140, 130, false);
          drawPill("Available", 250, 130, true);
          drawPill("🔗 LinkedIn", 360, 130, false);

          ctx.strokeStyle = "#30363d"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(20, 175); ctx.lineTo(1004, 175); ctx.stroke();

          const drawStat = (label, value, x) => {
            ctx.fillStyle = "#fff"; ctx.font = "bold 20px sans-serif"; ctx.fillText(value, x, 210);
            ctx.fillStyle = "#8b949e"; ctx.font = "12px sans-serif"; ctx.fillText(label, x, 230);
          };
          drawStat("Repositories", githubData.public_repos.toString(), 50);
          drawStat("Stars", githubData.followers.toString(), 200);
          drawStat("Commits", "250+", 350);
          drawStat("PRs", "32", 500);

          ctx.fillStyle = "#8b949e"; ctx.font = "bold 12px sans-serif"; ctx.fillText("TOP LANGUAGES", 650, 200);

          const drawLang = (name, pct, color, y) => {
            ctx.fillStyle = "#fff"; ctx.font = "11px sans-serif"; ctx.fillText(name, 650, y);
            ctx.fillStyle = "#161b22"; ctx.fillRect(730, y - 10, 150, 10);
            ctx.fillStyle = color; ctx.fillRect(730, y - 10, 150 * (pct / 100), 10);
            ctx.fillStyle = "#8b949e"; ctx.fillText(`${pct}%`, 890, y);
          };
          drawLang("TypeScript", 72, "#3178c6", 220);
          drawLang("Python", 45, "#3572A5", 240);
          drawLang("JavaScript", 30, "#f1e05a", 260);

          ctx.fillStyle = "#8b949e"; ctx.font = "bold 12px sans-serif"; ctx.fillText("CONTRIBUTIONS", 50, 270);
          const startX = 50, startY = 285;
          for (let w = 0; w < 40; w++) {
            for (let d = 0; d < 7; d++) {
              const rand = Math.random();
              ctx.fillStyle = rand > 0.8 ? "#39d353" : rand > 0.5 ? "#26a641" : rand > 0.2 ? "#0e4429" : "#161b22";
              ctx.fillRect(startX + w * 10, startY + d * 10, 8, 8);
            }
          }
          ctx.fillStyle = "#8b949e"; ctx.font = "11px sans-serif"; ctx.fillText("250+ contributions in the last year", 50, 370);

          ctx.fillStyle = "#8b949e"; ctx.font = "bold 12px sans-serif"; ctx.fillText("PINNED", 500, 270);

          const drawPinned = (title, desc, x) => {
            ctx.fillStyle = "#0d1117"; ctx.fillRect(x, 285, 230, 80);
            ctx.strokeStyle = "#30363d"; ctx.strokeRect(x, 285, 230, 80);
            ctx.fillStyle = "#58a6ff"; ctx.font = "bold 13px sans-serif"; ctx.fillText("📁 " + title, x + 10, 305);
            ctx.fillStyle = "#8b949e"; ctx.font = "11px sans-serif";
            ctx.fillText(desc.slice(0, 35), x + 10, 325);
            ctx.fillText(desc.slice(35), x + 10, 340);
            ctx.fillStyle = "#3178c6"; ctx.beginPath(); ctx.arc(x + 15, 355, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#8b949e"; ctx.fillText("TypeScript", x + 25, 360);
          };
          drawPinned("ai-interview-coach", "Agentic AI that simulates technical interviews", 500);
          drawPinned("expense-tracker-mcp", "MCP server for AI-assisted tracking", 750);
        }
        else if (screenContent === "stack") {
          ctx.fillStyle = "#0a0a14"; ctx.fillRect(0, 0, 1024, 512);

          const time = Date.now() * 0.003;

          const drawBentoBox = (x, y, w, h, title, desc, techs, color) => {
            const pulse = Math.sin(time + x) * 0.2 + 0.8;

            // Box Background
            ctx.fillStyle = "rgba(20, 20, 35, 0.8)";
            ctx.fillRect(x, y, w, h);

            // Glowing Border
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.globalAlpha = pulse;
            ctx.strokeRect(x, y, w, h);
            ctx.globalAlpha = 1.0;

            // Subtle Grid inside box
            ctx.strokeStyle = "rgba(255,255,255,0.03)";
            ctx.lineWidth = 1;
            for (let i = x; i < x + w; i += 20) { ctx.beginPath(); ctx.moveTo(i, y); ctx.lineTo(i, y + h); ctx.stroke(); }
            for (let i = y; i < y + h; i += 20) { ctx.beginPath(); ctx.moveTo(x, i); ctx.lineTo(x + w, i); ctx.stroke(); }

            // Content
            ctx.fillStyle = color;
            ctx.font = "bold 14px monospace";
            ctx.fillText(title, x + 15, y + 25);

            ctx.fillStyle = "#8b949e";
            ctx.font = "11px monospace";
            ctx.fillText(desc, x + 15, y + 45);

            // Tech Tags
            let currentX = x + 15;
            let currentY = y + 70;
            techs.forEach(tech => {
              const tagW = tech.length * 7 + 10;
              if (currentX + tagW > x + w - 15) {
                currentX = x + 15;
                currentY += 25;
              }
              ctx.fillStyle = "rgba(255,255,255,0.05)";
              ctx.fillRect(currentX, currentY, tagW, 18);
              ctx.strokeStyle = "rgba(255,255,255,0.1)";
              ctx.strokeRect(currentX, currentY, tagW, 18);
              ctx.fillStyle = "#fff";
              ctx.font = "10px monospace";
              ctx.fillText(tech, currentX + 5, currentY + 12);
              currentX += tagW + 5;
            });
          };

          // Bento Grid Layout
          // Bento Grid Layout
          drawBentoBox(50, 30, 440, 170, "01. FRONTEND", "UI & Interactive Systems", ["React", "Next.js", "TS", "Three.js", "GSAP", "Tailwind"], "#7c3aed");
          drawBentoBox(510, 30, 460, 170, "02. BACKEND", "Scalable APIs & DBs", ["Node.js", "Python", "FastAPI", "PostgreSQL", "Prisma"], "#ff007f");
          drawBentoBox(50, 220, 280, 200, "03. AI AGENTS", "RAG & LLMs", ["LangChain", "Gemini", "Llama", "ChromaDB"], "#10b981");
          drawBentoBox(350, 220, 280, 200, "04. DEVOPS", "Cloud & CI/CD", ["Docker", "AWS", "Git", "Linux", "Vercel"], "#00f0ff");
          drawBentoBox(650, 220, 320, 200, "05. WORKFLOW", "Methodologies", ["Agile", "TDD", "REST", "System Design"], "#ffbd2e");
        }
        else if (screenContent === "contact") {
          ctx.fillStyle = "#000"; ctx.fillRect(0, 0, 1024, 512);
          ctx.fillStyle = "#00ff00"; ctx.font = "16px monospace"; ctx.fillText("$ send_message --to=raghunandan", 50, 60);
          ctx.fillStyle = "#aaa";
          ctx.fillText("Your name    : John Doe", 50, 100); ctx.fillText("Your email   : john@example.com", 50, 130); ctx.fillText("Message      : Hello!", 50, 160);
          ctx.fillStyle = "#00ff00"; ctx.fillText("[ Send → ]", 50, 210);
        }

        // ── Dock Bar ──
        ctx.fillStyle = "rgba(20, 20, 30, 0.9)"; ctx.fillRect(312, 442, 400, 60);
        ctx.strokeStyle = "rgba(0, 240, 255, 0.2)"; ctx.lineWidth = 1; ctx.strokeRect(312, 442, 400, 60);

        const pDock = Math.sin(Date.now() * 0.005) * 0.5 + 0.5;
        ctx.fillStyle = `rgba(0, 240, 255, ${0.5 + pDock * 0.5})`; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
        ctx.fillText("⚡ CLICK ICONS TO NAVIGATE SYSTEM ⚡", 512, 432); ctx.textAlign = "left";

        const drawIcon = (label, emoji, x, isHovered) => {
          const y = isHovered ? 435 : 447;
          ctx.fillStyle = isHovered ? "#00f0ff" : "#1a1a24"; ctx.fillRect(x, y, 50, 50);
          ctx.strokeStyle = isHovered ? "#fff" : "rgba(255,255,255,0.1)"; ctx.strokeRect(x, y, 50, 50);
          ctx.fillStyle = isHovered ? "#000" : "#fff"; ctx.font = "24px sans-serif"; ctx.fillText(emoji, x + 12, y + 33);
          ctx.font = "10px monospace"; ctx.fillStyle = isHovered ? "#00f0ff" : "#aaa"; ctx.textAlign = "center";
          ctx.fillText(label, x + 25, y + 62); ctx.textAlign = "left";
        };

        drawIcon("Work", "🗂", 342, hoveredIcon === "work");
        drawIcon("About", "👤", 422, hoveredIcon === "about");
        drawIcon("Stack", "🛠", 502, hoveredIcon === "stack");
        drawIcon("Contact", "📬", 582, hoveredIcon === "contact");

        if (screenContent === "about") {
          ctx.fillStyle = "#8b949e"; ctx.font = "10px monospace"; ctx.textAlign = "center";
          ctx.fillText("All data fetched live from GitHub API · updates automatically", 512, 415);
          ctx.textAlign = "left";
        }
      }

      texture.needsUpdate = true;
    }, 50);

    return () => clearInterval(interval);
  }, [canvas, texture, bootStage, bootProgress, screenContent, hoveredIcon, codeIndex, githubData]);

  return texture;
}

/* ── Workstation Component ── */
export default function Workstation({ bootStage, setBootStage }) {
  const { camera } = useThree();
  const controlsRef = useRef();
  const [hovered, setHovered] = useState(null);
  const [hoveredIcon, setHoveredIcon] = useState(null);
  const lightRef = useRef();
  const screenRef = useRef();

  const [screenContent, setScreenContent] = useState("welcome");

  const codeTexture = useCodeTexture(bootStage, screenContent, hoveredIcon);

  // Auto-boot transition
  useEffect(() => {
    if (bootStage === 1) {
      const timer = setTimeout(() => {
        setBootStage(2);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [bootStage]);

  // Mouse tilt effect for the screen
  useFrame((state) => {
    if (screenRef.current) {
      const targetX = state.pointer.x * 0.05;
      const targetY = state.pointer.y * 0.05;
      screenRef.current.rotation.y = THREE.MathUtils.lerp(screenRef.current.rotation.y, targetX, 0.1);
      screenRef.current.rotation.x = THREE.MathUtils.lerp(screenRef.current.rotation.x, -targetY, 0.1);
    }
  });

  const handleScreenClick = useCallback((e) => {
    e.stopPropagation();

    if (bootStage === 0) {
      setBootStage(1);
      return;
    }

    if (bootStage === 2) {
      const uv = e.uv;
      if (!uv) return;

      if (uv.y < 0.15 && uv.x > 0.3 && uv.x < 0.7) {
        if (uv.x < 0.4) { setScreenContent("ide"); window.location.hash = "#projects"; }
        else if (uv.x < 0.5) { setScreenContent("about"); }
        else if (uv.x < 0.6) { setScreenContent("stack"); }
        else if (uv.x < 0.7) { setScreenContent("contact"); }
      }
    }
  }, [bootStage]);

  const handleScreenMove = useCallback((e) => {
    if (bootStage !== 2) return;
    const uv = e.uv;
    if (!uv) return;

    if (uv.y < 0.15 && uv.x > 0.3 && uv.x < 0.7) {
      if (uv.x < 0.4) setHoveredIcon("work");
      else if (uv.x < 0.5) setHoveredIcon("about");
      else if (uv.x < 0.6) setHoveredIcon("stack");
      else if (uv.x < 0.7) setHoveredIcon("contact");
    } else {
      setHoveredIcon(null);
    }
  }, [bootStage]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && bootStage === 0) {
        setBootStage(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [bootStage]);

  useFrame((state) => {
    if (lightRef.current) {
      if (bootStage === 0) {
        lightRef.current.intensity = 0.5; // Brighter default to see desk
      } else if (bootStage === 1) {
        lightRef.current.intensity = Math.random() > 0.5 ? 3 : 1;
      } else {
        lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, 1.5, 0.1);
      }
    }
  });

  const keyboardKeys = useMemo(() => {
    const keys = [];
    const rows = 5;
    const cols = 15;
    const spacing = 0.06;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (r === 0 && c === 0) continue;
        if (r === 4 && (c < 3 || c > 11)) continue;

        let width = 0.05;
        let xOffset = (c - cols / 2) * spacing;

        if (r === 4 && c === 7) {
          width = 0.3;
          xOffset = 0;
        }

        const isWASD = (r === 2 && c === 2) || (r === 2 && c === 3) || (r === 2 && c === 4) || (r === 1 && c === 3);
        const isPower = r === 0 && c === 14;

        keys.push(
          <mesh
            key={`${r}-${c}`}
            position={[xOffset, 0.02, (r - rows / 2) * spacing]}
            onClick={(e) => {
              if (isPower && bootStage === 0) {
                e.stopPropagation();
                setBootStage(1);
              }
            }}
          >
            <boxGeometry args={[width, 0.02, 0.05]} />
            <meshStandardMaterial
              color="#1a1a1a" // All keys are now black
              roughness={0.5}
              emissive={bootStage !== 0 ? "#b1b7b7ff" : "#000000"} // Uniform cyan glow when on
              emissiveIntensity={bootStage !== 0 ? 0.8 : 0}
            />
          </mesh>
        );
      }
    }
    return keys;
  }, [bootStage, setBootStage]);

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        enableDamping={true}
        dampingFactor={0.05}
        maxPolarAngle={Math.PI / 2 - 0.1}
        minDistance={1}
        maxDistance={5}
        autoRotate={bootStage === 2 && screenContent === "ide"}
        autoRotateSpeed={0.2}
      />

      <group>
        {/* ── Lighting ── */}
        {/* Soft Ambient Light for base visibility */}
        <ambientLight intensity={0.3} color="#7c3aed" />

        {/* Soft overhead light to illuminate the desk surface */}
        <pointLight position={[0, 1.5, 0.5]} intensity={1.5} color="#ffffff" distance={4} />

        {/* Screen glow / desk lamp effect */}
        <pointLight ref={lightRef} position={[0, 0.5, 0.2]} color="#00f0ff" distance={3} castShadow />

        {/* LED Backglow behind monitor */}
        <pointLight position={[0, 0.2, -1]} intensity={2} color="#7c3aed" distance={2} />

        {/* ── Desk ── */}
        <group position={[0, -0.6, 0]}>
          <RoundedBox args={[5, 0.1, 2.5]} radius={0.02} smoothness={4} receiveShadow>
            <meshStandardMaterial color="#111" roughness={0.6} metalness={0.1} />
          </RoundedBox>
        </group>

        {/* ── Monitor Stand ── */}
        <mesh position={[0, -0.5, -0.8]}>
          <boxGeometry args={[0.6, 0.02, 0.4]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.2, -0.9]}>
          <boxGeometry args={[0.1, 0.6, 0.1]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* ── Tech Gadgets on Desk ── */}
        {/* Smartphone */}
        <mesh position={[-1, -0.54, 0.5]} rotation={[0, Math.PI / 6, 0]}>
          <boxGeometry args={[0.1, 0.01, 0.2]} />
          <meshStandardMaterial color="#222" roughness={0.2} metalness={0.8} />
        </mesh>
        {/* Smartphone Screen */}
        <mesh position={[-1, -0.534, 0.5]} rotation={[-Math.PI / 2, 0, Math.PI / 6]}>
          <planeGeometry args={[0.09, 0.19]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>

        {/* Cyberpunk Device / AI Core */}


        {/* VR Headset */}
        <mesh position={[0.8, -0.47, 0.8]} rotation={[0, -Math.PI / 3, 0]}>
          <boxGeometry args={[0.25, 0.15, 0.15]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.5} />
        </mesh>
        {/* VR Visor */}
        <mesh position={[0.87, -0.47, 0.84]} rotation={[0, -Math.PI / 3, 0]}>
          <boxGeometry args={[0.01, 0.1, 0.12]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>

        {/* CPU Cabinet */}
        <mesh position={[1.6, -0.3, -0.2]}>
          <boxGeometry args={[0.2, 0.5, 0.4]} />
          <meshStandardMaterial color="#050505" roughness={0.1} metalness={0.9} />
        </mesh>
        {/* Glass Panel */}
        <mesh position={[1.49, -0.3, -0.2]}>
          <boxGeometry args={[0.01, 0.46, 0.36]} />
          <meshStandardMaterial color="#00f0ff" opacity={0.3} transparent={true} roughness={0} />
        </mesh>
        {/* RGB Fans */}
        <mesh position={[1.6, -0.15, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.01, 16]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <mesh position={[1.6, -0.4, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.01, 16]} />
          <meshBasicMaterial color="#7c3aed" />
        </mesh>

        {/* Cool Coffee Cup */}
        <mesh position={[-0.8, -0.5, 0.2]}>
          <cylinderGeometry args={[0.04, 0.03, 0.1, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.1} />
        </mesh>
        {/* Cup Liquid */}
        <mesh position={[-0.8, -0.455, 0.2]}>
          <cylinderGeometry args={[0.035, 0.035, 0.005, 16]} />
          <meshStandardMaterial color="#3c2415" roughness={0.5} />
        </mesh>
        {/* Cup Handle */}
        <mesh position={[-0.85, -0.5, 0.2]} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[0.02, 0.005, 16, 100]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        {/* Glowing Logo on Cup */}
        <mesh position={[-0.76, -0.5, 0.2]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.03, 0.03]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>

        {/* ── Flat Monitor Screen ── */}
        <group ref={screenRef} position={[0, 0.2, -0.7]}
          onPointerOver={() => setHovered(bootStage === 0 ? "Click to Power Up" : "The System")}
          onPointerOut={() => { setHovered(null); setHoveredIcon(null); }}>

          {/* Monitor Frame */}
          <RoundedBox args={[2.2, 1.2, 0.05]} radius={0.01} smoothness={2}>
            <meshStandardMaterial color="#0a0a0a" roughness={0.5} />
          </RoundedBox>

          {/* Screen Surface (Canvas Texture) */}
          <mesh position={[0, 0, 0.026]}
            onClick={handleScreenClick}
            onPointerMove={handleScreenMove}>
            <planeGeometry args={[2.1, 1.1]} />
            <meshBasicMaterial map={codeTexture} />
          </mesh>



          {/* Screen Glow */}
          <pointLight position={[0, 0, 0.2]} intensity={bootStage === 2 ? 2 : 0} distance={2} color="#00f0ff" />

          {/* Sticky Note */}
          <mesh position={[-1, -0.5, 0.04]} rotation={[0, 0, 0.05]}>
            <planeGeometry args={[0.12, 0.12]} />
            <meshStandardMaterial color="#ffe600" roughness={0.9} />
            <Html distanceFactor={1.5} position={[0, 0, 0.01]} center>
              <div className="font-mono text-[8px] font-bold text-black select-none">ship it</div>
            </Html>
          </mesh>
        </group>

        {/* ── Keyboard ── */}
        <group position={[0, -0.53, 0.3]}>
          <RoundedBox args={[1.1, 0.03, 0.4]} radius={0.005} smoothness={2}>
            <meshStandardMaterial color="#151515" roughness={0.8} />
          </RoundedBox>
          {keyboardKeys}

          {/* Instruction Label above spacebar in Stage 0 */}
          {bootStage === 0 && (
            <Html position={[0, 0.1, 0.1]} center>
              <div className="bg-black/80 text-[#00f0ff] px-2 py-1 rounded text-[10px] font-mono animate-pulse border border-[#00f0ff]/20 whitespace-nowrap">
                press space or click screen
              </div>
            </Html>
          )}
        </group>

        {/* ── Mouse ── */}
        <group position={[0.7, -0.54, 0.3]}>
          {/* Mouse Body (Smooth Ellipsoid) */}
          <mesh scale={[0.04, 0.025, 0.07]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial
              color="#0a0a0a" // Pure black mouse
              roughness={0.4}
              metalness={0.2}
              emissive={bootStage !== 0 ? "#b1b7b7ff" : "#000000"} // Match keyboard glow
              emissiveIntensity={bootStage !== 0 ? 0.4 : 0}
            />
          </mesh>
          {/* Mouse Wheel */}
          <mesh position={[0, 0.02, -0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.005, 0.005, 0.015, 16]} />
            <meshBasicMaterial color={bootStage !== 0 ? "#b1b7b7ff" : "#333333"} />
          </mesh>
        </group>

        {/* ── Coffee Mug ── */}
        <group position={[-0.8, -0.4, -0.2]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.25, 32]} />
            <meshStandardMaterial color="#ff007f" roughness={0.2} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.11, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.01, 16]} />
            <meshStandardMaterial color="#3d2314" roughness={0.1} />
          </mesh>
          <mesh position={[-0.08, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.06, 0.015, 16, 32]} />
            <meshStandardMaterial color="#ff007f" roughness={0.2} />
          </mesh>
          <group position={[0, 0.2, 0]}>
            <Sparkles count={5} scale={0.15} size={2} speed={0.5} color="#fff" />
          </group>
        </group>

        {/* ── Succulent Plant ── */}
        <group position={[1, -0.4, -0.4]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.07, 0.15, 16]} />
            <meshStandardMaterial color="#e5e5e5" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.07, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.01, 16]} />
            <meshStandardMaterial color="#4a3728" roughness={0.9} />
          </mesh>
          <group position={[0, 0.1, 0]}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <mesh key={i} position={[0, 0, 0]} rotation={[0.5, (i * Math.PI) / 3, 0]}>
                <coneGeometry args={[0.03, 0.1, 4]} />
                <meshStandardMaterial color="#10b981" roughness={0.6} />
              </mesh>
            ))}
            <mesh position={[0, 0.05, 0]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshStandardMaterial color="#059669" />
            </mesh>
          </group>
        </group>

        {/* ── Hover Labels ── */}
        {hovered && (
          <Html position={[0, 0.8, 0]} center>
            <div className="bg-black/90 text-white px-3 py-1 rounded-md border border-white/10 text-xs font-mono whitespace-nowrap backdrop-blur-sm shadow-[0_0_20px_rgba(0,0,0,0.5)]">
              {hovered}
            </div>
          </Html>
        )}
      </group>
    </>
  );
}
