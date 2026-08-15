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
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      setTimeout(() => {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }, 50);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#050c1a]/95 backdrop-blur-md border-b border-[rgba(79,158,255,0.15)] py-3 shadow-[0_10px_30px_rgba(0,0,0,0.6)]' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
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

        {/* Mobile Navbar Header */}
        <div className="md:hidden flex items-center justify-between w-full">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-xs font-bold tracking-widest text-[#4f9eff] uppercase font-mono"
          >
            EMMANUEL CHUWA
          </a>
          <button
            className="p-2.5 rounded-xl bg-[#0d1f38] border border-[rgba(79,158,255,0.2)] text-[#e8edf5] active:scale-95 transition-transform"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0a1628]/98 backdrop-blur-2xl border-b border-[rgba(79,158,255,0.2)] shadow-2xl overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-5 gap-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block py-2 text-sm font-bold text-[#e8edf5] hover:text-[#4f9eff] active:text-[#4f9eff] transition-colors border-b border-[rgba(79,158,255,0.08)]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="assets/Emmanuel_Chuwa_CV.pdf"
                  download
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#c9a96e] to-[#f0d090] text-[#050c1a] font-extrabold text-xs shadow-md"
                >
                  <Download size={15} />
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
