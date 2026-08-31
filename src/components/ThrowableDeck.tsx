import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Sparkles, ArrowLeft, ArrowRight, ShoppingBag, Info, Check, Play, Pause } from 'lucide-react';
import { Product } from '../types';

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
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [cycleProgress, setCycleProgress] = useState(0);

  const deckRef = useRef<HTMLDivElement>(null);
  const startPosRef = useRef({ x: 0, y: 0 });
  const isThrowingRef = useRef(isThrowing);
  isThrowingRef.current = isThrowing;

  useEffect(() => {
    if (products.length > 0) {
      setDeckList(products);
    }
  }, [products]);

  // STACK POSITIONS:
  // Position 0: Top card (active)
  // Position 1: Underneath card
  // Position 2: Third card
  // Position 3: Deepest visible card
  const STACK_STYLES = [
    { rotate: -1.2, scale: 1.0, translateY: 0, zIndex: 10, opacity: 1 },
    { rotate: 2.4, scale: 0.95, translateY: 12, zIndex: 9, opacity: 0.88 },
    { rotate: -2.8, scale: 0.90, translateY: 24, zIndex: 8, opacity: 0.74 },
    { rotate: 1.6, scale: 0.85, translateY: 36, zIndex: 7, opacity: 0.58 },
    { rotate: 0.0, scale: 0.80, translateY: 48, zIndex: 6, opacity: 0.0 }
  ];

  // Throw active card left or right with continuous smooth stacking promotion
  const throwCard = useCallback(
    (direction: 'left' | 'right') => {
      if (deckList.length <= 1 || isThrowingRef.current) return;
      setIsThrowing(direction);
      setCycleProgress(0);

      // Duration matches CSS transition exactly (400ms)
      setTimeout(() => {
        setDeckList(prev => {
          if (prev.length <= 1) return prev;
          if (direction === 'right') {
            const [top, ...rest] = prev;
            return [...rest, top];
          } else {
            const last = prev[prev.length - 1];
            const rest = prev.slice(0, prev.length - 1);
            return [last, ...rest];
          }
        });
        setCurrentIndex(prev =>
          direction === 'right'
            ? (prev + 1) % products.length
            : (prev - 1 + products.length) % products.length
        );
        setIsThrowing(null);
        setDragOffset({ x: 0, y: 0 });
      }, 400);
    },
    [deckList.length, products.length]
  );

  // Infinite Auto-Cycle Timer (Cycles one-by-one continuously)
  useEffect(() => {
    if (!isAutoPlaying || isHovered || isDragging || isThrowing || deckList.length <= 1) {
      return;
    }

    const intervalTime = 4200; // 4.2s per card
    const stepTime = 100;
    const progressStep = (stepTime / intervalTime) * 100;

    const progressTimer = setInterval(() => {
      setCycleProgress(prev => {
        if (prev >= 100) {
          throwCard('right');
          return 0;
        }
        return prev + progressStep;
      });
    }, stepTime);

    return () => clearInterval(progressTimer);
  }, [isAutoPlaying, isHovered, isDragging, isThrowing, deckList.length, throwCard]);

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
    if (e.button !== 0 || isThrowing) return;
    setIsDragging(true);
    startPosRef.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isThrowing) return;
    const deltaX = e.clientX - startPosRef.current.x;
    const deltaY = e.clientY - startPosRef.current.y;
    setDragOffset({ x: deltaX, y: deltaY * 0.2 });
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
    const threshold = deckWidth * 0.15; // 15% threshold

    if (dragOffset.x > threshold) {
      throwCard('right');
    } else if (dragOffset.x < -threshold) {
      throwCard('left');
    } else {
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

  // Calculate drag progress (0 to 1)
  const dragRatio = Math.min(1, Math.abs(dragOffset.x) / 180);

  return (
    <div
      className="w-full flex flex-col items-center select-none"
      id="throwable-card-deck-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Physical Stack Card Stage */}
      <div
        id="throwable-coffee-deck"
        ref={deckRef}
        tabIndex={0}
        role="region"
        aria-label="Interactive coffee cards deck. Auto-cycles continuously one by one. Drag or use arrow keys."
        onKeyDown={handleKeyDown}
        className="relative w-full max-w-[360px] sm:max-w-[390px] h-[520px] sm:h-[540px] cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-[#B97845]/40 rounded-2xl"
        style={{ touchAction: 'pan-y' }}
      >
        {deckList.slice(0, 5).map((product, idx) => {
          const isTop = idx === 0;
          let targetStackIdx = idx;

          // When the top card is being thrown, every subordinate card smoothly ascends 1 slot
          if (isThrowing) {
            if (idx > 0) {
              targetStackIdx = idx - 1;
            }
          }

          const currentConfig = STACK_STYLES[idx] || STACK_STYLES[STACK_STYLES.length - 1];
          const targetConfig = STACK_STYLES[targetStackIdx] || STACK_STYLES[STACK_STYLES.length - 1];

          let transform = '';
          let transition = isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.2, 0.95, 0.35, 1), opacity 0.4s ease-out';
          let opacity = targetConfig.opacity;
          let zIndex = isTop ? 20 : targetConfig.zIndex;

          if (isTop) {
            if (isThrowing === 'right') {
              transform = 'translate3d(135%, -20px, 0) rotate(22deg) scale(1.05)';
              opacity = 0;
            } else if (isThrowing === 'left') {
              transform = 'translate3d(-135%, -20px, 0) rotate(-22deg) scale(1.05)';
              opacity = 0;
            } else if (isDragging) {
              const dragRotate = dragOffset.x * 0.07;
              transform = `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${dragRotate}deg) scale(1.02)`;
              opacity = 1;
            } else {
              transform = `translate3d(0, 0, 0) rotate(${currentConfig.rotate}deg) scale(${currentConfig.scale})`;
              opacity = 1;
            }
          } else {
            if (isThrowing) {
              // Subordinate card promoting to next slot during throw
              transform = `translate3d(0, ${targetConfig.translateY}px, 0) rotate(${targetConfig.rotate}deg) scale(${targetConfig.scale})`;
              opacity = targetConfig.opacity;
            } else if (isDragging && idx === 1) {
              // Subtle scale-up preview as user drags the top card
              const interpolatedY = currentConfig.translateY - dragRatio * (currentConfig.translateY - STACK_STYLES[0].translateY);
              const interpolatedScale = currentConfig.scale + dragRatio * (STACK_STYLES[0].scale - currentConfig.scale);
              const interpolatedRotate = currentConfig.rotate + dragRatio * (STACK_STYLES[0].rotate - currentConfig.rotate);
              transform = `translate3d(0, ${interpolatedY}px, 0) rotate(${interpolatedRotate}deg) scale(${interpolatedScale})`;
              opacity = currentConfig.opacity + dragRatio * (1 - currentConfig.opacity);
            } else {
              transform = `translate3d(0, ${currentConfig.translateY}px, 0) rotate(${currentConfig.rotate}deg) scale(${currentConfig.scale})`;
              opacity = currentConfig.opacity;
            }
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
                isTop ? 'deck-card-shadow-active' : 'pointer-events-none'
              }`}
              style={{
                zIndex,
                transform,
                transition,
                opacity,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden'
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
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
                  }}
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
                    className="p-2 rounded-full bg-[#F7F2E8] hover:bg-[#EDE3D2] border border-[rgba(74,52,40,0.18)] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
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
        {/* Infinite Cycle Status & Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAutoPlaying(prev => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EDE3D2] hover:bg-[#F7F2E8] border border-[rgba(74,52,40,0.14)] text-[10px] font-sora font-semibold uppercase tracking-[0.14em] text-[#6B4632] transition-colors cursor-pointer"
            title={isAutoPlaying ? "Pause infinite movement" : "Resume infinite movement"}
          >
            {isAutoPlaying ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-[#B97845] animate-pulse" />
                <Pause className="w-2.5 h-2.5" />
                <span>AUTO-PLAYING</span>
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-[#A39486]" />
                <Play className="w-2.5 h-2.5" />
                <span>PAUSED</span>
              </>
            )}
          </button>

          {isAutoPlaying && !isHovered && (
            <div className="w-12 h-1 bg-[rgba(74,52,40,0.12)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#B97845] transition-all duration-100 ease-linear rounded-full"
                style={{ width: `${cycleProgress}%` }}
              />
            </div>
          )}
        </div>

        {/* Progress Dots & Throw Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => throwCard('left')}
            className="p-1.5 rounded-full bg-[#EDE3D2] hover:bg-[#F7F2E8] border border-[rgba(74,52,40,0.14)] text-[#4A3428] hover:text-[#B97845] transition-colors cursor-pointer"
            aria-label="Previous card"
            title="Previous card"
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
            title="Next card"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
