import { motion } from 'framer-motion';
import { Building2, GraduationCap, Cpu, Globe, ShieldCheck, Database, Sparkles } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Building2 className="text-[#c9a96e]" size={32} />,
      title: "Property & Hotel Management Systems (PMS)",
      description: "Custom management systems for apartments and hotels. Automated room booking, guest invoicing, multi-role staff access (Manager, Receptionist, Cashier, Housekeeping), and real-time revenue reports.",
      badge: "Proven in Live Production"
    },
    {
      icon: <GraduationCap className="text-[#4f9eff]" size={32} />,
      title: "School & Academic Management Portals",
      description: "Complete institution management platforms. Student admissions, fee collection ledgers, NECTA/GPA automatic grade calculation, exam master sheets, and PDF report cards.",
      badge: "Enterprise Grade"
    },
    {
      icon: <Cpu className="text-[#fb923c]" size={32} />,
      title: "Edge AI & Offline Machine Learning",
      description: "On-device AI systems optimized to run offline without internet. Fast CPU computer vision, image classification, and smart automated decision engines for local networks.",
      badge: "100% Offline Capability"
    },
    {
      icon: <ShieldCheck className="text-[#a78bfa]" size={32} />,
      title: "Microservices & Secure Single Sign-On (SSO)",
      description: "Centralized identity and authentication infrastructure for large organizations. Secure OAuth 2.0 / JWT token authorization, multi-system integration, and real-time security auditing.",
      badge: "High Security"
    },
    {
      icon: <Globe className="text-[#10b981]" size={32} />,
      title: "Custom Full-Stack Web Development",
      description: "High-performance web applications built with React and Django/Node.js. Fully responsive across smartphones and PCs, ultra-fast loading, and sleek modern dark/light UI design.",
      badge: "Modern Tech Stack"
    },
    {
      icon: <Database className="text-[#38bdf8]" size={32} />,
      title: "Backend API Engineering & Database Systems",
      description: "Robust REST APIs, asynchronous task processing with Celery/Redis, automated database backups, and secure cloud/cPanel hosting deployment.",
      badge: "Scalable Infrastructure"
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#050c1a] relative overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 text-xs tracking-[3px] uppercase text-[#c9a96e] font-bold mb-3 px-3.5 py-1 rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/20">
            <Sparkles size={13} />
            <span>Solutions & Services</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#e8edf5] mb-4 tracking-tight">
            What I Can <span className="gradient-text">Build For You</span>
          </h2>

          <p className="text-[#6b7fa3] text-sm sm:text-base leading-relaxed">
            Tailored software solutions designed for real business impact, operational speed, and reliable performance.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-7 rounded-3xl bg-[#0d1f38]/80 border border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff]/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3.5 rounded-2xl bg-[#050c1a] border border-[rgba(79,158,255,0.1)]">
                    {service.icon}
                  </div>
                  <span className="text-[11px] font-mono text-[#4f9eff] bg-[#4f9eff]/10 px-2.5 py-1 rounded-full border border-[#4f9eff]/20 font-semibold">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#e8edf5] mb-3 leading-snug">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#6b7fa3] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c9a96e] hover:text-white transition-colors pt-2 border-t border-[rgba(79,158,255,0.1)]"
              >
                <span>Request Solution / Consult</span> →
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
