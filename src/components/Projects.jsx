import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, categories } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { Sparkles, Code } from 'lucide-react';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-[#0a1628] relative">
      {/* Glow background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#4f9eff]/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#c9a96e]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 text-xs tracking-[3px] uppercase text-[#4f9eff] font-bold mb-3 px-3 py-1 rounded-full bg-[#4f9eff]/10 border border-[#4f9eff]/20">
            <Code size={14} />
            <span>Curated Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#e8edf5] mb-4 tracking-tight">
            Featured <span className="gradient-text">Engineering Projects</span>
          </h2>

          <p className="text-[#6b7fa3] text-sm sm:text-base leading-relaxed">
            7 production & open-source showcases. Click any card to inspect architecture highlights and live demos.
          </p>
        </motion.div>

        {/* Category Filter Pills Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-2 mb-12"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#c9a96e] to-[#f0d090] text-[#050c1a] shadow-[0_4px_20px_rgba(201,169,110,0.3)] scale-105'
                    : 'bg-[#0d1f38] text-[#6b7fa3] border border-[rgba(79,158,255,0.15)] hover:text-[#e8edf5] hover:border-[#4f9eff]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={(p) => setActiveProject(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Window for Selected Project */}
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </div>
    </section>
  );
};

export default Projects;
