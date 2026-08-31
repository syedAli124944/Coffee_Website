import React, { useState, useMemo, useEffect } from 'react';
import { X, Search, Filter, ShoppingBag, ArrowRight, Sparkles, SlidersHorizontal, AlertCircle, RefreshCw, Check } from 'lucide-react';
import { Product, Cart } from '../types';

interface ProductCatalogModalProps {
  products: Product[];
  isOpen: boolean;
  cart?: Cart | null;
  onClose: () => void;
  onOpenCart?: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCatalogModal: React.FC<ProductCatalogModalProps> = ({
  products,
  isOpen,
  cart,
  onClose,
  onOpenCart,
  onSelectProduct,
  onAddToCart
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoast, setSelectedRoast] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [addedItemMap, setAddedItemMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const totalCartCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const roastOptions = ['ALL', 'Light', 'Light-Medium', 'Medium', 'Medium-Dark'];

  // Calculate count for each roast category given the current search query
  const roastCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: 0 };
    roastOptions.forEach(roast => {
      counts[roast] = 0;
    });

    products.forEach(p => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.tastingNotes.some(t => t.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q) ||
        p.recommendedBrew.toLowerCase().includes(q);

      if (matchesSearch) {
        counts['ALL'] += 1;
        if (counts[p.roastLevel] !== undefined) {
          counts[p.roastLevel] += 1;
        }
      }
    });

    return counts;
  }, [products, searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return products
      .filter(p => {
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.region.toLowerCase().includes(q) ||
          p.tastingNotes.some(t => t.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q) ||
          p.recommendedBrew.toLowerCase().includes(q);

        const matchesRoast = selectedRoast === 'ALL' || p.roastLevel === selectedRoast;
        return matchesSearch && matchesRoast;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
        if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
        return 0;
      });
  }, [products, searchQuery, selectedRoast, sortBy]);

  const handleCardAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedItemMap(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemMap(prev => ({ ...prev, [product.id]: false }));
    }, 1600);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedRoast('ALL');
  };

  if (!isOpen) return null;

  return (
    <div
      id="product-catalog-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 lg:p-8 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-4 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar with Prominent Cart Notification & Close Button */}
        <div className="px-5 sm:px-8 py-4 sm:py-5 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/70 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B97845]" />
              <span>ROASTERY SELECTIONS</span>
            </div>
            <h2 className="font-syne font-bold text-xl sm:text-3xl text-[#4A3428] tracking-tight">
              COFFEE CATALOGUE
            </h2>
          </div>

          {/* Right Action: Visible Cart Icon with Big Notification Mark & Close Button */}
          <div className="flex items-center gap-3">
            {/* Cart Button in Modal */}
            <button
              id="catalog-header-cart-btn"
              onClick={() => {
                if (onOpenCart) {
                  onClose();
                  onOpenCart();
                }
              }}
              className="relative flex items-center gap-2.5 px-3.5 sm:px-4 py-2 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] rounded-full border border-[rgba(247,242,232,0.2)] shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
              title="View Cart Drawer"
              aria-label={`View Cart with ${totalCartCount} items`}
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-[#F7F2E8]" />
                {/* Big Notification Mark / Badge */}
                {totalCartCount > 0 && (
                  <span
                    id="catalog-cart-notification-badge"
                    className="absolute -top-2.5 -right-2.5 min-w-[20px] h-5 px-1 bg-[#B97845] text-white font-sora font-extrabold text-[11px] rounded-full flex items-center justify-center ring-2 ring-[#EDE3D2] shadow-md animate-bounce"
                  >
                    {totalCartCount}
                  </span>
                )}
              </div>

              <span className="text-xs font-sora font-bold tracking-wider uppercase hidden xs:inline">
                CART ({totalCartCount})
              </span>

              {totalCartCount > 0 && cart?.subtotal && (
                <span className="hidden sm:inline text-xs font-syne font-bold text-[#EDE3D2] border-l border-[rgba(247,242,232,0.3)] pl-2">
                  ${cart.subtotal.toFixed(2)}
                </span>
              )}
            </button>

            {/* Close Modal Button */}
            <button
              id="close-catalog-modal-btn"
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-full bg-[#F7F2E8] hover:bg-[#EDE3D2] text-[#4A3428] border border-[rgba(74,52,40,0.14)] transition-all hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
              aria-label="Close catalog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 sm:p-5 border-b border-[rgba(74,52,40,0.1)] bg-[#F7F2E8] flex flex-col md:flex-row gap-3.5 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A39486]" />
            <input
              type="text"
              placeholder="Search origin, notes, brew method..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-full text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845] placeholder:text-[#A39486] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#A39486] hover:text-[#4A3428] font-bold"
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Roast Filter Pills with Live Item Counts */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-start sm:justify-center">
            {roastOptions.map((roast) => {
              const count = roastCounts[roast] || 0;
              const isSelected = selectedRoast === roast;

              return (
                <button
                  key={roast}
                  onClick={() => setSelectedRoast(roast)}
                  className={`px-3 py-1.5 rounded-full text-[10.5px] font-sora font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#4A3428] text-[#F7F2E8] shadow-sm scale-105'
                      : 'bg-[#EDE3D2]/80 hover:bg-[#EDE3D2] text-[#6B4632] border border-[rgba(74,52,40,0.1)]'
                  }`}
                >
                  <span>{roast}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                      isSelected
                        ? 'bg-[#B97845] text-[#F7F2E8]'
                        : 'bg-[#F7F2E8] text-[#806B5D]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort By Select */}
          <div className="flex items-center gap-2 self-end md:self-center">
            <span className="text-[10px] font-sora uppercase font-semibold text-[#A39486]">SORT:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-lg text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845] cursor-pointer"
            >
              <option value="featured">Featured Roasts</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid or Empty Search State */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1">
          {filteredProducts.length === 0 ? (
            /* Item Not Available State */
            <div className="py-16 px-6 text-center max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EDE3D2] border border-[rgba(74,52,40,0.14)] flex items-center justify-center mx-auto text-[#B97845]">
                <AlertCircle className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-syne font-bold text-2xl text-[#4A3428]">
                  Item not available
                </h3>
                <p className="text-xs sm:text-sm font-sora text-[#806B5D] leading-relaxed">
                  No coffees found matching <span className="font-bold text-[#4A3428]">"{searchQuery}"</span>
                  {selectedRoast !== 'ALL' && (
                    <span> in the <span className="font-bold text-[#4A3428]">{selectedRoast}</span> roast category</span>
                  )}.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 rounded-full bg-[#EDE3D2] hover:bg-[#EDE3D2]/80 text-[#4A3428] text-xs font-sora font-semibold uppercase tracking-wider border border-[rgba(74,52,40,0.16)] transition-all cursor-pointer"
                  >
                    Clear Search
                  </button>
                )}
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2 rounded-full bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] text-xs font-sora font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>View All Coffees</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const isJustAdded = addedItemMap[product.id];

                return (
                  <div
                    key={product.id}
                    onClick={() => onSelectProduct(product)}
                    className="group bg-[#EDE3D2]/60 hover:bg-[#EDE3D2] rounded-2xl border border-[rgba(74,52,40,0.14)] p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer deck-card-shadow hover:scale-[1.02] hover:shadow-lg relative"
                  >
                    <div>
                      {/* Image Stage */}
                      <div className="relative w-full h-44 rounded-xl overflow-hidden mb-4 bg-[#F7F2E8]">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
                          }}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-[#F7F2E8]/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-[9.5px] font-sora font-semibold uppercase text-[#6B4632] border border-[rgba(74,52,40,0.1)]">
                          {product.roastLevel}
                        </div>

                        {/* Added Toast Badge on Card */}
                        {isJustAdded && (
                          <div className="absolute inset-0 bg-[#4A3428]/70 backdrop-blur-sm flex items-center justify-center animate-fadeIn">
                            <div className="px-3.5 py-1.5 rounded-full bg-[#7A856F] text-[#F7F2E8] text-xs font-sora font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg animate-scaleIn">
                              <Check className="w-4 h-4" />
                              <span>Added to Bag!</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-sora font-semibold tracking-wider text-[#806B5D] uppercase">
                          {product.origin.split(',')[0]}
                        </div>
                        <h3 className="font-syne font-bold text-lg text-[#4A3428] group-hover:text-[#B97845] transition-colors leading-tight">
                          {product.name}
                        </h3>
                        <p className="text-xs font-sora text-[#806B5D] line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="pt-4 mt-3 border-t border-[rgba(74,52,40,0.1)] flex items-center justify-between">
                      <div>
                        <span className="text-[9.5px] font-sora text-[#A39486] uppercase block">
                          FROM
                        </span>
                        <span className="font-syne font-bold text-base text-[#4A3428]">
                          ${product.basePrice.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={(e) => handleCardAddToCart(product, e)}
                        className={`px-3.5 py-1.5 rounded-full text-[10.5px] font-sora font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer shadow-sm hover:scale-105 active:scale-95 ${
                          isJustAdded
                            ? 'bg-[#7A856F] text-[#F7F2E8]'
                            : 'bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8]'
                        }`}
                        aria-label={`Add ${product.name} to cart`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>ADDED</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3 h-3" />
                            <span>ADD</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
