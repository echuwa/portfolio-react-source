import { Phone, Mail, MessageSquare, Download } from 'lucide-react';

const FloatingMobileBar = () => {
  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 bg-[#0d1f38]/95 border border-[rgba(79,158,255,0.3)] rounded-2xl p-2.5 shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-xl flex items-center justify-around">
      <a
        href="tel:0748230014"
        className="flex flex-col items-center gap-1 text-[#4f9eff] hover:scale-110 transition-transform active:scale-95 px-3 py-1"
      >
        <Phone size={20} />
        <span className="text-[10px] font-bold">Call</span>
      </a>

      <a
        href="https://wa.me/255788020014"
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center gap-1 text-[#10b981] hover:scale-110 transition-transform active:scale-95 px-3 py-1"
      >
        <MessageSquare size={20} />
        <span className="text-[10px] font-bold">WhatsApp</span>
      </a>

      <a
        href="mailto:emmanuelchuwa243@gmail.com"
        className="flex flex-col items-center gap-1 text-[#a78bfa] hover:scale-110 transition-transform active:scale-95 px-3 py-1"
      >
        <Mail size={20} />
        <span className="text-[10px] font-bold">Email</span>
      </a>

      <a
        href="assets/Emmanuel_Chuwa_CV.pdf"
        download
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#c9a96e] to-[#f0d090] text-[#050c1a] font-extrabold text-xs shadow-md active:scale-95"
      >
        <Download size={15} />
        <span>CV</span>
      </a>
    </div>
  );
};

export default FloatingMobileBar;
