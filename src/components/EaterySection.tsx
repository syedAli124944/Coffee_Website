import React, { useState, useMemo, useEffect } from 'react';
import { Utensils, Sparkles, Plus, Check, Coffee, Heart, Info, ArrowUpRight, Flame } from 'lucide-react';
import { EateryItem } from '../types';
import { EATERY_ITEMS } from '../data/eateryData';

interface EaterySectionProps {
  onAddEateryItem: (item: EateryItem) => void;
  onOpenCoffeeCatalog?: () => void;
}

export const EaterySection: React.FC<EaterySectionProps> = ({ onAddEateryItem, onOpenCoffeeCatalog }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL PAIRINGS');
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});
  const [activeDetailItem, setActiveDetailItem] = useState<EateryItem | null>(null);

  // Lock background scroll and listen for Escape key when eatery item modal is open
  useEffect(() => {
    if (!activeDetailItem) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDetailItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDetailItem]);

  const categories = ['ALL PAIRINGS', 'Breads & Toast', 'Pancakes & Sweets', 'Pastries & Buns', 'Savory Tartines'];

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'ALL PAIRINGS') return EATERY_ITEMS;
    return EATERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleQuickAdd = (item: EateryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddEateryItem(item);
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1800);
  };

  return (
    <section
      id="eatery-section"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[rgba(74,52,40,0.12)] relative"
      aria-label="Bakery and Light Eatery Pairings"
    >
      {/* Header & Editorial Context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDE3D2] rounded-full border border-[rgba(74,52,40,0.12)] text-[10.5px] font-sora font-semibold uppercase tracking-[0.2em] text-[#6B4632]">
            <Utensils className="w-3 h-3 text-[#B97845]" />
            <span>MORNING KITCHEN & BAKERY</span>
          </div>

          <h2 className="font-syne font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#4A3428] tracking-tight leading-[1.08]">
            TASTEFUL PAIRINGS FOR SLOW MORNINGS
          </h2>

          <p className="text-sm sm:text-base text-[#806B5D] font-sora leading-relaxed">
            Hand-laminated morning pastries, slow-fermented toasts, fluffy Japanese pancakes, and savory tartines — crafted in our kitchen daily to harmonize with single-origin coffees.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-xs font-sora font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#4A3428] text-[#F7F2E8] shadow-md scale-105'
                  : 'bg-[#EDE3D2]/80 hover:bg-[#EDE3D2] text-[#6B4632] border border-[rgba(74,52,40,0.14)] hover:border-[#B97845]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Eatery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
        {filteredItems.map((item) => {
          const isJustAdded = addedItemIds[item.id];

          return (
            <div
              key={item.id}
              onClick={() => setActiveDetailItem(item)}
              className="group relative bg-[#EDE3D2]/40 hover:bg-[#EDE3D2] rounded-3xl border border-[rgba(74,52,40,0.14)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 cursor-pointer"
            >
              {/* Image Container with Hover Zoom */}
              <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-[#EDE3D2]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop';
                  }}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A3428]/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Top Badge */}
                {item.tag && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#F7F2E8]/95 backdrop-blur-md rounded-full text-[9px] font-sora font-bold uppercase tracking-wider text-[#6B4632] border border-[rgba(74,52,40,0.12)] shadow-sm flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-[#B97845]" />
                    <span>{item.tag}</span>
                  </div>
                )}

                {/* Price Pill */}
                <div className="absolute bottom-3 right-3 px-3 py-1 bg-[#4A3428]/90 backdrop-blur-md rounded-full text-xs font-syne font-bold text-[#F7F2E8] shadow-sm">
                  ${item.price.toFixed(2)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-sora font-semibold tracking-wider text-[#806B5D] uppercase">
                    <span>{item.category}</span>
                    {item.calories && <span>{item.calories}</span>}
                  </div>

                  <h3 className="font-syne font-bold text-lg text-[#4A3428] group-hover:text-[#B97845] transition-colors leading-snug line-clamp-1">
                    {item.name}
                  </h3>

                  <p className="text-xs text-[#806B5D] font-sora line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Coffee Pairing Suggestion */}
                <div className="p-2.5 bg-[#F7F2E8] rounded-xl border border-[rgba(74,52,40,0.08)] flex items-start gap-2">
                  <Coffee className="w-3.5 h-3.5 text-[#B97845] shrink-0 mt-0.5" />
                  <div className="text-[10px] font-sora text-[#6B4632] leading-tight">
                    <span className="font-semibold text-[#4A3428]">Recommended Pair: </span>
                    <span>{item.pairingCoffee}</span>
                  </div>
                </div>

                {/* Action & Add to Cart */}
                <div className="pt-2 flex items-center justify-between border-t border-[rgba(74,52,40,0.08)]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDetailItem(item);
                    }}
                    className="text-[10.5px] font-sora font-semibold text-[#806B5D] hover:text-[#4A3428] transition-colors inline-flex items-center gap-1 focus:outline-none"
                  >
                    <span>Ingredients</span>
                    <Info className="w-3 h-3" />
                  </button>

                  <button
                    id={`add-eatery-${item.id}`}
                    onClick={(e) => handleQuickAdd(item, e)}
                    className={`relative px-4 py-2 rounded-full font-sora text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 ${
                      isJustAdded
                        ? 'bg-[#7A856F] text-[#F7F2E8] scale-105 ring-2 ring-[#7A856F]/40'
                        : 'bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] hover:scale-105'
                    }`}
                    aria-label={`Add ${item.name} to cart`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 animate-scaleIn" />
                        <span>ADDED</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>ADD</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Item Detail Modal */}
      {activeDetailItem && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveDetailItem(null)}
        >
          <div
            className="relative w-full max-w-lg bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 w-full bg-[#EDE3D2]">
              <img
                src={activeDetailItem.image}
                alt={activeDetailItem.name}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop';
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A3428]/70 via-transparent to-transparent" />
              <button
                onClick={() => setActiveDetailItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#F7F2E8]/90 hover:bg-[#F7F2E8] text-[#4A3428] border border-[rgba(74,52,40,0.14)] transition-all cursor-pointer"
                aria-label="Close details"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[10px] font-sora font-semibold tracking-wider text-[#F7F2E8]/80 uppercase block mb-1">
                  {activeDetailItem.category}
                </span>
                <h3 className="font-syne font-bold text-2xl text-[#F7F2E8] leading-tight">
                  {activeDetailItem.name}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm font-sora text-[#6B4632] leading-relaxed">
                {activeDetailItem.description}
              </p>

              {/* Ingredients List */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-sora font-bold uppercase tracking-wider text-[#806B5D]">
                  Fresh Ingredients & Sourcing:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeDetailItem.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-[#EDE3D2] rounded-lg text-xs font-sora text-[#4A3428] border border-[rgba(74,52,40,0.1)]"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dietary Tags */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-sora font-bold uppercase tracking-wider text-[#806B5D]">
                  Dietary Notes:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeDetailItem.dietary.map((d, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 bg-[#7A856F]/15 text-[#7A856F] rounded-full text-[10px] font-sora font-semibold uppercase tracking-wider"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* Coffee Pairing */}
              <div className="p-4 bg-[#EDE3D2]/70 rounded-2xl border border-[rgba(74,52,40,0.12)] flex items-start gap-3">
                <Coffee className="w-5 h-5 text-[#B97845] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-syne font-bold text-[#4A3428]">
                    Master Roaster Pairing
                  </div>
                  <div className="text-xs font-sora text-[#806B5D] mt-0.5">
                    {activeDetailItem.pairingCoffee}
                  </div>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <div className="font-syne font-bold text-2xl text-[#4A3428]">
                  ${activeDetailItem.price.toFixed(2)}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onAddEateryItem(activeDetailItem);
                      setActiveDetailItem(null);
                    }}
                    className="px-6 py-3 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora font-semibold text-xs tracking-wider uppercase rounded-full shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>ADD TO BAG</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
