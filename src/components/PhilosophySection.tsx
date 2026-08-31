import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface PhilosophySectionProps {
  onExploreCoffee: () => void;
  onReadJournal: () => void;
  onOpenAbout?: () => void;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({
  onExploreCoffee,
  onReadJournal,
  onOpenAbout
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // Calculate progress when section is in viewport
      const totalDist = windowHeight + rect.height;
      const currentPos = windowHeight - rect.top;
      const progress = Math.min(Math.max(currentPos / totalDist, 0), 1);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollProgress(progress);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Subtle floating motion for circular image
  const circleTranslateY = (scrollProgress - 0.5) * 90; // -45px to +45px
  const circleRotate = (scrollProgress - 0.5) * 12; // -6deg to +6deg

  return (
    <section
      id="philosophy-section"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#F7F2E8] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden flex items-center border-t border-[rgba(74,52,40,0.1)]"
      aria-label="BREW Brand Philosophy"
    >
      {/* Background Decorative Large Outlined Index Number 01 */}
      <div
        id="philosophy-index-numeral"
        className="absolute -top-10 sm:top-12 left-4 sm:left-12 font-syne font-extrabold text-[160px] sm:text-[260px] lg:text-[340px] leading-none select-none pointer-events-none text-stroke-outline opacity-40 will-change-transform"
        style={{
          transform: `translateY(${(scrollProgress - 0.5) * -30}px)`
        }}
      >
        01
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Statement & Editorial Narrative */}
        <div className="lg:col-span-8 space-y-8">
          {/* Section Header Tag */}
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B97845]" />
            <span className="text-[11px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
              OUR PHILOSOPHY
            </span>
          </div>

          {/* Core Brand Statement */}
          <h2 className="font-syne font-bold text-[clamp(26px,3.8vw,52px)] text-[#4A3428] leading-[1.18] tracking-[-0.025em] max-w-[24ch]">
            GOOD COFFEE IS A{' '}
            <span className="text-[#B97845] relative inline-block">
              SMALL DAILY RITUAL
              <span className="absolute bottom-1 left-0 w-full h-[2px] bg-[#B97845]/30 rounded-full" />
            </span>{' '}
            THAT MAKES ROOM FOR SOMETHING BETTER.
          </h2>

          {/* Editorial Paragraphs */}
          <div className="space-y-5 max-w-xl text-[#806B5D] text-[15px] sm:text-[16px] font-sora leading-[1.65]">
            <p>
              We believe in unhurried extraction. In the quiet morning moments before the rush of notifications, the ritual of measuring whole beans, breathing in the bloom, and savoring the first hot sip restores a tactile grounding to daily living.
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#A39486] leading-relaxed">
              Every single lot is sourced directly from dedicated agronomy partners in Yirgacheffe, Huila, Antigua, and Minas Gerais, roasted in small weekly batches to celebrate pure terroir without synthetic shortcuts.
            </p>
          </div>

          {/* Interactive CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={onExploreCoffee}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] text-xs font-sora font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
            >
              <span>DISCOVER THE COLLECTION</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B97845]" />
            </button>

            {onOpenAbout && (
              <button
                onClick={onOpenAbout}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#EDE3D2] hover:bg-[#EDE3D2]/80 text-[#4A3428] text-xs font-sora font-semibold tracking-[0.14em] uppercase rounded-full border border-[rgba(74,52,40,0.18)] transition-all duration-200 cursor-pointer"
              >
                <span>ABOUT US & ROASTERS</span>
              </button>
            )}

            <button
              onClick={onReadJournal}
              className="inline-flex items-center gap-2 px-5 py-3 bg-transparent hover:bg-[#EDE3D2]/60 text-[#6B4632] text-xs font-sora font-semibold tracking-[0.14em] uppercase rounded-full border border-[rgba(74,52,40,0.14)] transition-all duration-200 cursor-pointer"
            >
              <span>READ JOURNAL</span>
            </button>
          </div>
        </div>

        {/* Right Column: Floating Secondary Editorial Detail */}
        <div className="lg:col-span-4 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xs sm:max-w-sm p-6 bg-[#EDE3D2]/70 rounded-2xl border border-[rgba(74,52,40,0.12)] shadow-sm backdrop-blur-sm space-y-4">
            <div className="flex items-center justify-between text-[10.5px] font-sora font-semibold tracking-[0.16em] text-[#806B5D] uppercase border-b border-[rgba(74,52,40,0.1)] pb-3">
              <span>CORE VALUES</span>
              <span className="text-[#7A856F]">TERROIR & RESPECT</span>
            </div>

            <ul className="space-y-3 text-xs font-sora text-[#4A3428]">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B97845] mt-1.5 shrink-0" />
                <span><strong>100% Direct Trade:</strong> Zero anonymous commodity exchanges.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7A856F] mt-1.5 shrink-0" />
                <span><strong>Freshness Guarantee:</strong> Dispatched within 48 hours of roasting.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B97845] mt-1.5 shrink-0" />
                <span><strong>Regenerative Agriculture:</strong> Shade canopy & river conservation.</span>
              </li>
            </ul>

            <div className="pt-2 text-[11px] font-sora text-[#A39486] italic">
              "We roast not to mask the bean with char, but to reveal what soil and rain built."
            </div>
          </div>
        </div>
      </div>

      {/* Floating Circular Coffee Photograph Drifting Off Right Edge */}
      <div
        id="philosophy-floating-circle-img"
        className="absolute -right-16 sm:-right-24 bottom-10 sm:bottom-20 w-48 sm:w-72 h-48 sm:h-72 rounded-full overflow-hidden border-4 border-[#F7F2E8] shadow-[0_20px_40px_rgba(74,52,40,0.14)] pointer-events-none opacity-80 lg:opacity-90 will-change-transform"
        style={{
          transform: `translateY(${circleTranslateY}px) rotate(${circleRotate}deg)`
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?q=80&w=800&auto=format&fit=crop"
          alt="Artisanal roasted single-origin coffee beans"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
          }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#4A3428]/10 mix-blend-multiply" />
      </div>
    </section>
  );
};
