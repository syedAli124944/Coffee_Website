import React, { useEffect, useState } from 'react';
import { X, Sparkles, Coffee, ShieldCheck, Heart, Globe, ArrowRight, Award, Compass, CheckCircle2 } from 'lucide-react';
import { RoasterItem } from '../types';
import { api } from '../lib/api';

interface AboutUsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreCoffee?: () => void;
}

export const AboutUsModal: React.FC<AboutUsModalProps> = ({
  isOpen,
  onClose,
  onExploreCoffee
}) => {
  const [roasters, setRoasters] = useState<RoasterItem[]>([]);
  const [activeTab, setActiveTab] = useState<'story' | 'roasters' | 'standards'>('story');
  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);

  useEffect(() => {
    api.getRoasters().then(data => setRoasters(data));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="about-us-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2C1810]/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B97845]/15 text-[#B97845] flex items-center justify-center border border-[#B97845]/30 shadow-xs">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-sora font-bold tracking-[0.2em] text-[#806B5D] uppercase">
                  OUR HERITAGE & ORIGIN PARTNERS
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#7A856F]/15 text-[#7A856F] text-[9px] font-sora font-semibold">
                  EST. 2022
                </span>
              </div>
              <h2 className="font-syne font-bold text-xl sm:text-2xl text-[#4A3428]">
                About BREW Coffee Roasters
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[rgba(74,52,40,0.08)] text-[#6B4632] hover:text-[#4A3428] transition-colors cursor-pointer"
            aria-label="Close about dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[rgba(74,52,40,0.1)] bg-[#EDE3D2]/40 px-6 sm:px-8 gap-2 pt-2">
          <button
            onClick={() => setActiveTab('story')}
            className={`px-4 py-2.5 rounded-t-xl font-sora text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'story'
                ? 'bg-[#F7F2E8] text-[#4A3428] border-t-2 border-[#B97845] shadow-xs'
                : 'text-[#806B5D] hover:text-[#4A3428] hover:bg-[#EDE3D2]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B97845]" />
            <span>OUR STORY & PHILOSOPHY</span>
          </button>
          <button
            onClick={() => setActiveTab('roasters')}
            className={`px-4 py-2.5 rounded-t-xl font-sora text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'roasters'
                ? 'bg-[#F7F2E8] text-[#4A3428] border-t-2 border-[#B97845] shadow-xs'
                : 'text-[#806B5D] hover:text-[#4A3428] hover:bg-[#EDE3D2]'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-[#B97845]" />
            <span>ORIGIN PARTNERSHIPS ({roasters.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('standards')}
            className={`px-4 py-2.5 rounded-t-xl font-sora text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'standards'
                ? 'bg-[#F7F2E8] text-[#4A3428] border-t-2 border-[#B97845] shadow-xs'
                : 'text-[#806B5D] hover:text-[#4A3428] hover:bg-[#EDE3D2]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#7A856F]" />
            <span>CRAFT STANDARDS</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar">
          {activeTab === 'story' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#B97845]" />
                    <span className="text-[11px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
                      THE BREW MISSION
                    </span>
                  </div>
                  <h3 className="font-syne font-bold text-2xl sm:text-3xl text-[#4A3428] leading-tight">
                    Making room for tactile morning grounding.
                  </h3>
                  <p className="text-sm font-sora text-[#6B4632] leading-relaxed">
                    BREW was founded on a simple premise: in a world saturated by speed, hyper-efficiency, and digital noise, the quiet ritual of brewing honest coffee remains one of the few restorative tactile ceremonies left in everyday life.
                  </p>
                  <p className="text-sm font-sora text-[#806B5D] leading-relaxed">
                    We do not roast dark to mask age, nor do we rush fermentation. Every bean is sourced through direct, transparent agreements with multi-generational estates, roasted weekly on energy-efficient Loring convection roasters, and packed fresh in recyclable canisters.
                  </p>
                </div>

                <div className="md:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-[rgba(74,52,40,0.14)] aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=800&auto=format&fit=crop"
                    alt="Artisanal Pour Over Craft"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <span className="text-[10px] font-sora tracking-wider uppercase text-[#EDE3D2]">
                      Sensory Cupping Lab
                    </span>
                    <p className="font-syne font-bold text-sm text-white">
                      Portland & Tribeca NYC
                    </p>
                  </div>
                </div>
              </div>

              {/* Core Values 3-Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-[#EDE3D2]/50 p-4 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-2">
                  <div className="w-8 h-8 rounded-full bg-[#B97845]/15 text-[#B97845] flex items-center justify-center">
                    <Heart className="w-4 h-4" />
                  </div>
                  <h4 className="font-syne font-bold text-sm text-[#4A3428]">Relational Direct Trade</h4>
                  <p className="text-xs font-sora text-[#806B5D] leading-relaxed">
                    Paying 2.5x Fair Trade minimums directly to agronomy partners to foster living wages and ecological stewardship.
                  </p>
                </div>

                <div className="bg-[#EDE3D2]/50 p-4 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-2">
                  <div className="w-8 h-8 rounded-full bg-[#7A856F]/15 text-[#7A856F] flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="font-syne font-bold text-sm text-[#4A3428]">Weekly Small Batches</h4>
                  <p className="text-xs font-sora text-[#806B5D] leading-relaxed">
                    Precision roast profiles tailored specifically to showcase micro-climates, altitude notes, and organic cultivars.
                  </p>
                </div>

                <div className="bg-[#EDE3D2]/50 p-4 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-2">
                  <div className="w-8 h-8 rounded-full bg-[#4A3428]/15 text-[#4A3428] flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                  <h4 className="font-syne font-bold text-sm text-[#4A3428]">Culinary Harmony</h4>
                  <p className="text-xs font-sora text-[#806B5D] leading-relaxed">
                    Thoughtfully paired daily bakery creations crafted to elevate distinct acidity notes and cocoa body profiles.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'roasters' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7A856F]" />
                    <span className="text-[10px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
                      GLOBAL ESTATE NETWORK
                    </span>
                  </div>
                  <h3 className="font-syne font-bold text-2xl text-[#4A3428]">
                    Direct Origin Partnerships
                  </h3>
                </div>
                <p className="text-xs text-[#806B5D] font-sora max-w-sm">
                  Long-term relational contracts with regenerative estates across the global coffee belt.
                </p>
              </div>

              {/* Roster List moved here */}
              <div className="divide-y divide-[rgba(74,52,40,0.12)] border-y border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/30 rounded-2xl overflow-hidden px-4">
                {roasters.map((item) => (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveHoverId(item.id)}
                    onMouseLeave={() => setActiveHoverId(null)}
                    className="py-4 grid grid-cols-12 items-center gap-3 hover:bg-[#EDE3D2]/60 px-2 rounded-xl transition-colors cursor-default"
                  >
                    <div className="col-span-12 sm:col-span-4 flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#EDE3D2] text-[9.5px] font-sora font-semibold tracking-[0.14em] uppercase text-[#6B4632] border border-[rgba(74,52,40,0.1)]">
                        {item.type}
                      </span>
                      <span className="text-[11px] font-sora text-[#806B5D]">
                        {item.partnerCity}
                      </span>
                    </div>

                    <div className="col-span-9 sm:col-span-6 space-y-0.5">
                      <h4 className="font-syne font-bold text-base text-[#4A3428] hover:text-[#B97845] transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs font-sora text-[#806B5D] leading-snug">
                        {item.description}
                      </p>
                    </div>

                    <div className="col-span-3 sm:col-span-2 text-right">
                      <span className="font-syne font-semibold text-lg text-[#806B5D]">
                        {item.count.toString().padStart(2, '0')}
                      </span>
                      <span className="text-[8.5px] font-sora uppercase tracking-wider text-[#A39486] block">
                        LOTS
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'standards' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="space-y-1">
                <span className="text-[10px] font-sora font-bold tracking-[0.2em] text-[#806B5D] uppercase">
                  UNCOMPROMISING QUALITY
                </span>
                <h3 className="font-syne font-bold text-2xl text-[#4A3428]">
                  Our 4 Roasting Commitments
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#4A3428]">
                    <CheckCircle2 className="w-4 h-4 text-[#7A856F]" />
                    <span>Convection Roast Optimization</span>
                  </div>
                  <p className="text-xs font-sora text-[#806B5D] leading-relaxed">
                    We use single-burner recirculating convection drums to preserve natural fruity acids without char or smoky defect.
                  </p>
                </div>

                <div className="p-4 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#4A3428]">
                    <CheckCircle2 className="w-4 h-4 text-[#7A856F]" />
                    <span>Moisture & Water Activity Testing</span>
                  </div>
                  <p className="text-xs font-sora text-[#806B5D] leading-relaxed">
                    Every incoming green bean lot is measured on calibrated hydrometers to ensure longevity and consistent bean cellular density.
                  </p>
                </div>

                <div className="p-4 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#4A3428]">
                    <CheckCircle2 className="w-4 h-4 text-[#7A856F]" />
                    <span>Direct relational pricing (2.5x FTC)</span>
                  </div>
                  <p className="text-xs font-sora text-[#806B5D] leading-relaxed">
                    We bypass commodity brokers, locking in 3-year minimum pricing guarantees with all farm families.
                  </p>
                </div>

                <div className="p-4 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#4A3428]">
                    <CheckCircle2 className="w-4 h-4 text-[#7A856F]" />
                    <span>100% Recyclable Valve Pouches</span>
                  </div>
                  <p className="text-xs font-sora text-[#806B5D] leading-relaxed">
                    Printed with non-toxic soy inks on high-barrier mono-material foil that is curbside recyclable across North America.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Footer CTA */}
          <div className="pt-4 border-t border-[rgba(74,52,40,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#EDE3D2]/40 p-4 rounded-2xl">
            <div className="text-xs font-sora text-[#6B4632] text-center sm:text-left">
              <span className="font-bold text-[#4A3428] block">Experience the seasonal harvest</span>
              Taste the difference of direct farm sourcing.
            </div>
            {onExploreCoffee && (
              <button
                onClick={() => {
                  onClose();
                  onExploreCoffee();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] text-xs font-sora font-semibold tracking-wider uppercase rounded-full transition-all cursor-pointer shadow-sm active:scale-95 shrink-0"
              >
                <span>EXPLORE COFFEE CATALOG</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
