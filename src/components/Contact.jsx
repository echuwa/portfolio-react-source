import { motion } from 'framer-motion';
import { Mail, Phone, Download } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const contactLinks = [
    {
      icon: <Mail size={28} className="text-[#e8edf5]" />,
      label: "Email",
      value: "emmanuelchuwa243@gmail.com",
      href: "mailto:emmanuelchuwa243@gmail.com"
    },
    {
      icon: <Phone size={28} className="text-[#e8edf5]" />,
      label: "Phone / WhatsApp",
      value: "0788 020 014",
      href: "tel:0788020014"
    },
    {
      icon: <FaLinkedin size={28} className="text-[#e8edf5]" />,
      label: "LinkedIn",
      value: "linkedin.com/in/emmanuel-chuwa",
      href: "https://www.linkedin.com/in/emmanuel-chuwa"
    },
    {
      icon: <FaGithub size={28} className="text-[#e8edf5]" />,
      label: "GitHub",
      value: "github.com/echuwa",
      href: "https://github.com/echuwa"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0a1628]">
      <div className="max-w-[1100px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[11px] tracking-[3px] uppercase text-[#4f9eff] font-semibold mb-3">
            GET IN TOUCH
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-[#6b7fa3] max-w-[600px] mb-12">
            Open to full-time positions, internships, and freelance projects. Based in Tanzania — available remotely worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactLinks.map((contact, index) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-3 bg-[#0d1f38] border border-[rgba(79,158,255,0.15)] rounded-2xl p-7 hover:-translate-y-1 hover:border-[#c9a96e] hover:shadow-[0_8px_40px_rgba(0,0,0,0.5)] transition-all duration-300"
            >
              <div className="mb-1">{contact.icon}</div>
              <div className="text-xs uppercase tracking-[2px] text-[#6b7fa3]">
                {contact.label}
              </div>
              <div className="text-sm font-semibold text-[#e8edf5] break-words">
                {contact.value}
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center flex justify-center"
        >
          <a
            href="assets/Emmanuel_Chuwa_CV.pdf"
            download
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#f0d090] text-[#0a0f1e] font-bold text-lg hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(201,169,110,0.4)] transition-all"
          >
            <Download size={24} />
            Download CV (PDF)
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
