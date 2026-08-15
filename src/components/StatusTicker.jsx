import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Server, Activity } from 'lucide-react';

const StatusTicker = () => {
  const statuses = [
    { icon: <Activity className="text-[#10b981] animate-pulse" size={14} />, text: "Status: Available for Software Contracts & Roles" },
    { icon: <Server className="text-[#4f9eff]" size={14} />, text: "Production PMS: jemapartments.co.tz (Live)" },
    { icon: <Zap className="text-[#facc15]" size={14} />, text: "Edge AI Speed: ~10ms CPU Inference" },
    { icon: <ShieldCheck className="text-[#a78bfa]" size={14} />, text: "UDOM SSO 2026: 6 Microservices Operational" }
  ];

  return (
    <div className="w-full bg-[#050c1a]/90 border-y border-[rgba(79,158,255,0.15)] py-2.5 overflow-hidden backdrop-blur-md relative z-20">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between">
        
        {/* Ticker Banner */}
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar whitespace-nowrap text-xs font-mono text-[#6b7fa3] w-full justify-around">
          {statuses.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-2 bg-[#0d1f38]/60 px-3 py-1 rounded-full border border-[rgba(79,158,255,0.1)] shrink-0"
            >
              {item.icon}
              <span className="text-[#e8edf5]">{item.text}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default StatusTicker;
