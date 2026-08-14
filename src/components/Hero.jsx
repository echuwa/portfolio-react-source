import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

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
    const fontSize = 13;
    let cols = Math.floor(canvas.width / fontSize);
    const drops = Array(cols).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(5,12,26,0.05)';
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

    const interval = setInterval(draw, 60);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col md:flex-row items-center pt-24 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
      />
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_60%_40%,rgba(79,158,255,0.08)_0%,transparent_70%),radial-gradient(ellipse_40%_40%_at_20%_80%,rgba(201,169,110,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 flex-1 px-6 md:pl-20 max-w-[600px] py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] text-sm font-semibold mb-6"
        >
          <span>🇹🇿</span> Available for Work
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-4"
        >
          Emmanuel G.<br />
          <span className="gradient-text">Chuwa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-xl text-[#c9a96e] font-semibold mb-3"
        >
          Full-Stack Developer · Network Engineer · Edge AI
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-[#6b7fa3] mb-8 max-w-[480px]"
        >
          BSc Software Engineering @ University of Dodoma, Tanzania.<br />
          Building practical, scalable technology for Africa and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap gap-4 mb-10"
        >
          <a href="#projects" className="px-7 py-3 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#f0d090] text-[#0a0f1e] font-bold hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(201,169,110,0.4)] transition-all">
            View My Work
          </a>
          <a href="#contact" className="px-7 py-3 rounded-full border-2 border-[#4f9eff] text-[#4f9eff] font-semibold hover:bg-[#4f9eff] hover:text-white transition-colors">
            Hire Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-wrap gap-2.5"
        >
          {['Django', 'React', 'Node.js', 'Python', 'Edge AI', 'PostgreSQL'].map((tech) => (
            <span key={tech} className="px-3.5 py-1.5 rounded-full bg-[#4f9eff]/10 border border-[rgba(79,158,255,0.15)] text-[13px] text-[#6b7fa3] font-mono">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 flex-1 h-[400px] md:h-[500px] w-full flex items-center justify-center mt-8 md:mt-0">
        <div className="relative w-48 h-48 md:w-60 md:h-60 rounded-full p-1 bg-[conic-gradient(from_0deg,#4f9eff,#c9a96e,#a78bfa,#4f9eff)] animate-[spin_8s_linear_infinite] shadow-[0_0_60px_rgba(79,158,255,0.3)]">
          <div className="w-full h-full rounded-full bg-[#0a1628] flex items-center justify-center text-4xl md:text-5xl font-extrabold text-[#c9a96e] animate-[spin_8s_linear_infinite_reverse]">
            EC
          </div>
        </div>

        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-[10%] md:left-[20%] px-4 py-2.5 rounded-xl bg-glass border border-[rgba(79,158,255,0.15)] text-sm font-semibold whitespace-nowrap"
        >
          <span>🔐</span> SSO System
        </motion.div>

        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-20 right-[10%] md:right-[20%] px-4 py-2.5 rounded-xl bg-glass border border-[rgba(79,158,255,0.15)] text-sm font-semibold whitespace-nowrap"
        >
          <span>🧠</span> ONNX AI
        </motion.div>

        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-1/2 -translate-y-1/2 right-[5%] md:right-[15%] px-4 py-2.5 rounded-xl bg-glass border border-[rgba(79,158,255,0.15)] text-sm font-semibold whitespace-nowrap"
        >
          <span>🏢</span> PMS Live
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
