import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
  const isFeatured = project.featured;

  const badgeColors = {
    blue: "bg-[#4f9eff]/15 text-[#4f9eff]",
    green: "bg-[#10b981]/15 text-[#10b981]",
    purple: "bg-[#a78bfa]/15 text-[#a78bfa]",
    orange: "bg-[#fb923c]/15 text-[#fb923c]",
    yellow: "bg-[#facc15]/15 text-[#facc15]"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex flex-col rounded-2xl bg-[#0d1f38] border transition-all duration-300 overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] ${
        isFeatured ? 'border-[#c9a96e]/30 hover:border-[#c9a96e]' : 'border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff]'
      }`}
    >
      <div className="w-full h-[200px] bg-[#0a1122] border-b border-[rgba(79,158,255,0.15)]">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-7 flex flex-col flex-1">
        <div className="flex justify-between items-center mb-4">
          <div className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide ${badgeColors[project.badgeColor]}`}>
            {project.badge}
          </div>
        </div>

        <h3 className="text-xl font-bold text-[#e8edf5] mb-2">{project.title}</h3>
        <p className="text-sm text-[#6b7fa3] mb-5 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 rounded-md text-[12px] bg-[#4f9eff]/10 text-[#4f9eff] font-mono">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-auto">
          <a
            href={project.codeLink}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-lg bg-[rgba(79,158,255,0.15)] border border-[#4f9eff] text-[#4f9eff] font-semibold text-sm hover:bg-[#4f9eff] hover:text-white transition-colors"
          >
            View Code →
          </a>
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-lg bg-[#10b981]/15 border border-[#10b981] text-[#10b981] font-semibold text-sm hover:bg-[#10b981] hover:text-white transition-colors"
            >
              Live Site ↗
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
