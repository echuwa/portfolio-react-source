import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const Skills = () => {
  return (
    <section id="skills" className="py-24 max-w-[1100px] mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-[11px] tracking-[3px] uppercase text-[#4f9eff] font-semibold mb-3">
          EXPERTISE
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-12">
          Technical <span className="gradient-text">Skills</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-[#0d1f38] border border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff] transition-colors duration-300"
          >
            <h4 className="text-sm font-bold uppercase tracking-[2px] text-[#c9a96e] mb-5">
              {skillGroup.category}
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {skillGroup.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-lg text-[13px] bg-[rgba(79,158,255,0.07)] border border-[rgba(79,158,255,0.15)] text-[#6b7fa3]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
