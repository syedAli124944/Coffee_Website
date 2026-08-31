import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, Thermometer } from 'lucide-react';

export const ScrollCoffeeCup: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cupTransform, setCupTransform] = useState<{
    x: number;
    y: number;
    scale: number;
    rotate: number;
    opacity: number;
    isDocked: boolean;
  }>({
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    opacity: 1,
    isDocked: false
  });

  const [steamActive, setSteamActive] = useState(true);
  const [showTastingNote, setShowTastingNote] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const updateCupPosition = () => {
      const heroEl = document.getElementById('portal-hero');
      const targetDockEl = document.getElementById('our-coffee-cup-dock');
      const collectionSectionEl = document.getElementById('coffee-collection-section');

      if (!targetDockEl || !collectionSectionEl) return;

      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const currentScrollY = window.scrollY || window.pageYOffset || 0;

      // Start position: center of the hero viewport
      const startX = windowWidth / 2;
      const startY = windowHeight * 0.48;

      if (currentScrollY <= 2) {
        setScrollProgress(0);
        setCupTransform({
          x: startX,
          y: startY,
          scale: 1.15,
          rotate: 0,
          opacity: 1,
          isDocked: false
        });
        setShowTastingNote(false);
        return;
      }

      // Target dock position on screen (live viewport rect)
      const dockRect = targetDockEl.getBoundingClientRect();
      const targetX = dockRect.left + dockRect.width / 2;
      const targetY = dockRect.top + dockRect.height / 2;

      // Determine scroll progress from top (0) to docking threshold (1)
      const dockPageTop = targetDockEl.getBoundingClientRect().top + currentScrollY;
      const targetScrollForDock = Math.max(dockPageTop - (windowHeight * 0.45), 1);

      const rawProgress = currentScrollY / targetScrollForDock;
      const progress = Math.min(Math.max(rawProgress, 0), 1);
      setScrollProgress(progress);

      // Smooth easing curve (easeInOutCubic)
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      // Calculate interpolated position
      // During middle phase, cup drifts gracefully in an arc
      const arcOffset = Math.sin(progress * Math.PI) * (windowWidth > 768 ? 48 : 16);

      const currentX = startX + (targetX - startX) * ease + arcOffset;
      const currentY = startY + (targetY - startY) * ease;

      // Scale settles from 1.15 in hero to 1.0 at dock
      const currentScale = 1.15 - (1.15 - 1.0) * ease;

      // Dynamic tilt during movement (tilts gently and resets to 0 upon docking)
      const currentRotate = (1 - ease) * Math.sin(progress * Math.PI) * (windowWidth > 768 ? 8 : 3);

      // Check if docked
      const isDocked = progress >= 0.98;

      // Fade out if scrolled past the coffee collection & eatery
      const collectionRect = collectionSectionEl.getBoundingClientRect();
      const pastThreshold = collectionRect.bottom < -150;
      const currentOpacity = pastThreshold
        ? Math.max(0, 1 - (-150 - collectionRect.bottom) / 200)
        : 1;

      setCupTransform({
        x: currentX,
        y: currentY,
        scale: currentScale,
        rotate: currentRotate,
        opacity: currentOpacity,
        isDocked
      });

      setShowTastingNote(progress > 0.8);
    };

    const handleScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCupPosition);
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });
    
    // Initial call
    updateCupPosition();

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (cupTransform.opacity <= 0.01) return null;

  return (
    <div
      id="scroll-floating-coffee-cup"
      className="fixed z-30 pointer-events-none select-none"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${cupTransform.x}px, ${cupTransform.y}px, 0) translate(-50%, -50%) scale(${cupTransform.scale}) rotate(${cupTransform.rotate}deg)`,
        opacity: cupTransform.opacity,
        willChange: 'transform, opacity',
        touchAction: 'pan-y'
      }}
      title="Artisan Hand-Crafted Coffee Cup"
    >
      <div
        className="relative group cursor-pointer pointer-events-auto"
        onClick={() => setSteamActive((prev) => !prev)}
        style={{ touchAction: 'pan-y' }}
      >
        {/* Soft Dynamic Ambient Shadow under Saucer */}
        <div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 rounded-[100%] bg-[#4A3428]/25 blur-md pointer-events-none transition-all duration-300"
          style={{
            transform: `translateX(-50%) scale(${1 + (1 - scrollProgress) * 0.15})`,
            opacity: 0.7 - scrollProgress * 0.2
          }}
        />

        {/* Floating Steam Particles */}
        {steamActive && (
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 pointer-events-none">
            <span className="w-1.5 h-10 bg-gradient-to-t from-[#B97845]/40 via-[#EDE3D2]/30 to-transparent rounded-full animate-steam-1 blur-[1.5px]" />
            <span className="w-2 h-12 bg-gradient-to-t from-[#B97845]/50 via-[#EDE3D2]/40 to-transparent rounded-full animate-steam-2 blur-[1px]" />
            <span className="w-1.5 h-8 bg-gradient-to-t from-[#B97845]/40 via-[#EDE3D2]/30 to-transparent rounded-full animate-steam-3 blur-[1.5px]" />
          </div>
        )}

        {/* Master Artisanal Coffee Cup & Saucer SVG Illustration with Rich Shading & Latte Art */}
        <div className="relative w-44 h-36 sm:w-48 sm:h-40 flex items-center justify-center drop-shadow-xl">
          <svg
            viewBox="0 0 200 160"
            className="w-full h-full filter drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Ceramic Glaze Gradients */}
              <linearGradient id="cupBodyGrad" x1="20" y1="40" x2="160" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3C2A20" />
                <stop offset="35%" stopColor="#4A3428" />
                <stop offset="70%" stopColor="#5D4335" />
                <stop offset="100%" stopColor="#36251C" />
              </linearGradient>

              <linearGradient id="cupRimGrad" x1="40" y1="36" x2="160" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4A373" />
                <stop offset="50%" stopColor="#FAEDCD" />
                <stop offset="100%" stopColor="#B97845" />
              </linearGradient>

              <radialGradient id="espressoCrema" cx="100" cy="46" r="48" fx="100" fy="46" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E29578" />
                <stop offset="40%" stopColor="#B97845" />
                <stop offset="85%" stopColor="#6F4E37" />
                <stop offset="100%" stopColor="#3E2723" />
              </radialGradient>

              <linearGradient id="saucerGrad" x1="10" y1="120" x2="190" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EDE3D2" />
                <stop offset="45%" stopColor="#F7F2E8" />
                <stop offset="80%" stopColor="#EDE3D2" />
                <stop offset="100%" stopColor="#D8C8B4" />
              </linearGradient>

              <linearGradient id="handleGrad" x1="140" y1="50" x2="185" y2="90" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#B97845" />
                <stop offset="50%" stopColor="#D4A373" />
                <stop offset="100%" stopColor="#8A5A36" />
              </linearGradient>
            </defs>

            {/* SAUCER */}
            {/* Outer Saucer Shadow */}
            <ellipse cx="100" cy="132" rx="86" ry="16" fill="rgba(74,52,40,0.18)" />
            {/* Saucer Body */}
            <ellipse cx="100" cy="128" rx="84" ry="14" fill="url(#saucerGrad)" stroke="#4A3428" strokeWidth="1.5" strokeOpacity="0.2" />
            {/* Saucer Inner Ring Ridge */}
            <ellipse cx="100" cy="128" rx="52" ry="7.5" fill="none" stroke="#B97845" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 2" />
            <ellipse cx="100" cy="128" rx="46" ry="6.5" fill="#E4D5C1" fillOpacity="0.5" />

            {/* CUP HANDLE (Ceramic & Brass Sheen) */}
            <path
              d="M138 56 C168 56 178 72 174 92 C170 108 152 110 134 104"
              fill="none"
              stroke="url(#handleGrad)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M138 56 C168 56 178 72 174 92 C170 108 152 110 134 104"
              fill="none"
              stroke="#FFF"
              strokeWidth="1.5"
              strokeOpacity="0.4"
              strokeLinecap="round"
            />

            {/* CUP BODY */}
            {/* Main Cup Contour with tapered base */}
            <path
              d="M48 46 C48 88 64 122 100 122 C136 122 152 88 152 46 Z"
              fill="url(#cupBodyGrad)"
              stroke="#36251C"
              strokeWidth="1.5"
            />

            {/* Subtle Textured Stoneware Clay Base Band */}
            <path
              d="M68 112 C78 120 122 120 132 112 C126 122 74 122 68 112 Z"
              fill="#B97845"
              fillOpacity="0.45"
            />

            {/* Cup Specular Highlight (Left Curved Sheen) */}
            <path
              d="M56 52 C54 78 64 102 82 114"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeOpacity="0.25"
              strokeLinecap="round"
            />

            {/* Golden Rim Accent Line */}
            <ellipse cx="100" cy="46" rx="52" ry="11" fill="none" stroke="url(#cupRimGrad)" strokeWidth="2.5" />

            {/* ESPRESSO / LIQUID INNER SURFACE */}
            <ellipse cx="100" cy="46" rx="49.5" ry="9.5" fill="url(#espressoCrema)" />

            {/* INTRICATE LATTE ART (Tulip / Heart Rosette Pattern) */}
            <g opacity="0.92">
              {/* Base Leaf Layers */}
              <path
                d="M100 52 C91 50 86 44 100 39 C114 44 109 50 100 52 Z"
                fill="#FFFBF5"
                fillOpacity="0.95"
              />
              <path
                d="M100 48 C93 46 90 42 100 38 C110 42 107 46 100 48 Z"
                fill="#FFFBF5"
                fillOpacity="0.9"
              />
              {/* Heart Top */}
              <path
                d="M100 43 C96 40 94 37 100 35 C106 37 104 40 100 43 Z"
                fill="#FFFBF5"
              />
              {/* Rosette Center Stem */}
              <path
                d="M100 35 L100 53"
                stroke="#6F4E37"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeOpacity="0.6"
              />
            </g>

            {/* Artisanal Gold Spoon Resting on Saucer */}
            <path
              d="M40 134 Q65 130 92 126"
              stroke="#D4A373"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <ellipse cx="38" cy="134" rx="7" ry="4" fill="#D4A373" stroke="#B97845" strokeWidth="0.8" />
          </svg>
        </div>

        {/* Live Tasting Note & Temperature Tag when approaching / at "OUR COFFEES" */}
        {showTastingNote && (
          <div
            id="floating-cup-tasting-badge"
            className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-[#F7F2E8]/95 backdrop-blur-md rounded-full border border-[rgba(74,52,40,0.18)] shadow-lg flex items-center gap-1.5 text-[10px] font-sora font-bold text-[#4A3428] animate-fadeIn"
          >
            <Sparkles className="w-3 h-3 text-[#B97845]" />
            <span>RITUAL BLEND • 93°C</span>
            {cupTransform.isDocked && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A856F] animate-pulse ml-0.5" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
