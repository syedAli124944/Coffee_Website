import React, { useEffect, useState, useRef } from 'react';
import { ChevronDown, Sparkles, Coffee, Utensils, ChevronLeft, ChevronRight } from 'lucide-react';

interface PortalHeroProps {
  onExploreClick: () => void;
  onStoryClick: () => void;
}

interface HeroSlide {
  id: string;
  image: string;
  title: string;
  category: string;
  caption: string;
  pairing?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-pourover',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop',
    title: 'Artisan Pour Over',
    category: 'ROASTERY CRAFT',
    caption: 'Single-origin Ethiopia Yirgacheffe extraction with floral clarity'
  },
  {
    id: 'slide-fig-brioche',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=2000&auto=format&fit=crop',
    title: 'Whipped Ricotta & Fig Brioche',
    category: 'MORNING EATERY',
    caption: 'Griddled brioche with lemon zest ricotta & raw wildflower honey',
    pairing: 'Pairs with Floral Pour Over'
  },
  {
    id: 'slide-cardamom-knot',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2000&auto=format&fit=crop',
    title: 'Cardamom & Brown Butter Knot',
    category: 'MORNING BAKERY',
    caption: 'Hand-braided Scandinavian knots with green cardamom & pearl sugar',
    pairing: 'Pairs with Velvet Flat White'
  },
  {
    id: 'slide-souffle-pancake',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=2000&auto=format&fit=crop',
    title: 'Fluffy Soufflé Pancakes',
    category: 'MORNING EATERY',
    caption: 'Airy soufflé stack with espresso honeycomb butter & wild berries',
    pairing: 'Pairs with Guatemala Chemex'
  },
  {
    id: 'slide-pastry-coffee',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2000&auto=format&fit=crop',
    title: 'Flaky Croissants & Espresso',
    category: 'PARISIAN MORNING',
    caption: 'Cultured butter laminations baked golden every morning at 6:30 AM',
    pairing: 'Pairs with Ritual Double Shot'
  },
  {
    id: 'slide-avocado-tartine',
    image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?q=80&w=2000&auto=format&fit=crop',
    title: 'Avocado & Truffle Sourdough',
    category: 'SAVORY EATERY',
    caption: 'Slow-fermented country sourdough with Hass avocado & truffle essence',
    pairing: 'Pairs with Iced Geisha'
  }
];

export const PortalHero: React.FC<PortalHeroProps> = ({ onExploreClick, onStoryClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // 3-Second Automatic Carousel Timer
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    // Check reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handleMediaChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleMediaChange);

    let rafId: number | null = null;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const currentScrollY = window.scrollY || window.pageYOffset || 0;
      if (currentScrollY <= 2) {
        if (rafId) cancelAnimationFrame(rafId);
        setScrollProgress(0);
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = rect.top;
      const containerHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Scroll progress from top of container to its end
      const totalScrollable = containerHeight - windowHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -containerTop;
      const progress = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollProgress(progress);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      mediaQuery.removeEventListener('change', handleMediaChange);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Compute animated style properties based on scroll progress (0 to 1)
  const effectiveProgress = prefersReducedMotion ? 1 : scrollProgress;

  // Panels travel completely off screen (100% width travel)
  const leftPanelTranslateX = -effectiveProgress * 105; // 0% -> -105%
  const rightPanelTranslateX = effectiveProgress * 105; // 0% -> 105%

  // Image scale settles from overscale (1.14) to normal (1.0)
  const imageScale = 1.14 - effectiveProgress * 0.14;

  // Wordmark animation: grows, letter-spacing tightens, words slide outward with doors and smoothly fade out as portal opens
  const wordmarkScale = 1 + effectiveProgress * 0.15; // 1.0 -> 1.15
  const letterSpacing = -0.01 - effectiveProgress * 0.03; // -0.01em -> -0.04em
  const leftWordTranslateX = -effectiveProgress * 55; // in vw
  const rightWordTranslateX = effectiveProgress * 55; // in vw
  const wordmarkOpacity = Math.max(1 - effectiveProgress * 2.8, 0);

  // Accent dots movement & fade
  const dot1TranslateX = -effectiveProgress * 220;
  const dot1TranslateY = -effectiveProgress * 40;
  const dot2TranslateX = effectiveProgress * 220;
  const dot2TranslateY = effectiveProgress * 40;
  const dotOpacity = Math.max(1 - effectiveProgress * 2.8, 0);

  // Center hint opacity
  const centerHintOpacity = Math.max(1 - effectiveProgress * 3.5, 0);
  const revealedContentOpacity = Math.min(Math.max((effectiveProgress - 0.45) * 2.2, 0), 1);

  const activeSlide = HERO_SLIDES[currentSlideIndex];

  return (
    <section
      id="portal-hero"
      ref={containerRef}
      className="relative w-full h-[250vh] bg-[#F7F2E8]"
      aria-label="BREW Portal Hero Section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
    >
      {/* Sticky Full-Height Viewport Stage */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden isolate select-none flex items-center justify-center pointer-events-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* LAYER 1: Full-Bleed Auto-Cycling Image Carousel (Changes every 3s, pauses on cursor hover) */}
        <div
          id="hero-background-image-container"
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentSlideIndex;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-center will-change-transform"
                  style={{
                    transform: `scale(${imageScale * (isActive ? 1.02 : 1)})`,
                    transformOrigin: 'center center'
                  }}
                />
              </div>
            );
          })}

          {/* LAYER 2: Warm Ambient Tint Overlay */}
          <div className="absolute inset-0 bg-[#4A3428]/25 mix-blend-multiply pointer-events-none" />

          {/* LAYER 3: Eye-Catching Multi-Stage Bottom & Top Gradient Opacity Depth */}
          {/* Top soft atmospheric mist */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#F7F2E8]/60 via-[#F7F2E8]/20 to-transparent pointer-events-none" />

          {/* Bottom rich dramatic opacity gradient that enhances typography and depth */}
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#2C1810]/90 via-[#3D2317]/65 via-35% via-[#4A3428]/35 to-transparent pointer-events-none" />
          
          {/* Radial center glow vignette for photographic framing */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(44,24,16,0.55)_100%)] pointer-events-none" />
        </div>

        {/* Carousel Control Bar & Pill (Always visible, enriched when portal opens) */}
        <div
          id="hero-carousel-pill"
          className="absolute top-28 sm:top-24 left-1/2 -translate-x-1/2 z-25 flex items-center gap-2 px-3.5 py-1.5 bg-[#F7F2E8]/90 hover:bg-[#F7F2E8] backdrop-blur-md rounded-full border border-[rgba(74,52,40,0.18)] shadow-md transition-all duration-300 pointer-events-auto cursor-pointer"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex items-center gap-1.5">
            {activeSlide.category.includes('EATERY') || activeSlide.category.includes('BAKERY') ? (
              <Utensils className="w-3.5 h-3.5 text-[#B97845]" />
            ) : (
              <Coffee className="w-3.5 h-3.5 text-[#B97845]" />
            )}
            <span className="text-[10px] font-sora font-bold text-[#6B4632] uppercase tracking-wider">
              {activeSlide.category}
            </span>
          </div>

          <span className="text-[10px] text-[#A39486]">•</span>

          <span className="text-[11px] font-sora font-semibold text-[#4A3428] truncate max-w-[160px] sm:max-w-[240px]">
            {activeSlide.title}
          </span>

          {/* Pause Status Indicator */}
          {isPaused && (
            <span className="px-1.5 py-0.5 rounded text-[9px] font-sora font-bold uppercase tracking-wider bg-[#B97845]/15 text-[#B97845] animate-pulse">
              PAUSED
            </span>
          )}

          {/* Slide Indicator Dots with 3-Second Active Pulse */}
          <div className="flex items-center gap-1 ml-1 pl-2 border-l border-[rgba(74,52,40,0.15)]">
            {HERO_SLIDES.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentSlideIndex(dotIdx);
                }}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  dotIdx === currentSlideIndex
                    ? 'w-4 h-1.5 bg-[#B97845]'
                    : 'w-1.5 h-1.5 bg-[#4A3428]/30 hover:bg-[#4A3428]/60'
                }`}
                title={`Go to slide ${dotIdx + 1}`}
                aria-label={`Slide ${dotIdx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* LAYER 4: LEFT CREAM PANEL */}
        <div
          id="hero-left-panel"
          className="absolute top-0 left-0 bottom-0 w-[52%] bg-[#F7F2E8] border-r border-[rgba(74,52,40,0.12)] z-10 will-change-transform shadow-[12px_0_32px_rgba(74,52,40,0.06)]"
          style={{
            transform: `translateX(${leftPanelTranslateX}%)`
          }}
        >
          {/* Subtle paper grain / pattern accent */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#4A3428_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-sora tracking-[0.25em] text-[#A39486] uppercase rotate-90 origin-right hidden md:block">
            ORIGIN / CRAFT
          </div>
        </div>

        {/* LAYER 5: RIGHT CREAM PANEL */}
        <div
          id="hero-right-panel"
          className="absolute top-0 right-0 bottom-0 w-[52%] bg-[#EDE3D2] border-l border-[rgba(74,52,40,0.12)] z-10 will-change-transform shadow-[-12px_0_32px_rgba(74,52,40,0.06)]"
          style={{
            transform: `translateX(${rightPanelTranslateX}%)`
          }}
        >
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#4A3428_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[10px] font-sora tracking-[0.25em] text-[#A39486] uppercase -rotate-90 origin-left hidden md:block">
            RITUAL / EATERY
          </div>
        </div>

        {/* LAYER 6: SUBTLE EDITORIAL ACCENT DOTS */}
        <div
          id="hero-accent-dot-caramel"
          className="absolute z-20 w-2.5 h-2.5 rounded-full bg-[#B97845] pointer-events-none will-change-transform"
          style={{
            transform: `translate(${dot1TranslateX}px, ${dot1TranslateY}px)`,
            opacity: dotOpacity
          }}
          title="Caramel Accent"
        />
        <div
          id="hero-accent-dot-sage"
          className="absolute z-20 w-2.5 h-2.5 rounded-full bg-[#7A856F] pointer-events-none will-change-transform"
          style={{
            transform: `translate(${dot2TranslateX}px, ${dot2TranslateY}px)`,
            opacity: dotOpacity
          }}
          title="Sage Accent"
        />

        {/* LAYER 7: MAIN SPLIT WORDMARK */}
        <div
          id="hero-wordmark-container"
          className="relative z-20 flex items-center justify-center gap-4 sm:gap-8 px-4 pointer-events-none will-change-transform"
          style={{
            transform: `scale(${wordmarkScale})`,
            letterSpacing: `${letterSpacing}em`,
            opacity: wordmarkOpacity,
            visibility: wordmarkOpacity <= 0.01 ? 'hidden' : 'visible'
          }}
        >
          {/* Left Span: BREW */}
          <span
            id="hero-wordmark-left"
            className="font-syne font-extrabold text-[clamp(44px,8.5vw,112px)] leading-none text-[#4A3428] uppercase drop-shadow-[0_2px_12px_rgba(247,242,232,0.8)] will-change-transform"
            style={{
              transform: `translateX(${leftWordTranslateX}vw)`
            }}
          >
            BREW
          </span>

          {/* Right Span: BETTER */}
          <span
            id="hero-wordmark-right"
            className="font-syne font-extrabold text-[clamp(44px,8.5vw,112px)] leading-none text-[#6B4632] uppercase drop-shadow-[0_2px_12px_rgba(247,242,232,0.8)] will-change-transform"
            style={{
              transform: `translateX(${rightWordTranslateX}vw)`
            }}
          >
            BETTER
            <span className="text-[#B97845]">.</span>
          </span>
        </div>

        {/* REVEALED IN-IMAGE HEADLINE & QUICK ACTIONS (Fades in as portal opens) */}
        <div
          id="hero-revealed-actions"
          className="absolute z-20 bottom-14 sm:bottom-16 max-w-xl text-center px-4 transition-opacity duration-300 pointer-events-auto flex flex-col items-center gap-3.5"
          style={{
            opacity: revealedContentOpacity,
            transform: `translateY(${(1 - revealedContentOpacity) * 20}px)`
          }}
        >
          {/* Active Carousel Featured Highlight Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#F7F2E8]/95 backdrop-blur-md rounded-full border border-[rgba(74,52,40,0.18)] shadow-md text-[11px] font-sora font-semibold text-[#6B4632] transition-all duration-300">
            <Sparkles className="w-3.5 h-3.5 text-[#B97845]" />
            <span className="font-bold text-[#4A3428]">{activeSlide.title}</span>
            {activeSlide.pairing && (
              <span className="text-[10px] text-[#806B5D] hidden sm:inline">• {activeSlide.pairing}</span>
            )}
          </div>

          <p className="text-[13.5px] sm:text-[15.5px] text-[#F7F2E8] font-sora font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(74,52,40,0.9)] max-w-lg">
            {activeSlide.caption}
          </p>

          {/* Quick Carousel Controls */}
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={() => setCurrentSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="w-8 h-8 rounded-full bg-[#F7F2E8]/90 hover:bg-[#F7F2E8] text-[#4A3428] flex items-center justify-center border border-[rgba(74,52,40,0.15)] shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreClick}
              className="px-5 sm:px-6 py-2.5 bg-[#F7F2E8] hover:bg-[#EDE3D2] text-[#4A3428] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full border border-[rgba(74,52,40,0.18)] shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              EXPLORE COFFEES
            </button>

            <button
              onClick={onStoryClick}
              className="px-4 sm:px-5 py-2.5 bg-[#4A3428]/85 hover:bg-[#4A3428] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full border border-[rgba(247,242,232,0.3)] backdrop-blur-sm shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              OUR STORY
            </button>

            <button
              onClick={() => setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="w-8 h-8 rounded-full bg-[#F7F2E8]/90 hover:bg-[#F7F2E8] text-[#4A3428] flex items-center justify-center border border-[rgba(74,52,40,0.15)] shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* LAYER 8: CORNER METADATA (Sora Font, Elegant & Understated) */}
        <div className="absolute top-20 left-6 sm:left-10 z-20 text-[10.5px] sm:text-[11px] font-sora font-semibold uppercase tracking-[0.16em] text-[#806B5D] bg-[#F7F2E8]/70 px-2.5 py-1 rounded backdrop-blur-sm border border-[rgba(74,52,40,0.08)]">
          SPECIALTY COFFEE & EATERY
        </div>

        <div className="absolute top-20 right-6 sm:right-10 z-20 text-[10.5px] sm:text-[11px] font-sora font-semibold uppercase tracking-[0.16em] text-[#806B5D] bg-[#F7F2E8]/70 px-2.5 py-1 rounded backdrop-blur-sm border border-[rgba(74,52,40,0.08)]">
          EST. 2022
        </div>

        <div className="absolute bottom-8 left-6 sm:left-10 z-20 hidden sm:block text-[10.5px] font-sora font-semibold uppercase tracking-[0.16em] text-[#806B5D] bg-[#F7F2E8]/70 px-2.5 py-1 rounded backdrop-blur-sm border border-[rgba(74,52,40,0.08)]">
          SMALL BATCH / BAKED FRESH DAILY
        </div>

        {/* Scroll Instruction / Hint at Bottom */}
        <div
          id="hero-scroll-hint"
          className="absolute bottom-8 right-6 sm:right-10 z-20 flex items-center gap-2 text-[10px] sm:text-[10.5px] font-sora font-semibold tracking-[0.18em] uppercase text-[#806B5D] transition-opacity duration-300"
          style={{ opacity: centerHintOpacity }}
        >
          <span>SCROLL TO UNVEIL PORTAL</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#B97845]" />
        </div>
      </div>
    </section>
  );
};

