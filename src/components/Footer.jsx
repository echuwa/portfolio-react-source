const Footer = () => {
  return (
    <footer className="border-t border-[rgba(79,158,255,0.1)] py-8 text-center text-[#6b7fa3] text-[13px] bg-[#050c1a]">
      <p>
        © {new Date().getFullYear()} Emmanuel G. Chuwa. All rights reserved.
        <br />
        Built with <span className="text-[#4f9eff]">React</span>, <span className="text-[#4f9eff]">Tailwind CSS</span> & <span className="text-[#4f9eff]">Framer Motion</span>.
      </p>
    </footer>
  );
};

export default Footer;
