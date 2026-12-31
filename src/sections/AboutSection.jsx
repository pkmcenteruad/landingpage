import { DEFAULT_ABOUT } from '../config/constants';
import { Instagram, Youtube, Music2 } from 'lucide-react';
import ScrollReveal from '../components/common/ScrollReveal.jsx';

// Section 2: Tentang PKM Center
export default function AboutSection({ about }) {
  const content = { ...DEFAULT_ABOUT, ...(about || {}) };
  const socials = [
    { label: 'YouTube', url: content.socialLinks?.youtube, Icon: Youtube, color: 'text-[#C5221F]' },
    { label: 'Instagram', url: content.socialLinks?.instagram, Icon: Instagram, color: 'text-[#A12B78]' },
    { label: 'TikTok', url: content.socialLinks?.tiktok, Icon: Music2, color: 'text-[#202124]' }
  ];
  return (
    <section id="tentang" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="rounded-[2rem] bg-[#F0F3F1] neu-card p-6 sm:p-10 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Foto di Kiri dengan Bingkai Inset Soft UI */}
              <div className="lg:col-span-6">
                <div className="p-2.5 rounded-[1.6rem] bg-[#F0F3F1] neu-inset">
                  <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#D7D3CB]">
                    <img
                      src={content.image}
                      alt="Tim mahasiswa berdiskusi bersama pendamping PKM Center UAD"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-3.5 text-xs text-[#636058] px-1">
                  {content.imageCaption}
                </p>
              </div>

              {/* Penjelasan di Kanan */}
              <div className="lg:col-span-6 flex flex-col">
                <span className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F3F1] neu-inset-sm text-[11px] font-semibold uppercase tracking-wider text-[#176b5b] mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f26b4f]" />
                  {content.badge}
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#2C2B28] leading-tight mb-5">
                  {content.headline}
                </h2>
                <p className="text-[15px] sm:text-base text-[#636058] leading-relaxed mb-4">
                  {content.paragraphOne}
                </p>
                <p className="text-[15px] sm:text-base text-[#636058] leading-relaxed mb-8">
                  {content.paragraphTwo}
                </p>

                <div className="pt-2">
                  <h3 className="text-sm font-semibold text-[#2C2B28] mb-3">
                    Ikuti cerita dan kabar terbaru kami
                  </h3>
                  <div className="flex items-center gap-3">
                    {socials.map(({ label, url, Icon, color }) => (
                      <a
                        key={label}
                        href={url || '#tentang'}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`PKM Center UAD di ${label}`}
                        onClick={(event) => {
                          if (!url) event.preventDefault();
                        }}
                        className={`w-11 h-11 rounded-full bg-white border border-[#D7E0DC] shadow-sm flex items-center justify-center ${color} transition-transform hover:-translate-y-0.5`}
                      >
                        <Icon size={20} strokeWidth={2.2} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
