import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, CheckCircle2, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      type: "work",
      role: "Lead Full-Stack Developer",
      organization: "2Jem Apartments (PMS System)",
      period: "2024 - Present",
      location: "Dodoma, Tanzania",
      description: "Designed, engineered, and deployed the production Property Management System powering jemapartments.co.tz.",
      highlights: [
        "Built Django 5 backend with Celery + Redis for automated hold cancellation & cron tasks.",
        "Created multi-role RBAC for Manager, Receptionist, Cashier & Housekeepers.",
        "Deployed on live cPanel Linux hosting with custom domain & SSL."
      ]
    },
    {
      type: "project",
      role: "Enterprise Systems Architect",
      organization: "University of Dodoma (UDOM SSO 2026)",
      period: "2024 - 2026",
      location: "Dodoma, Tanzania",
      description: "Architected university-wide microservices identity platform for final year project.",
      highlights: [
        "Engineered 6 microservices (Auth, Student, Finance, Admin, Audit, Notification).",
        "Implemented OAuth 2.0 / JWT security and SSE real-time global logout broadcast."
      ]
    },
    {
      type: "education",
      role: "BSc Software Engineering",
      organization: "University of Dodoma (UDOM)",
      period: "2022 - 2026",
      location: "Dodoma, Tanzania",
      description: "Specializing in Distributed Systems, Network Engineering, Machine Learning, and Web Architecture.",
      highlights: [
        "Key coursework: Operating Systems, Database Management, Computer Networks, Software Design Patterns.",
        "Active contributor to software engineering showcases and AI research projects."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#0a1628] relative overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 text-xs tracking-[3px] uppercase text-[#c9a96e] font-bold mb-3 px-3 py-1 rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/20">
            <Award size={14} />
            <span>Milestones & Education</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#e8edf5] mb-4 tracking-tight">
            Work & Academic <span className="gradient-text">Timeline</span>
          </h2>

          <p className="text-[#6b7fa3] text-sm sm:text-base leading-relaxed">
            A track record of engineering software, architecting microservices, and practical production deployment.
          </p>
        </motion.div>

        {/* Timeline Items */}
        <div className="relative border-l-2 border-[rgba(79,158,255,0.2)] ml-4 sm:ml-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-8 sm:pl-10"
            >
              {/* Timeline Bullet Icon */}
              <div className="absolute -left-[17px] top-0 p-2 rounded-full bg-[#0d1f38] border-2 border-[#4f9eff] text-[#4f9eff] shadow-[0_0_15px_rgba(79,158,255,0.4)]">
                {exp.type === 'education' ? <GraduationCap size={16} /> : <Briefcase size={16} />}
              </div>

              {/* Content Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0d1f38]/80 border border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff]/40 transition-all shadow-lg hover:shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-[#c9a96e] flex items-center gap-1 bg-[#c9a96e]/10 px-3 py-1 rounded-full border border-[#c9a96e]/20">
                    <Calendar size={12} /> {exp.period}
                  </span>
                  <span className="text-xs font-mono text-[#6b7fa3]">{exp.location}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#e8edf5] mb-1">
                  {exp.role}
                </h3>
                <h4 className="text-sm font-semibold text-[#4f9eff] mb-4">
                  {exp.organization}
                </h4>

                <p className="text-xs sm:text-sm text-[#6b7fa3] mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Bullet Highlights */}
                <ul className="space-y-2">
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#e8edf5]">
                      <CheckCircle2 size={15} className="text-[#10b981] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
