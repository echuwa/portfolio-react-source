import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles } from 'lucide-react';

const DeveloperTerminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Welcome to Emmanuel Chuwa CLI v2.4 (Interactive Shell)' },
    { type: 'system', text: 'Type "help" or click quick chips below to explore system specs.' }
  ]);

  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    const newHistory = [...history, { type: 'user', text: `chuwa@dev-box:~$ ${cmd}` }];

    switch (cleanCmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `Available commands:
  - whoami       : Summary of Emmanuel G. Chuwa
  - projects     : View featured software deployments
  - skills       : Core tech stack proficiency
  - contact      : Phone, WhatsApp & Email info
  - clear        : Clear terminal screen`
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          text: `User: Emmanuel G. Chuwa
Role: Full-Stack Developer & Edge AI Engineer
Degree: BSc Software Engineering @ University of Dodoma (UDOM) - 2026
Location: Dodoma / Dar es Salaam, Tanzania 🇹🇿
Status: Open for Software Engineering Roles & System Contracts`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: `🚀 Featured Production Projects:
1. [LIVE] 2Jem Apartments PMS — jemapartments.co.tz (Django 5, Celery, Redis)
2. [FYP] UDOM SSO 2026 Ecosystem — 6 Microservices (Node.js, Express, React, JWT)
3. [AI] Edge AI Image Classifier — ~10ms CPU Inference (Python, PyTorch, ONNX)
4. [CIVIC] Muungano Wetu AI — WhatsApp AI Business Bot Analytics
5. [SCHOOL] John Merlin Secondary School PMS — Django REST + React`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `⚡ Tech Stack Proficiency:
Backend  : Django, Python, REST APIs, Celery, Redis, Node.js, Express
Frontend : React 18, Vite, Tailwind CSS, JavaScript, Framer Motion
Databases: PostgreSQL, MySQL, Redis Caching
DevOps/AI: Linux (Ubuntu), Docker, cPanel Deployment, ONNX Runtime, Git`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `📞 Direct Contacts:
Phone / WhatsApp : +255 788 020 014
Email            : emmanuelchuwa243@gmail.com
GitHub           : github.com/echuwa
LinkedIn         : linkedin.com/in/emmanuel-chuwa`
        });
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not found: "${cleanCmd}". Type "help" for valid commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      handleCommand(input);
    }
  };

  return (
    <section className="py-16 max-w-[1100px] mx-auto px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-[#081326] border border-[rgba(79,158,255,0.25)] shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden"
      >
        {/* Terminal Header */}
        <div className="bg-[#0c1a30] px-5 py-3.5 border-b border-[rgba(79,158,255,0.15)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ef4444] inline-block shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-[#f59e0b] inline-block shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-[#10b981] inline-block shadow-sm" />
            <span className="ml-2 text-xs font-mono text-[#6b7fa3] flex items-center gap-1.5 font-bold">
              <TerminalIcon size={14} className="text-[#4f9eff]" />
              chuwa@developer-workstation:~ (bash)
            </span>
          </div>

          <span className="text-[11px] font-mono text-[#c9a96e] bg-[#c9a96e]/10 px-2.5 py-0.5 rounded-full border border-[#c9a96e]/20 flex items-center gap-1">
            <Sparkles size={11} /> Interactive Shell
          </span>
        </div>

        {/* Terminal Body */}
        <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm min-h-[220px] max-h-[320px] overflow-y-auto space-y-2 bg-[#050c1a]/95 leading-relaxed">
          {history.map((item, idx) => (
            <div key={idx} className="break-words">
              {item.type === 'user' && (
                <span className="text-[#4f9eff] font-bold">{item.text}</span>
              )}
              {item.type === 'system' && (
                <span className="text-[#6b7fa3] italic">{item.text}</span>
              )}
              {item.type === 'output' && (
                <pre className="text-[#10b981] whitespace-pre-wrap font-mono mt-1 leading-relaxed">{item.text}</pre>
              )}
              {item.type === 'error' && (
                <span className="text-[#ef4444] font-semibold">{item.text}</span>
              )}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Input & Quick Buttons Bar */}
        <div className="bg-[#0c1a30] p-4 border-t border-[rgba(79,158,255,0.15)] flex flex-col gap-3">
          
          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[11px] font-mono text-[#6b7fa3]">Quick Run:</span>
            {['whoami', 'projects', 'skills', 'contact', 'clear'].map((btnCmd) => (
              <button
                key={btnCmd}
                onClick={() => handleCommand(btnCmd)}
                className="px-2.5 py-1 rounded-lg bg-[#050c1a] border border-[rgba(79,158,255,0.2)] text-[#4f9eff] text-xs font-mono hover:bg-[#4f9eff] hover:text-white transition-colors active:scale-95"
              >
                ${btnCmd}
              </button>
            ))}
          </div>

          {/* CLI Form Input */}
          <form onSubmit={onSubmit} className="flex items-center gap-2">
            <span className="text-[#10b981] font-mono text-xs font-bold">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type command (e.g. whoami, projects, skills)..."
              className="flex-1 bg-transparent text-[#e8edf5] font-mono text-xs sm:text-sm focus:outline-none placeholder:text-[#6b7fa3]/60"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-[#4f9eff]/20 text-[#4f9eff] hover:bg-[#4f9eff] hover:text-white transition-colors"
            >
              <CornerDownLeft size={14} />
            </button>
          </form>

        </div>
      </motion.div>
    </section>
  );
};

export default DeveloperTerminal;
