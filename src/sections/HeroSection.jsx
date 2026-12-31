import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { DEFAULT_HERO } from '../config/constants';
import HeroAnimatedHeadline from '../components/common/HeroAnimatedHeadline.jsx';

// Section 1: Hero Full-Bleed
export default function HeroSection({ hero, onExplore, onAbout }) {
  const content = { ...DEFAULT_HERO, ...(hero || {}) };
  const heroRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = heroRef.current;
    if (!ctx) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (gsap) {
      if (ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
      }

      const words = ctx.querySelectorAll('.hero-word');
      const reveals = ctx.querySelectorAll('.hero-fade');

      gsap.fromTo(
        words,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.06,
          ease: 'power3.out',
          delay: 0.08
        }
      );

      gsap.fromTo(
        reveals,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.42
        }
      );

      if (ScrollTrigger && bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: ctx,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    } else {
      const words = ctx.querySelectorAll('.hero-word');
      words.forEach((el, idx) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = `transform 0.7s cubic-bezier(0.22,1,0.36,1) ${idx * 60}ms, opacity 0.6s ease ${idx * 60}ms`;
        requestAnimationFrame(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
      });
    }
  }, []);

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative w-full min-h-[90vh] md:h-[100svh] md:min-h-[620px] flex items-center justify-center overflow-hidden bg-[#1F2422]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src={content.image}
          alt={content.headline}
          className="absolute inset-0 h-full w-full object-cover object-[center_42%] will-change-transform"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,28,31,0.58)_0%,rgba(12,28,31,0.32)_48%,rgba(12,28,31,0.50)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101b1d]/48 via-[#101b1d]/18 to-[#101b1d]/72" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-24 text-center text-white">
        <div className="hero-fade inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10282B]/82 backdrop-blur-md border border-white/30 text-xs sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-white mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
          <span className="w-2 h-2 rounded-full bg-[#f26b4f]" />
          {content.badge}
        </div>

        <HeroAnimatedHeadline
          text={content.headline}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] text-white font-semibold tracking-[-0.025em] leading-[1.08] mb-6 [text-shadow:0_3px_10px_rgba(0,0,0,0.82),0_10px_34px_rgba(0,0,0,0.52)]"
        />

        <p className="hero-fade max-w-3xl mx-auto px-5 py-3 rounded-2xl text-[15px] sm:text-lg text-white leading-relaxed font-medium mb-10 bg-[#10282B]/68 backdrop-blur-md border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.25)] [text-shadow:0_2px_8px_rgba(0,0,0,0.75)]">
          {content.description}
        </p>

        <div className="hero-fade flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#f26b4f] text-[#1F1E1B] text-sm font-semibold hover:bg-[#e45d42] transition-colors shadow-[0_10px_24px_rgba(242,107,79,0.32)]"
          >
            {content.primaryButtonText}
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            onClick={onAbout}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#F5F4F0]/45 bg-[#F5F4F0]/12 backdrop-blur-sm text-[#F5F4F0] text-sm font-medium hover:bg-[#F5F4F0]/22 transition-colors"
          >
            {content.secondaryButtonText}
          </button>
        </div>
      </div>
    </section>
  );
}
