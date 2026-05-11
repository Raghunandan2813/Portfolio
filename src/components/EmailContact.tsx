// @ts-nocheck
"use client";

import { useState, useRef, useEffect } from "react";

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
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6,182,212,0.1), transparent 40%)`,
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

export default function EmailContact() {
  const [fromEmail, setFromEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Email validation
  useEffect(() => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValidEmail(regex.test(fromEmail));
  }, [fromEmail]);

  const handleSend = async () => {
    if (!isValidEmail || !subject || !message) return;
    
    setIsSending(true);
    
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey || serviceId === "YOUR_SERVICE_ID") {
      alert("Please configure your EmailJS keys in .env.local");
      setIsSending(false);
      return;
    }

    const data = {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        from_email: fromEmail,
        to_name: "Raghunandan",
        subject: subject,
        message: message,
      }
    };

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        setShowSuccess(true);
        setFromEmail("");
        setSubject("");
        setMessage("");
        setTimeout(() => setShowSuccess(false), 5000);
      } else {
        const errorText = await response.text();
        console.error("EmailJS Error:", errorText);
        alert("Failed to send email. Please check your EmailJS keys in the code.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      alert("An error occurred while sending the email.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto mt-16 font-sans">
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
        .float-4 { animation: float-medium 4.5s ease-in-out infinite; animation-delay: 0.5s; }
      `}</style>

      {/* Section Header */}
      <div className="mb-12 text-left">
        <span className="text-xs font-mono text-cyan-400 tracking-widest">CONTACT.EXE</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Got an idea? Let's talk.</h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md">Reach out to me for collaborations, hiring opportunities, or just to say hi.</p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Email Form (Large) */}
        <div className="md:col-span-2 md:row-span-2 float-1">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-500 group h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-mono text-cyan-400">01. NEW MESSAGE</span>
                <div className="flex gap-1.5 items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
              </div>
              
              <div className="space-y-4 text-sm text-gray-300">
                <div className="border-b border-zinc-800 pb-2 flex items-center">
                  <span className="text-gray-600 w-16">From</span>
                  <input 
                    type="email"
                    value={fromEmail}
                    onChange={(e) => setFromEmail(e.target.value)}
                    placeholder="you@youremail.com"
                    className="bg-transparent flex-1 outline-none text-white placeholder-gray-700"
                  />
                  {fromEmail && (
                    <span className={isValidEmail ? "text-green-500" : "text-red-500"}>
                      {isValidEmail ? "✓" : "●"}
                    </span>
                  )}
                </div>
                
                <div className="border-b border-zinc-800 pb-2 flex items-center">
                  <span className="text-gray-600 w-16">Subject</span>
                  <input 
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What's this about?"
                    className="bg-transparent flex-1 outline-none text-white placeholder-gray-700"
                  />
                </div>
                
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hey Raghunandan,&#10;&#10;I came across your portfolio and..."
                  className="w-full bg-transparent p-2 outline-none text-white placeholder-gray-700 resize-none h-48 border border-zinc-800 rounded-xl focus:border-cyan-500/50 transition-colors"
                />
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <span className="text-xs text-gray-600">Powered by EmailJS</span>
              <button 
                onClick={handleSend}
                disabled={isSending || !isValidEmail || !subject || !message}
                className={`rounded-full py-2 px-6 text-sm font-bold transition-all ${
                  isValidEmail && subject && message
                    ? "bg-cyan-600 text-white hover:bg-cyan-700 shadow-lg shadow-cyan-600/20"
                    : "bg-zinc-800 text-gray-600 cursor-not-allowed"
                }`}
              >
                {isSending ? "Sending..." : "Send Message →"}
              </button>
            </div>
          </BentoCard>
        </div>

        {/* Card 2: Profile (Small) */}
        <div className="md:col-span-1 md:row-span-1 float-2">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500 group h-full flex flex-col justify-between">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full mx-auto flex items-center justify-center text-white font-bold text-xl mb-3 border-2 border-purple-400">
                RK
              </div>
              <div className="text-white font-bold">Raghunandan Kumar</div>
              <div className="text-gray-500 text-xs mt-1">Full Stack + AI Engineer</div>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-emerald-400">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                Online · India 🇮🇳
              </div>
            </div>
            
            <div className="border-t border-zinc-800 pt-4 mt-4 text-xs text-gray-500 text-center">
              ⚡ Responds within 24 hours
            </div>
          </BentoCard>
        </div>

        {/* Card 3: Links (Small) */}
        <div className="md:col-span-1 md:row-span-1 float-3">
          <BentoCard className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 hover:border-blue-500/50 transition-all duration-500 group h-full flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-blue-400">02. SOCIALS</span>
              <h3 className="text-xl font-bold text-white mt-2 mb-4">Connect</h3>
            </div>
            
            <div className="space-y-3">
              <a href="https://linkedin.com/in/raghunandan-kumar-730747253" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-zinc-800/50 p-3 rounded-lg border border-zinc-700 hover:border-blue-500 transition-colors">
                <span className="text-white text-xs font-bold">LinkedIn</span>
                <span className="text-blue-400 text-xs">→</span>
              </a>
              <a href="https://github.com/Raghunandan2813" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-zinc-800/50 p-3 rounded-lg border border-zinc-700 hover:border-white transition-colors">
                <span className="text-white text-xs font-bold">GitHub</span>
                <span className="text-gray-400 text-xs">→</span>
              </a>
            </div>
          </BentoCard>
        </div>

      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed bottom-6 left-6 bg-zinc-900 border border-green-500/50 p-4 rounded-lg shadow-2xl flex items-center justify-between gap-4 animate-slide-up z-50">
          <div className="text-white text-sm flex items-center gap-2">
            <span className="text-green-500">✓</span> Message sent to Raghunandan
          </div>
        </div>
      )}
    </div>
  );
}
