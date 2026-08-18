import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Mail, Phone } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 max-w-[1100px] mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-[11px] tracking-[3px] uppercase text-[#4f9eff] font-semibold mb-3">
          WHO I AM
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-12">
          Building solutions <span className="gradient-text">that matter</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="text-[#6b7fa3] space-y-5 text-lg leading-relaxed">
            <p>
              I'm a final-year Software Engineering student at the University of Dodoma (UDOM), Tanzania. I specialize in building full-stack web applications (React.js, Vue.js 3, Node.js, Django, Laravel, PHP), enterprise backend microservices, and network infrastructure.
            </p>
            <p>
              Backed by practical field exposure at <strong>Huawei DSM (AUTIN Team)</strong> and <strong>TANESCO DSM (Networking)</strong>, I've delivered real production systems — from a live property management platform serving guests at <a href="https://jemapartments.co.tz" target="_blank" rel="noreferrer" className="text-[#4f9eff] border-b border-transparent hover:border-[#4f9eff] transition-colors">jemapartments.co.tz</a>, to a university-wide SSO ecosystem handling thousands of students, to an institutional school management platform.
            </p>
          </div>

          <div className="flex gap-8 mt-10">
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold gradient-text">7+</span>
              <span className="text-sm text-[#6b7fa3] font-medium mt-1">Projects Built</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold gradient-text">3</span>
              <span className="text-sm text-[#6b7fa3] font-medium mt-1">Live Systems</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold gradient-text">2026</span>
              <span className="text-sm text-[#6b7fa3] font-medium mt-1">Graduation</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid gap-4"
        >
          <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#0d1f38] border border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff] hover:translate-x-1 transition-all">
            <div className="text-2xl"><GraduationCap className="text-[#c9a96e]" /></div>
            <div>
              <strong className="block text-[#e8edf5]">BSc Software Engineering</strong>
              <span className="text-[#6b7fa3] text-sm">University of Dodoma — Final Year 2026</span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#0d1f38] border border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff] hover:translate-x-1 transition-all">
            <div className="text-2xl"><MapPin className="text-[#c9a96e]" /></div>
            <div>
              <strong className="block text-[#e8edf5]">Location</strong>
              <span className="text-[#6b7fa3] text-sm">Dodoma / DSM, Tanzania 🇹🇿</span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#0d1f38] border border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff] hover:translate-x-1 transition-all">
            <div className="text-2xl"><Mail className="text-[#c9a96e]" /></div>
            <div>
              <strong className="block text-[#e8edf5]">Email</strong>
              <a href="mailto:emmanuelchuwa243@gmail.com" className="text-[#4f9eff] text-sm hover:underline">emmanuelchuwa243@gmail.com</a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#0d1f38] border border-[rgba(79,158,255,0.15)] hover:border-[#4f9eff] hover:translate-x-1 transition-all">
            <div className="text-2xl"><Phone className="text-[#c9a96e]" /></div>
            <div>
              <strong className="block text-[#e8edf5]">Phone / WhatsApp</strong>
              <div className="flex gap-2 text-sm">
                <a href="tel:0748230014" className="text-[#4f9eff] hover:underline">0748 230 014</a>
                <span className="text-[#6b7fa3]">/</span>
                <a href="tel:0788020014" className="text-[#4f9eff] hover:underline">0788 020 014</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
