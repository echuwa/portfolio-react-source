import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, ShieldCheck, Sparkles, Download, Server } from 'lucide-react';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const chars = '01アイウエオカキ{}[]<>/\\|=+-';
    const fontSize = 12;
    let cols = Math.floor(canvas.width / fontSize);
    const drops = Array(cols).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(5,12,26,0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#4f9eff';
      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Matrix Code Rain Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
      />

      {/* Atmospheric Glow Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(79,158,255,0.12)_0%,rgba(201,169,110,0.05)_40%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col text-center lg:text-left items-center lg:items-start">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] text-xs sm:text-sm font-semibold mb-6 shadow-[0_0_20px_rgba(16,185,129,0.15)] backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]"></span>
              </span>
              <span>Available for Hire & Software Contracts</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-4 text-[#e8edf5]"
            >
              Emmanuel G.<br />
              <span className="gradient-text drop-shadow-[0_0_35px_rgba(79,158,255,0.3)]">Chuwa</span>
            </motion.h1>

            {/* Subtitle / Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-start items-center gap-2.5 text-base sm:text-xl font-semibold mb-6 text-[#c9a96e]"
            >
              <span className="flex items-center gap-1.5"><Code2 size={20} className="text-[#4f9eff]" /> Full-Stack Developer</span>
              <span className="text-[#6b7fa3] hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5"><Cpu size={20} className="text-[#a78bfa]" /> Edge AI Engineer</span>
            </motion.div>

            {/* Bio Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-[#6b7fa3] text-sm sm:text-base leading-relaxed max-w-[540px] mb-8"
            >
              BSc Software Engineering student at the University of Dodoma (UDOM, 2026). Architecting production-grade Django & Spring Boot backend web apps, microservices SSO platforms, and high-performance offline Edge AI.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-10"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#c9a96e] via-[#f0d090] to-[#c9a96e] text-[#050c1a] font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(201,169,110,0.35)] hover:shadow-[0_0_45px_rgba(201,169,110,0.6)] hover:scale-[1.02] active:scale-95 transition-all duration-300"
              >
                <span>Explore Showcase Projects</span>
                <ArrowRight size={18} />
              </a>

              <a
                href="assets/Emmanuel_Chuwa_CV.pdf"
                download
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0d1f38]/80 border border-[rgba(79,158,255,0.25)] text-[#e8edf5] font-bold text-sm flex items-center justify-center gap-2 hover:border-[#4f9eff] hover:bg-[#4f9eff]/10 hover:scale-[1.02] active:scale-95 transition-all duration-300 backdrop-blur-md"
              >
                <Download size={18} className="text-[#4f9eff]" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Tech Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2 max-w-[540px]"
            >
              {['Django 5', 'Spring Boot', 'React 18', 'Python', 'Node.js', 'PostgreSQL', 'ONNX AI'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-[#0d1f38]/90 border border-[rgba(79,158,255,0.15)] text-[#6b7fa3] text-xs font-mono hover:text-[#4f9eff] hover:border-[#4f9eff]/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

          </div>

          {/* User Photo Avatar Frame ("Wonders" Circle) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[380px] md:h-[380px] flex items-center justify-center"
            >
              {/* Outer Animated Gradient Orbit */}
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#4f9eff,#c9a96e,#a78bfa,#10b981,#4f9eff)] animate-[spin_10s_linear_infinite] p-[3px] shadow-[0_0_50px_rgba(79,158,255,0.35)]">
                <div className="w-full h-full rounded-full bg-[#050c1a]" />
              </div>

              {/* Pulsing Aura Rings */}
              <div className="absolute -inset-4 rounded-full border border-[#4f9eff]/20 animate-ping pointer-events-none opacity-40" />
              <div className="absolute -inset-8 rounded-full border border-[#c9a96e]/10 pointer-events-none" />

              {/* Image Container */}
              <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden border-4 border-[#0d1f38] shadow-2xl bg-[#0a1628]">
                <img
                  src="assets/emmanuel_chuwa.png"
                  alt="Emmanuel G. Chuwa"
                  className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-700"
                />
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050c1a]/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Orbit Badges around Avatar */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 left-2 sm:-left-4 px-3 py-1.5 rounded-xl bg-[#0d1f38]/90 border border-[#4f9eff]/40 text-xs font-bold text-[#e8edf5] shadow-xl backdrop-blur-md flex items-center gap-1.5"
              >
                <span className="p-1 rounded-md bg-[#4f9eff]/20 text-[#4f9eff]"><ShieldCheck size={14} /></span>
                <span>SSO & Security</span>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-3 right-2 sm:-right-4 px-3 py-1.5 rounded-xl bg-[#0d1f38]/90 border border-[#fb923c]/40 text-xs font-bold text-[#fb923c] shadow-xl backdrop-blur-md flex items-center gap-1.5"
              >
                <span className="p-1 rounded-md bg-[#fb923c]/20 text-[#fb923c]"><Server size={14} /></span>
                <span>Spring Boot</span>
              </motion.div>

              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-2 -right-2 sm:-right-6 px-3 py-1.5 rounded-xl bg-[#0d1f38]/90 border border-[#c9a96e]/40 text-xs font-bold text-[#e8edf5] shadow-xl backdrop-blur-md flex items-center gap-1.5"
              >
                <span className="p-1 rounded-md bg-[#c9a96e]/20 text-[#c9a96e]"><Sparkles size={14} /></span>
                <span>Django & React</span>
              </motion.div>

              <motion.div
                animate={{ x: [-6, 6, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute top-1/2 -left-6 sm:-left-10 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#0d1f38]/90 border border-[#10b981]/40 text-xs font-bold text-[#10b981] shadow-xl backdrop-blur-md flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
                <span>Live PMS</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
