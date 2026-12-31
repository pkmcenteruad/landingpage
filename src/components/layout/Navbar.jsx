import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ activeSection, onNavigate, isSubPage, branding }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'departemen', label: 'Departemen' },
    { id: 'perlombaan', label: 'Perlombaan' }
  ];

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <nav
          aria-label="Navigasi Utama"
          className="pointer-events-auto w-full flex items-center justify-between px-3 sm:px-4 py-2 rounded-full bg-[#E8E5DF]/88 backdrop-blur-md neu-nav"
        >
          {/* Logo PKM Center UAD */}
          <button
            type="button"
            onClick={() => handleLinkClick('beranda')}
            className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-full transition-colors text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#E8E5DF] neu-btn-circle flex items-center justify-center shrink-0 overflow-hidden">
              {branding?.navLogo ? (
                <img src={branding.navLogo} alt="Logo PKM Center" className="w-full h-full object-cover" />
              ) : (
                <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#176b5b"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" />
                <circle cx="12" cy="12" r="2.9" fill="#f26b4f" stroke="none" />
                </svg>
              )}
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-semibold tracking-tight text-[#2C2B28]">
                {branding?.navTitle || 'PKM Center'}
              </span>
              <span className="text-[10px] font-medium text-[#636058] tracking-wide mt-0.5">
                {branding?.navSubtitle || 'Universitas Ahmad Dahlan'}
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1.5 px-1.5 py-1 rounded-full bg-[#E8E5DF] neu-inset-sm">
            {navItems.map((item) => {
              const isActive = !isSubPage && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#176b5b] text-[#F5F4F0] shadow-[2px_4px_10px_rgba(23,107,91,0.28)]'
                      : 'text-[#636058] hover:text-[#176b5b]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Quick Action / Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('saran')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold bg-[#E8E5DF] text-[#c84b32] hover:text-[#176b5b] neu-btn"
            >
              Saran
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-[#2C2B28] neu-btn-circle"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden mt-3 w-full rounded-3xl bg-[#E8E5DF] neu-card p-3 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = !isSubPage && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#176b5b] text-[#F5F4F0] shadow-sm'
                      : 'text-[#636058] hover:text-[#176b5b]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('berita')}
              className="w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium text-[#636058] hover:text-[#176b5b]"
            >
              Berita & Prestasi
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('saran')}
              className="w-full text-left px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#c84b32]"
            >
              Saran & Komentar
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
