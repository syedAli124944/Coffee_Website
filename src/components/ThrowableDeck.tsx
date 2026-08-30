import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Sparkles, ArrowLeft, ArrowRight, ShoppingBag, Info, Check } from 'lucide-react';
import { Product, Cart } from '../types';

interface ThrowableDeckProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ThrowableDeck: React.FC<ThrowableDeckProps> = ({
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const [deckList, setDeckList] = useState<Product[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isThrowing, setIsThrowing] = useState<'left' | 'right' | null>(null);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const deckRef = useRef<HTMLDivElement>(null);
  const startPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (products.length > 0) {
      setDeckList(products);
    }
  }, [products]);

  // Throw active card left or right
  const throwCard = useCallback(
    (direction: 'left' | 'right') => {
      if (deckList.length <= 1 || isThrowing) return;
      setIsThrowing(direction);

      setTimeout(() => {
        setDeckList(prev => {
          const [top, ...rest] = prev;
          return [...rest, top];
        });
        setCurrentIndex(prev => (prev + 1) % products.length);
        setIsThrowing(null);
        setDragOffset({ x: 0, y: 0 });
      }, 320);
    },
    [deckList.length, isThrowing, products.length]
  );

  // Keyboard navigation support
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      throwCard('right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      throwCard('left');
    }
  };

  // Pointer drag event handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only drag with primary pointer button
    if (e.button !== 0 || isThrowing) return;
    setIsDragging(true);
    startPosRef.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isThrowing) return;
    const deltaX = e.clientX - startPosRef.current.x;
    const deltaY = e.clientY - startPosRef.current.y;
    setDragOffset({ x: deltaX, y: deltaY * 0.25 });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isThrowing) return;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {
      // Ignore if not supported
    }

    const deckWidth = deckRef.current?.offsetWidth || 340;
    const threshold = deckWidth * 0.12; // 12% threshold

    if (dragOffset.x > threshold) {
      throwCard('right');
    } else if (dragOffset.x < -threshold) {
      throwCard('left');
    } else {
      // Snap back to resting position
      setDragOffset({ x: 0, y: 0 });
    }
  };

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnimationId(product.id);
    setTimeout(() => setAddedAnimationId(null), 1400);
  };

  if (deckList.length === 0) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-[#EDE3D2]/40 rounded-2xl border border-[rgba(74,52,40,0.1)]">
        <div className="text-center font-sora text-sm text-[#806B5D]">
          Loading fresh coffees...
        </div>
      </div>
    );
  }

  // Pre-calculated stacked offsets for visual physicality
  const STACK_STYLES = [
    { rotate: -1.5, scale: 1, translateY: 0, zIndex: 10 },
    { rotate: 2.2, scale: 0.96, translateY: 10, zIndex: 9 },
    { rotate: -2.5, scale: 0.92, translateY: 20, zIndex: 8 },
    { rotate: 1.8, scale: 0.88, translateY: 30, zIndex: 7 },
    { rotate: -1.0, scale: 0.84, translateY: 40, zIndex: 6 }
  ];

  return (
    <div className="w-full flex flex-col items-center select-none" id="throwable-card-deck-wrapper">
      {/* Physical Stack Card Stage */}
      <div
        id="throwable-coffee-deck"
        ref={deckRef}
        tabIndex={0}
        role="region"
        aria-label="Interactive coffee cards deck. Use left/right arrow keys or drag horizontally."
        onKeyDown={handleKeyDown}
        className="relative w-full max-w-[360px] sm:max-w-[390px] h-[520px] sm:h-[540px] cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-[#B97845]/40 rounded-2xl"
        style={{ touchAction: 'pan-y' }}
      >
        {deckList.slice(0, 4).map((product, idx) => {
          const isTop = idx === 0;
          const stack = STACK_STYLES[idx] || STACK_STYLES[STACK_STYLES.length - 1];

          let transform = '';
          let transition = isDragging ? 'none' : 'all 0.35s cubic-bezier(0.2, 0.9, 0.3, 1)';
          let opacity = 1 - idx * 0.12;

          if (isTop) {
            if (isThrowing === 'right') {
              transform = 'translate(140%, -20px) rotate(22deg) scale(1.05)';
              transition = 'transform 0.32s cubic-bezier(0.2, 1, 0.4, 1), opacity 0.32s ease-out';
              opacity = 0;
            } else if (isThrowing === 'left') {
              transform = 'translate(-140%, -20px) rotate(-22deg) scale(1.05)';
              transition = 'transform 0.32s cubic-bezier(0.2, 1, 0.4, 1), opacity 0.32s ease-out';
              opacity = 0;
            } else if (isDragging) {
              const dragRotate = dragOffset.x * 0.08;
              transform = `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${dragRotate}deg) scale(1.03)`;
            } else {
              transform = `translate(0px, 0px) rotate(${stack.rotate}deg) scale(${stack.scale})`;
            }
          } else {
            transform = `translate(0px, ${stack.translateY}px) rotate(${stack.rotate}deg) scale(${stack.scale})`;
          }

          return (
            <div
              key={product.id}
              id={`coffee-card-${product.slug}`}
              onPointerDown={isTop ? handlePointerDown : undefined}
              onPointerMove={isTop ? handlePointerMove : undefined}
              onPointerUp={isTop ? handlePointerUp : undefined}
              onPointerCancel={isTop ? handlePointerUp : undefined}
              onClick={() => isTop && onSelectProduct(product)}
              className={`absolute inset-0 w-full h-full rounded-2xl bg-[#EDE3D2] border border-[rgba(74,52,40,0.16)] overflow-hidden flex flex-col justify-between p-5 sm:p-6 deck-card-shadow will-change-transform ${
                isTop ? 'deck-card-shadow-active' : ''
              }`}
              style={{
                zIndex: stack.zIndex,
                transform,
                transition,
                opacity
              }}
            >
              {/* Card Header: Origin Tag & Roast Level */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 bg-[#F7F2E8] px-2.5 py-1 rounded-full border border-[rgba(74,52,40,0.12)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B97845]" />
                  <span className="text-[10px] font-sora font-semibold uppercase tracking-[0.14em] text-[#6B4632]">
                    {product.origin.split(',')[0]}
                  </span>
                </div>

                <span className="text-[10px] font-sora font-medium uppercase tracking-widest text-[#806B5D]">
                  {product.roastLevel} ROAST
                </span>
              </div>

              {/* Card Image Stage */}
              <div className="relative my-3 w-full h-44 sm:h-48 rounded-xl overflow-hidden bg-[#F7F2E8] border border-[rgba(74,52,40,0.1)]">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#4A3428]/5" />
                <div className="absolute bottom-2.5 left-2.5 bg-[#F7F2E8]/90 backdrop-blur-md px-2 py-0.5 rounded text-[9.5px] font-sora font-medium text-[#4A3428] border border-[rgba(74,52,40,0.1)]">
                  {product.altitude}
                </div>
              </div>

              {/* Card Content & Tasting Notes */}
              <div className="space-y-2">
                <h3 className="font-syne font-bold text-lg sm:text-xl text-[#4A3428] tracking-[-0.02em] leading-tight">
                  {product.name}
                </h3>

                <p className="text-[12px] font-sora text-[#806B5D] line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Tasting Notes Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {product.tastingNotes.slice(0, 3).map((note, nIdx) => (
                    <span
                      key={nIdx}
                      className="px-2 py-0.5 rounded bg-[#F7F2E8] text-[10px] font-sora text-[#6B4632] border border-[rgba(74,52,40,0.08)]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer: Price & Actions */}
              <div className="pt-3 border-t border-[rgba(74,52,40,0.1)] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-sora uppercase tracking-wider text-[#A39486] block">
                    FROM
                  </span>
                  <span className="font-syne font-bold text-base text-[#4A3428]">
                    ${product.basePrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className="p-2 rounded-full bg-[#F7F2E8] hover:bg-[#EDE3D2] border border-[rgba(74,52,40,0.18)] text-[#4A3428] transition-colors focus:outline-none"
                    title="View details"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-sora font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                      addedAnimationId === product.id
                        ? 'bg-[#7A856F] text-[#F7F2E8]'
                        : 'bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8]'
                    }`}
                  >
                    {addedAnimationId === product.id ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>ADDED</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3 h-3" />
                        <span>ADD TO BAG</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deck Controls & Pagination Bar */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between w-full max-w-[390px] gap-4 px-2">
        {/* Interaction Hint */}
        <div className="text-[10.5px] font-sora font-semibold uppercase tracking-[0.16em] text-[#806B5D] flex items-center gap-1.5">
          <span>DRAG OR USE ARROW KEYS</span>
        </div>

        {/* Progress Dots & Throw Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => throwCard('left')}
            className="p-1.5 rounded-full bg-[#EDE3D2] hover:bg-[#F7F2E8] border border-[rgba(74,52,40,0.14)] text-[#4A3428] hover:text-[#B97845] transition-colors cursor-pointer"
            aria-label="Previous card"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1.5">
            {products.map((p, i) => {
              const isActive = (currentIndex % products.length) === i;
              return (
                <span
                  key={p.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? 'w-5 bg-[#B97845]' : 'w-1.5 bg-[rgba(74,52,40,0.22)]'
                  }`}
                />
              );
            })}
          </div>

          <button
            onClick={() => throwCard('right')}
            className="p-1.5 rounded-full bg-[#EDE3D2] hover:bg-[#F7F2E8] border border-[rgba(74,52,40,0.14)] text-[#4A3428] hover:text-[#B97845] transition-colors cursor-pointer"
            aria-label="Next card"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
