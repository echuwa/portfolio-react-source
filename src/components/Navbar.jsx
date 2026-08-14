import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#050c1a]/90 backdrop-blur-md border-b border-[rgba(79,158,255,0.15)] py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Full Name Developer Logo */}
        <a href="#home" className="group text-lg sm:text-xl font-extrabold tracking-tight flex items-center gap-1 text-[#e8edf5]">
          <span className="text-[#4f9eff] font-mono group-hover:-translate-x-0.5 transition-transform">&lt;</span>
          <span>Emmanuel</span>
          <span className="gradient-text">Chuwa</span>
          <span className="text-[#4f9eff] font-mono group-hover:translate-x-0.5 transition-transform">/&gt;</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-xs uppercase tracking-wider text-[#6b7fa3] font-semibold hover:text-[#4f9eff] transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="assets/Emmanuel_Chuwa_CV.pdf"
            download
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#c9a96e] to-[#f0d090] text-[#050c1a] font-extrabold text-xs shadow-[0_4px_15px_rgba(201,169,110,0.3)] hover:scale-105 active:scale-95 transition-transform flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-xl bg-[#0d1f38] border border-[rgba(79,158,255,0.2)] text-[#e8edf5]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a1628]/95 backdrop-blur-xl border-b border-[rgba(79,158,255,0.2)]"
          >
            <ul className="flex flex-col px-6 py-5 gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm font-semibold text-[#6b7fa3] hover:text-[#4f9eff] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="assets/Emmanuel_Chuwa_CV.pdf"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#c9a96e] to-[#f0d090] text-[#050c1a] font-extrabold text-xs shadow-md"
                >
                  <Download size={14} />
                  <span>Download CV (PDF)</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
