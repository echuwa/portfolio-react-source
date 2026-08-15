import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Code, Sparkles, Maximize2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [fullscreenImage, setFullscreenImage] = useState(false);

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
      {/* Lightbox Fullscreen Image View */}
      {fullscreenImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setFullscreenImage(false)}
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
        >
          <button
            onClick={() => setFullscreenImage(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-[#0d1f38] text-white hover:bg-[#4f9eff] transition-colors"
          >
            <X size={24} />
          </button>
          <img
            src={project.image}
            alt={project.title}
            className="max-w-full max-h-[92vh] object-contain rounded-xl shadow-2xl border border-[rgba(79,158,255,0.3)]"
          />
        </motion.div>
      )}

      {/* Main Modal Overlay */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop Click to Close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050c1a]/90 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#0d1f38] border border-[rgba(79,158,255,0.25)] rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-y-auto z-10 my-auto flex flex-col"
        >
          {/* Sticky Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-[#050c1a]/80 text-[#e8edf5] hover:bg-[#4f9eff] hover:text-white transition-colors border border-[rgba(79,158,255,0.2)] backdrop-blur-md shadow-lg"
          >
            <X size={20} />
          </button>

          {/* Uncropped Full Screenshot Area */}
          <div
            className="relative w-full bg-[#050c1a] border-b border-[rgba(79,158,255,0.15)] p-3 sm:p-6 flex flex-col items-center justify-center group/img cursor-zoom-in min-h-[220px]"
            onClick={() => setFullscreenImage(true)}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full max-h-[360px] sm:max-h-[440px] object-contain rounded-2xl shadow-xl transition-transform duration-300 group-hover/img:scale-[1.01]"
            />
            
            {/* Click to Zoom Badge */}
            <div className="absolute top-4 left-4 bg-[#0d1f38]/90 text-[#4f9eff] text-xs font-bold px-3 py-1.5 rounded-full border border-[#4f9eff]/30 backdrop-blur-md flex items-center gap-1.5 shadow-md">
              <Maximize2 size={13} />
              <span>Tap to Enlarge Fullscreen</span>
            </div>

            {/* Badges & Tab Selector */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mt-4 pt-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeColors[project.badgeColor]}`}>
                {project.badge}
              </span>

              <div className="flex gap-1.5 bg-[#0d1f38] p-1 rounded-xl border border-[rgba(79,158,255,0.2)]">
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveTab('overview'); }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 ${
                    activeTab === 'overview' ? 'bg-[#4f9eff] text-white' : 'text-[#6b7fa3] hover:text-[#e8edf5]'
                  }`}
                >
                  <Layers size={13} /> Overview
                </button>
                {project.codeSnippet && (
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveTab('code'); }}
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
          <div className="p-6 sm:p-8 flex-1">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#e8edf5] mb-3">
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
                    <ul className="space-y-2.5">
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
              {project.codeLink ? (
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-w-[140px] px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#4f9eff] to-[#3b82f6] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(79,158,255,0.3)] hover:shadow-[0_6px_25px_rgba(79,158,255,0.5)] transition-all"
                >
                  <FaGithub size={18} />
                  <span>Explore Showcase Code</span>
                </a>
              ) : (
                <div className="flex-1 min-w-[140px] px-6 py-3.5 rounded-xl bg-[#c9a96e]/15 border border-[#c9a96e]/30 text-[#c9a96e] font-bold text-sm flex items-center justify-center gap-2">
                  <Layers size={18} />
                  <span>Architecture Specs (Production System)</span>
                </div>
              )}

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-w-[140px] px-6 py-3.5 rounded-xl bg-[#10b981] text-[#050c1a] font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_6px_25px_rgba(16,185,129,0.5)] transition-all"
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
