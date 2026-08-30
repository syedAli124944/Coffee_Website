import React from 'react';
import { ArrowRight, Sparkles, Filter } from 'lucide-react';
import { Product } from '../types';
import { ThrowableDeck } from './ThrowableDeck';

interface CoffeeCollectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenCatalog: () => void;
  onOpenBrewGuide: () => void;
}

export const CoffeeCollection: React.FC<CoffeeCollectionProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onOpenCatalog,
  onOpenBrewGuide
}) => {
  return (
    <section
      id="coffee-collection-section"
      className="relative w-full bg-[#F7F2E8] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[rgba(74,52,40,0.12)] overflow-hidden"
      aria-label="BREW Coffee Collection"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Collection Narrative & Overview */}
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B97845]" />
            <span className="text-[11px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
              OUR COFFEES
            </span>
          </div>

          <h2 className="font-syne font-extrabold text-[clamp(30px,4.2vw,56px)] text-[#4A3428] tracking-[-0.025em] leading-[1.12]">
            EXPLORE THE COLLECTION
          </h2>

          <p className="text-[15px] sm:text-[16px] text-[#806B5D] font-sora leading-relaxed max-w-lg">
            Each seasonal selection is roasted in small batches on our cast-iron drum roaster. Selected for extraordinary terroir, clarity of cup, and honest farmer partnerships across Africa and Latin America.
          </p>

          {/* Artisanal Cupping Table & Cup Landing Dock */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#EDE3D2]/80 border border-[rgba(74,52,40,0.14)] flex flex-col sm:flex-row items-center gap-5 shadow-sm">
            {/* The Target Dock Element where the cup settles */}
            <div
              id="our-coffee-cup-dock"
              className="relative w-44 h-32 sm:w-48 sm:h-36 shrink-0 rounded-2xl bg-[#F7F2E8]/80 border border-dashed border-[#B97845]/50 flex flex-col items-center justify-center p-2 shadow-inner"
            >
              {/* Concentric ceramic saucer ring guide */}
              <div className="absolute inset-2 rounded-xl border border-[rgba(74,52,40,0.08)] flex items-center justify-center pointer-events-none">
                <div className="w-24 h-12 rounded-full border border-dashed border-[#B97845]/30" />
              </div>
              <div className="text-[9px] font-sora font-bold text-[#806B5D] uppercase tracking-[0.16em] z-10 bg-[#EDE3D2]/90 px-2 py-0.5 rounded-full">
                CUPPING DOCK
              </div>
            </div>

            {/* Sensory Tasting Notes for Docked Cup */}
            <div className="space-y-1.5 text-left w-full">
              <div className="inline-flex items-center gap-1 text-[10px] font-sora font-bold uppercase tracking-wider text-[#B97845]">
                <Sparkles className="w-3 h-3" />
                <span>SIGNATURE EXTRACTION</span>
              </div>
              <h4 className="font-syne font-bold text-base text-[#4A3428]">
                Ritual Blend (Lot #01)
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.1)] rounded-full text-[10px] font-sora text-[#6B4632]">
                  Meyer Lemon
                </span>
                <span className="px-2 py-0.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.1)] rounded-full text-[10px] font-sora text-[#6B4632]">
                  Brown Butter
                </span>
                <span className="px-2 py-0.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.1)] rounded-full text-[10px] font-sora text-[#6B4632]">
                  Wild Jasmine
                </span>
              </div>
            </div>
          </div>

          {/* Value Highlights Pill Row */}
          <div className="grid grid-cols-2 gap-4 max-w-md pt-1">
            <div className="p-3.5 bg-[#EDE3D2]/70 rounded-xl border border-[rgba(74,52,40,0.12)]">
              <span className="text-[10px] font-sora font-semibold text-[#A39486] tracking-wider uppercase block">
                ROAST SCHEDULE
              </span>
              <span className="font-syne font-bold text-sm text-[#4A3428] block mt-0.5">
                Every Tuesday & Thursday
              </span>
            </div>
            <div className="p-3.5 bg-[#EDE3D2]/70 rounded-xl border border-[rgba(74,52,40,0.12)]">
              <span className="text-[10px] font-sora font-semibold text-[#A39486] tracking-wider uppercase block">
                FREE SHIPPING
              </span>
              <span className="font-syne font-bold text-sm text-[#4A3428] block mt-0.5">
                On Orders Over $50
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <button
              onClick={onOpenCatalog}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
            >
              <span>SHOP ALL COFFEES</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B97845]" />
            </button>

            <button
              onClick={onOpenBrewGuide}
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#EDE3D2] hover:bg-[#EDE3D2]/80 text-[#4A3428] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full border border-[rgba(74,52,40,0.2)] transition-all duration-200 cursor-pointer"
            >
              <span>BREWING GUIDES</span>
            </button>
          </div>
        </div>

        {/* Right Column: Physical Throwable Card Deck */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <ThrowableDeck
            products={products}
            onSelectProduct={onSelectProduct}
            onAddToCart={onAddToCart}
          />
        </div>
      </div>
    </section>
  );
};
