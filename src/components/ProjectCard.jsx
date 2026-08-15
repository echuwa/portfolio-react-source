import { motion } from 'framer-motion';
import { ExternalLink, Eye, Sparkles, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectCard = ({ project, index, onSelect }) => {
  const isFeatured = project.featured;

  const badgeColors = {
    blue: "bg-[#4f9eff]/15 text-[#4f9eff] border-[#4f9eff]/30",
    green: "bg-[#10b981]/15 text-[#10b981] border-[#10b981]/30",
    purple: "bg-[#a78bfa]/15 text-[#a78bfa] border-[#a78bfa]/30",
    orange: "bg-[#fb923c]/15 text-[#fb923c] border-[#fb923c]/30",
    yellow: "bg-[#facc15]/15 text-[#facc15] border-[#facc15]/30"
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`group relative flex flex-col rounded-3xl bg-[#0d1f38]/90 border transition-all duration-500 overflow-hidden cursor-pointer hover:-translate-y-2.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] ${
        isFeatured
          ? 'border-[#c9a96e]/30 hover:border-[#c9a96e] hover:shadow-[0_15px_45px_rgba(201,169,110,0.15)]'
          : 'border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff] hover:shadow-[0_15px_45px_rgba(79,158,255,0.15)]'
      }`}
      onClick={() => onSelect(project)}
    >
      {/* Featured Ribbon */}
      {isFeatured && (
        <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-[#c9a96e]/20 border border-[#c9a96e]/40 text-[#c9a96e] text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 backdrop-blur-md">
          <Sparkles size={12} />
          <span>Featured</span>
        </div>
      )}

      {/* Image Preview with Hover Overlay */}
      <div className="relative w-full h-[210px] bg-[#0a1122] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f38] via-[#050c1a]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Hover Quick View Badge */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#050c1a]/60 backdrop-blur-[2px]">
          <span className="px-4 py-2 rounded-full bg-[#4f9eff] text-white font-bold text-xs flex items-center gap-2 shadow-lg">
            <Eye size={14} /> Quick Overview
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-center mb-3">
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeColors[project.badgeColor]}`}>
            {project.badge}
          </span>
          <span className="text-[11px] font-mono text-[#6b7fa3]">
            {project.category}
          </span>
        </div>

        <h3 className="text-xl font-extrabold text-[#e8edf5] group-hover:text-[#4f9eff] transition-colors mb-2 line-clamp-1">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-[#6b7fa3] mb-5 flex-1 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.slice(0, 4).map(tag => (
            <span key={tag} className="px-2 py-0.5 rounded-md text-[11px] bg-[#4f9eff]/10 border border-[#4f9eff]/20 text-[#4f9eff] font-mono">
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2 py-0.5 rounded-md text-[11px] bg-[#050c1a] text-[#6b7fa3] font-mono">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2.5 mt-auto pt-4 border-t border-[rgba(79,158,255,0.1)]">
          {project.codeLink ? (
            <a
              href={project.codeLink}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 py-2 px-3 rounded-xl bg-[rgba(79,158,255,0.12)] border border-[#4f9eff]/40 text-[#4f9eff] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#4f9eff] hover:text-white transition-colors"
            >
              <FaGithub size={14} />
              <span>Code</span>
            </a>
          ) : (
            <button
              onClick={(e) => { e.stopPropagation(); onSelect(project); }}
              className="flex-1 py-2 px-3 rounded-xl bg-[#c9a96e]/15 border border-[#c9a96e]/40 text-[#c9a96e] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#c9a96e] hover:text-[#050c1a] transition-colors"
            >
              <Layers size={14} />
              <span>Architecture Specs</span>
            </button>
          )}

          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 py-2 px-3 rounded-xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#10b981] hover:text-[#050c1a] transition-colors"
            >
              <ExternalLink size={14} />
              <span>Live Site</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
