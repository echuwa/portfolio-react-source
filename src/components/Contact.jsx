import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Download, Copy, Check, MessageSquare } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('emmanuelchuwa243@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const contactLinks = [
    {
      icon: <Mail size={26} className="text-[#4f9eff]" />,
      label: "Email",
      value: "emmanuelchuwa243@gmail.com",
      href: "mailto:emmanuelchuwa243@gmail.com",
      action: "Click to Send"
    },
    {
      icon: <MessageSquare size={26} className="text-[#10b981]" />,
      label: "WhatsApp Direct",
      value: "0788 020 014",
      href: "https://wa.me/255788020014",
      action: "Chat Instantly"
    },
    {
      icon: <Phone size={26} className="text-[#c9a96e]" />,
      label: "Call Phone",
      value: "+255 748 230 014 / +255 788 020 014",
      href: "tel:0748230014",
      action: "Call Now"
    },
    {
      icon: <FaLinkedin size={26} className="text-[#0a66c2]" />,
      label: "LinkedIn Profile",
      value: "emmanuel-chuwa",
      href: "https://www.linkedin.com/in/emmanuel-chuwa",
      action: "Connect"
    },
    {
      icon: <FaGithub size={26} className="text-[#e8edf5]" />,
      label: "GitHub Repositories",
      value: "github.com/echuwa",
      href: "https://github.com/echuwa",
      action: "View Code"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0a1628] relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-[#10b981] text-[#050c1a] font-extrabold text-xs shadow-2xl flex items-center gap-2"
          >
            <Check size={16} />
            <span>Email copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="text-[11px] tracking-[3px] uppercase text-[#4f9eff] font-bold mb-3 px-3 py-1 rounded-full bg-[#4f9eff]/10 inline-block border border-[#4f9eff]/20">
            CONNECT WITH ME
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#e8edf5] mb-4">
            Let's Build <span className="gradient-text">Something Great</span>
          </h2>
          <p className="text-[#6b7fa3] text-sm sm:text-base leading-relaxed">
            Open to full-time engineering roles, software contracts, and internships. Fast response guaranteed via WhatsApp or Email.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {contactLinks.map((contact, index) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col gap-3 bg-[#0d1f38] border border-[rgba(79,158,255,0.15)] rounded-2xl p-6 hover:-translate-y-1 hover:border-[#4f9eff] hover:shadow-[0_12px_40px_rgba(79,158,255,0.15)] transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-[#050c1a] border border-[rgba(79,158,255,0.1)] group-hover:scale-110 transition-transform">
                  {contact.icon}
                </div>
                <span className="text-[11px] font-bold text-[#4f9eff] bg-[#4f9eff]/10 px-2.5 py-1 rounded-full group-hover:bg-[#4f9eff] group-hover:text-white transition-colors">
                  {contact.action} →
                </span>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wider text-[#6b7fa3] font-mono mb-1">
                  {contact.label}
                </div>
                <div className="text-sm sm:text-base font-bold text-[#e8edf5] group-hover:text-[#4f9eff] transition-colors break-words">
                  {contact.value}
                </div>
              </div>
            </motion.a>
          ))}

          {/* Quick Copy Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            onClick={copyEmail}
            className="group flex flex-col justify-between bg-gradient-to-br from-[#0d1f38] to-[#102a4e] border border-[rgba(201,169,110,0.3)] rounded-2xl p-6 hover:-translate-y-1 hover:border-[#c9a96e] hover:shadow-[0_12px_40px_rgba(201,169,110,0.2)] transition-all duration-300 cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-[#c9a96e]/10 text-[#c9a96e]">
                {copied ? <Check size={26} className="text-[#10b981]" /> : <Copy size={26} />}
              </div>
              <span className="text-[11px] font-bold text-[#c9a96e] bg-[#c9a96e]/10 px-2.5 py-1 rounded-full">
                {copied ? "Copied!" : "Click to Copy"}
              </span>
            </div>

            <div>
              <div className="text-xs uppercase tracking-wider text-[#c9a96e] font-mono mb-1">
                Quick Copy Email
              </div>
              <div className="text-sm font-bold text-[#e8edf5]">
                emmanuelchuwa243@gmail.com
              </div>
            </div>
          </motion.div>
        </div>

        {/* Download CV CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#0d1f38] via-[#0a1628] to-[#0d1f38] border border-[rgba(201,169,110,0.3)] text-center flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#e8edf5] mb-2">
              Need a Detailed Resume?
            </h3>
            <p className="text-xs sm:text-sm text-[#6b7fa3]">
              Download the official updated PDF CV containing technical skills, academic transcript details & reference contacts.
            </p>
          </div>

          <a
            href="assets/Emmanuel_Chuwa_CV.pdf"
            download
            className="shrink-0 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#c9a96e] to-[#f0d090] text-[#050c1a] font-extrabold text-sm hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 shadow-[0_4px_20px_rgba(201,169,110,0.4)]"
          >
            <Download size={18} />
            <span>Download Official CV</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
