import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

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
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#050c1a]/90 backdrop-blur-md border-b border-[rgba(79,158,255,0.15)] py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-extrabold text-[#e8edf5]">
          ec<span className="text-[#c9a96e]">.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="text-[#6b7fa3] font-medium hover:text-[#e8edf5] transition-colors">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="assets/Emmanuel_Chuwa_CV.pdf"
            download
            className="px-5 py-2.5 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#f0d090] text-[#0a0f1e] font-bold text-sm hover:scale-105 transition-transform"
          >
            Download CV
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#e8edf5]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a1628] border-b border-[rgba(79,158,255,0.15)]"
          >
            <ul className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[#6b7fa3] font-medium hover:text-[#e8edf5] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="assets/Emmanuel_Chuwa_CV.pdf"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block mt-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#f0d090] text-[#0a0f1e] font-bold text-sm"
                >
                  Download CV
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
