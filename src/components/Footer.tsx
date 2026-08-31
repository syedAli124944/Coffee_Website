import React, { useState } from 'react';
import { Coffee, ArrowUp, Mail, Send, Check, Sparkles, MapPin, Clock, Heart, Compass, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenCatalog: () => void;
  onOpenJournal: () => void;
  onOpenContact: () => void;
  onOpenAbout?: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCatalog,
  onOpenJournal,
  onOpenContact,
  onOpenAbout,
  onScrollToSection
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="bg-[#EDE3D2] border-t border-[rgba(74,52,40,0.16)] text-[#4A3428] pt-16 pb-12 transition-colors"
      aria-label="Site Footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* TOP ROW: Brand & Roaster Dispatch Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[rgba(74,52,40,0.12)]">
          {/* Brand & Editorial Manifesto */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-syne font-extrabold text-3xl tracking-tight text-[#4A3428]">
                BREW<span className="text-[#B97845]">.</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F7F2E8] border border-[rgba(74,52,40,0.12)] text-[10px] font-sora font-semibold tracking-wider text-[#6B4632] uppercase">
                EST. 2022
              </span>
            </div>

            <p className="text-sm text-[#6B4632] font-sora leading-relaxed max-w-md">
              Specialty coffee roastery dedicated to unhurried mornings, direct-trade single origin lots, daily artisanal bakery pairings, and quiet contemplative craft.
            </p>

            <div className="flex items-center gap-4 text-xs font-sora text-[#806B5D] pt-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#7A856F] animate-pulse" />
                <span>Small Batch Roasted Weekly</span>
              </span>
              <span className="text-[rgba(74,52,40,0.2)]">|</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B97845]" />
                <span>100% Carbon Neutral Shipping</span>
              </span>
            </div>
          </div>

          {/* Newsletter / Roaster Dispatch */}
          <div className="lg:col-span-7 bg-[#F7F2E8]/80 p-6 sm:p-8 rounded-3xl border border-[rgba(74,52,40,0.12)] flex flex-col justify-between space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10.5px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase mb-1">
                <Sparkles className="w-3 h-3 text-[#B97845]" />
                <span>ROASTER'S DISPATCH</span>
              </div>
              <h3 className="font-syne font-bold text-xl sm:text-2xl text-[#4A3428]">
                Receive rare micro-lot drops & harvest stories
              </h3>
              <p className="text-xs text-[#806B5D] font-sora mt-1">
                Zero spam. Only sensory cupping notes, seasonal origin releases, and early access to masterclass seats.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A39486]" />
                <input
                  type="email"
                  placeholder="Enter your morning email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  disabled={subscribed}
                  className="w-full pl-10 pr-4 py-3 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-full text-xs font-sora text-[#4A3428] placeholder:text-[#A39486] focus:outline-none focus:ring-1 focus:ring-[#B97845] transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={subscribed}
                className={`px-6 py-3 rounded-full font-sora text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-sm ${
                  subscribed
                    ? 'bg-[#7A856F] text-[#F7F2E8]'
                    : 'bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] hover:scale-105 active:scale-95'
                }`}
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>SUBSCRIBED</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>JOIN DISPATCH</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* MIDDLE ROW: 4 Curated Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">
          {/* Col 1: COFFEE */}
          <div className="space-y-3">
            <h4 className="font-sora font-bold text-[11px] uppercase tracking-[0.18em] text-[#4A3428]">
              COFFEES & ROASTS
            </h4>
            <ul className="space-y-2 text-xs font-sora text-[#6B4632]">
              <li>
                <button
                  onClick={onOpenCatalog}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Single Origin Micro-Lots
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCatalog}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Signature House Blend: Ritual
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCatalog}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Light & Floral Roasts
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCatalog}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Medium & Chocolate Roasts
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCatalog}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Reserve Geisha Selections
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: EATERY & PAIRINGS */}
          <div className="space-y-3">
            <h4 className="font-sora font-bold text-[11px] uppercase tracking-[0.18em] text-[#4A3428]">
              BAKERY & EATERY
            </h4>
            <ul className="space-y-2 text-xs font-sora text-[#6B4632]">
              <li>
                <button
                  onClick={() => onScrollToSection('eatery-section')}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Whipped Ricotta Fig Toast
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('eatery-section')}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Cardamom & Brown Butter Knot
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('eatery-section')}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Fluffy Soufflé Pancakes
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('eatery-section')}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Matcha Berry Croffles
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('eatery-section')}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Avocado Sourdough Tartines
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: WORKSHOPS & SPACES */}
          <div className="space-y-3">
            <h4 className="font-sora font-bold text-[11px] uppercase tracking-[0.18em] text-[#4A3428]">
              SPACES & LABS
            </h4>
            <ul className="space-y-2 text-xs font-sora text-[#6B4632]">
              <li>
                <button
                  onClick={() => onScrollToSection('events-section')}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Sensory Cupping Workshops
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('events-section')}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Latte Art & Micro-Foam Labs
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAbout || (() => onScrollToSection('philosophy-section'))}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  About Us & Origin Partners
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAbout || (() => onScrollToSection('philosophy-section'))}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Direct Trade & Roaster Network
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Wholesale & Roastery Partner
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: EDITORIAL & HELP */}
          <div className="space-y-3">
            <h4 className="font-sora font-bold text-[11px] uppercase tracking-[0.18em] text-[#4A3428]">
              HELP & JOURNAL
            </h4>
            <ul className="space-y-2 text-xs font-sora text-[#6B4632]">
              <li>
                <button
                  onClick={onOpenJournal}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Morning Pour Over Guide
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenJournal}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Water Chemistry Explained
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Order Tracking & Support
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Direct Sourcing Inquiries
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="hover:text-[#B97845] transition-colors cursor-pointer text-left"
                >
                  Contact Roastery Team
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* LOCATIONS & OPEN HOURS BAR */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-[#F7F2E8]/60 border border-[rgba(74,52,40,0.1)] text-xs font-sora text-[#6B4632]">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#B97845] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#4A3428]">Melbourne Roastery</div>
              <div className="text-[11px] text-[#806B5D]">48 Flinders Lane, Melbourne VIC</div>
              <div className="text-[10px] text-[#A39486] mt-0.5">Daily 6:30 AM – 4:00 PM</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#B97845] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#4A3428]">Portland Studio</div>
              <div className="text-[11px] text-[#806B5D]">452 Roastery Lane, Portland OR</div>
              <div className="text-[10px] text-[#A39486] mt-0.5">Daily 7:00 AM – 5:00 PM</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#B97845] shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#4A3428]">Tokyo Tasting Lab</div>
              <div className="text-[11px] text-[#806B5D]">3-12-8 Shibuya, Tokyo</div>
              <div className="text-[10px] text-[#A39486] mt-0.5">Tue–Sun 8:00 AM – 6:00 PM</div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Copyright, Terms & Back to Top */}
        <div className="pt-8 border-t border-[rgba(74,52,40,0.12)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sora text-[#806B5D]">
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span>© 2026 BREW. Specialty Coffee Roasters. All rights reserved.</span>
            <span className="hidden sm:inline text-[rgba(74,52,40,0.2)]">|</span>
            <button onClick={onOpenContact} className="hover:text-[#4A3428] transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={onOpenContact} className="hover:text-[#4A3428] transition-colors cursor-pointer">
              Terms of Service
            </button>
          </div>

          <button
            id="footer-back-to-top-btn"
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F7F2E8] hover:bg-[#EDE3D2] border border-[rgba(74,52,40,0.14)] text-[#4A3428] font-sora font-semibold text-xs transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#B97845]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
