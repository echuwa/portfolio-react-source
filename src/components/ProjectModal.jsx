import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Code, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!project) return null;

  const badgeColors = {
    blue: "bg-[#4f9eff]/20 text-[#4f9eff] border-[#4f9eff]/30",
    green: "bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30",
    purple: "bg-[#a78bfa]/20 text-[#a78bfa] border-[#a78bfa]/30",
    orange: "bg-[#fb923c]/20 text-[#fb923c] border-[#fb923c]/30",
    yellow: "bg-[#facc15]/20 text-[#facc15] border-[#facc15]/30"
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop Click to Close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050c1a]/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#0d1f38] border border-[rgba(79,158,255,0.25)] rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.8)] overflow-hidden z-10 my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#050c1a]/70 text-[#e8edf5] hover:bg-[#4f9eff] hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          {/* Image Banner */}
          <div className="relative w-full h-52 sm:h-64 bg-[#0a1122]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f38] via-transparent to-transparent" />
            
            <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeColors[project.badgeColor]}`}>
                {project.badge}
              </span>
              
              {/* Tab Selector inside Modal */}
              <div className="flex gap-1.5 bg-[#050c1a]/80 p-1 rounded-xl border border-[rgba(79,158,255,0.2)] backdrop-blur-md">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 ${
                    activeTab === 'overview' ? 'bg-[#4f9eff] text-white' : 'text-[#6b7fa3] hover:text-[#e8edf5]'
                  }`}
                >
                  <Layers size={13} /> Overview
                </button>
                {project.codeSnippet && (
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 ${
                      activeTab === 'code' ? 'bg-[#c9a96e] text-[#050c1a]' : 'text-[#6b7fa3] hover:text-[#e8edf5]'
                    }`}
                  >
                    <Code size={13} /> Code Snippet
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#e8edf5] mb-2">
              {project.title}
            </h3>

            {activeTab === 'overview' ? (
              <>
                <p className="text-[#6b7fa3] text-sm sm:text-base leading-relaxed mb-6">
                  {project.fullDescription || project.description}
                </p>

                {/* Architecture Highlights */}
                {project.features && (
                  <div className="mb-6">
                    <h4 className="text-xs uppercase tracking-widest text-[#c9a96e] font-bold mb-3 flex items-center gap-2">
                      <Sparkles size={16} /> Key Technical Highlights
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e8edf5]">
                          <CheckCircle2 size={16} className="text-[#10b981] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-widest text-[#c9a96e] font-bold mb-3 flex items-center gap-2">
                  <Code size={16} /> Production Architecture Snippet
                </h4>
                <div className="p-4 rounded-2xl bg-[#050c1a] border border-[rgba(79,158,255,0.2)] font-mono text-xs text-[#a78bfa] overflow-x-auto leading-relaxed shadow-inner">
                  <pre>{project.codeSnippet}</pre>
                </div>
              </div>
            )}

            {/* Tech Stack Pills */}
            <div className="mb-8">
              <h4 className="text-xs uppercase tracking-widest text-[#6b7fa3] font-bold mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs bg-[#4f9eff]/15 border border-[#4f9eff]/30 text-[#4f9eff] font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[rgba(79,158,255,0.15)]">
              <a
                href={project.codeLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[140px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#4f9eff] to-[#3b82f6] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(79,158,255,0.3)] hover:shadow-[0_6px_25px_rgba(79,158,255,0.5)] transition-all"
              >
                <FaGithub size={18} />
                <span>Explore Showcase Code</span>
              </a>

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-w-[140px] px-6 py-3 rounded-xl bg-[#10b981] text-[#050c1a] font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_6px_25px_rgba(16,185,129,0.5)] transition-all"
                >
                  <ExternalLink size={18} />
                  <span>Visit Live Website</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
