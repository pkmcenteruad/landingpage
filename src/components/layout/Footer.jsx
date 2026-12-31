import { useRef } from 'react';

export default function Footer({ onNavigate: handleNavigate, onSecretOpen }) {
  const footerTapRef = useRef({ count: 0, timer: null });

  // Akses tersembunyi melalui 3x klik pada nama unit di footer
  const handleHiddenFooterTap = () => {
    const ref = footerTapRef.current;
    ref.count += 1;
    clearTimeout(ref.timer);
    if (ref.count >= 3) {
      ref.count = 0;
      onSecretOpen();
    } else {
      ref.timer = setTimeout(() => {
        ref.count = 0;
      }, 750);
    }
  };

  return (
    <footer className="py-12 px-4 sm:px-6 bg-[#F0F3F1] text-[#636058] border-t border-[#D3CFC7]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 select-none">
          <span
            onClick={handleHiddenFooterTap}
            className="font-semibold text-[#2C2B28] cursor-default"
          >
            PKM Center UAD
          </span>
          <span className="text-[#f26b4f]">·</span>
          <span>BIMAWA Universitas Ahmad Dahlan</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <button onClick={() => handleNavigate('beranda')} className="hover:text-[#176b5b] transition-colors">
            Beranda
          </button>
          <button onClick={() => handleNavigate('tentang')} className="hover:text-[#176b5b] transition-colors">
            Tentang
          </button>
          <button onClick={() => handleNavigate('departemen')} className="hover:text-[#176b5b] transition-colors">
            Departemen
          </button>
          <button onClick={() => handleNavigate('perlombaan')} className="hover:text-[#176b5b] transition-colors">
            Perlombaan
          </button>
        </div>
      </div>
    </footer>
  );
}
