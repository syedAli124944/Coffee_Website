import React from 'react';
import { ArrowRight, Mail, Instagram, Compass } from 'lucide-react';

interface ClosingSectionProps {
  onShopClick: () => void;
  onContactClick: () => void;
  onOpenJournal: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onShopClick,
  onContactClick,
  onOpenJournal
}) => {
  return (
    <section
      id="closing-section"
      className="relative w-full bg-[#F7F2E8] pt-24 sm:pt-32 pb-0 px-6 sm:px-10 lg:px-16 border-t border-[rgba(74,52,40,0.14)] overflow-hidden"
      aria-label="Closing Call to Action and Footer"
    >
      <div className="max-w-6xl mx-auto">
        {/* Final CTA Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-20 sm:pb-28">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B97845]" />
              <span className="text-[11px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
                START YOUR RITUAL
              </span>
            </div>

            <h2 className="font-syne font-extrabold text-[clamp(32px,5.2vw,72px)] text-[#4A3428] leading-[1.08] tracking-[-0.03em]">
              LET’S BREW <br />
              <span className="text-[#6B4632]">SOMETHING GREAT.</span>
            </h2>

            <p className="text-[15px] sm:text-[16px] text-[#806B5D] font-sora max-w-lg leading-relaxed pt-2">
              Freshly roasted micro-lots delivered to your door with compostable packaging and customizable grind profiles.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3.5">
            <button
              onClick={onShopClick}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.16em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-sm text-center active:scale-95 flex items-center justify-center gap-2"
            >
              <span>SHOP COFFEE</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B97845]" />
            </button>

            <button
              onClick={onContactClick}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#EDE3D2] hover:bg-[#EDE3D2]/80 text-[#4A3428] font-sora text-xs font-semibold tracking-[0.16em] uppercase rounded-full border border-[rgba(74,52,40,0.2)] transition-all duration-200 cursor-pointer text-center"
            >
              <span>SAY HELLO</span>
            </button>
          </div>
        </div>

        {/* Hairline Strip Links */}
        <div className="pt-10 pb-12 border-t border-[rgba(74,52,40,0.14)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[12px] font-sora text-[#806B5D]">
          <div className="space-y-2">
            <div className="font-syne font-bold text-[#4A3428] text-sm">BREW. ROASTERY</div>
            <p className="leading-relaxed text-[11.5px] text-[#A39486]">
              452 Roastery Lane, Melbourne VIC<br />
              110 Artisan Blvd, Portland OR
            </p>
          </div>

          <div className="space-y-2">
            <div className="font-syne font-bold text-[#4A3428] text-sm">EXPLORE</div>
            <ul className="space-y-1 text-[11.5px]">
              <li>
                <button onClick={onShopClick} className="hover:text-[#B97845] transition-colors">
                  Seasonal Harvest
                </button>
              </li>
              <li>
                <button onClick={onOpenJournal} className="hover:text-[#B97845] transition-colors">
                  Brewing Methods
                </button>
              </li>
              <li>
                <button onClick={onContactClick} className="hover:text-[#B97845] transition-colors">
                  Wholesale Inquiries
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="font-syne font-bold text-[#4A3428] text-sm">CONNECT</div>
            <ul className="space-y-1 text-[11.5px]">
              <li className="hover:text-[#B97845] cursor-pointer">@brew.specialty</li>
              <li className="hover:text-[#B97845] cursor-pointer">hello@brewcoffee.com</li>
              <li className="hover:text-[#B97845] cursor-pointer">Mon – Fri: 7am – 4pm</li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="font-syne font-bold text-[#4A3428] text-sm">TERMS & ETHICS</div>
            <p className="text-[11px] text-[#A39486] leading-relaxed">
              © {new Date().getFullYear()} BREW. Specialty Coffee Roasters. All rights reserved. 100% Direct Trade certified.
            </p>
          </div>
        </div>
      </div>

      {/* OVERSIZED CROPPED WORDMARK (The Grand Visual Signature) */}
      <div className="relative w-full overflow-hidden select-none pointer-events-none mt-4 sm:mt-8">
        <div
          id="closing-cropped-wordmark"
          className="font-syne font-extrabold text-[clamp(90px,21vw,310px)] leading-[0.76] tracking-[-0.04em] text-[#4A3428]/[0.08] text-center w-full uppercase transform translate-y-6 sm:translate-y-10"
        >
          BREW<span className="text-[#B97845]/30">.</span>
        </div>
      </div>
    </section>
  );
};
