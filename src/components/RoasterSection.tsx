import React, { useEffect, useState } from 'react';
import { RoasterItem } from '../types';
import { api } from '../lib/api';

export const RoasterSection: React.FC = () => {
  const [roasters, setRoasters] = useState<RoasterItem[]>([]);
  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);

  useEffect(() => {
    api.getRoasters().then(data => setRoasters(data));
  }, []);

  return (
    <section
      id="roaster-section"
      className="relative w-full bg-[#F7F2E8] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[rgba(74,52,40,0.12)]"
      aria-label="Direct Trade Roaster Network"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A856F]" />
              <span className="text-[11px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
                DIRECT ROASTERY ROSTER
              </span>
            </div>
            <h2 className="font-syne font-bold text-[clamp(26px,3.5vw,46px)] text-[#4A3428] tracking-[-0.02em]">
              ORIGIN PARTNERSHIPS
            </h2>
          </div>

          <p className="text-[13px] sm:text-[14px] text-[#806B5D] font-sora max-w-sm sm:text-right">
            Long-term relational contracts with regenerative estates across the global coffee belt.
          </p>
        </div>

        {/* Hairline-Ruled Editorial List */}
        <div className="divide-y divide-[rgba(74,52,40,0.14)] border-y border-[rgba(74,52,40,0.14)]">
          {roasters.map((item) => {
            const isHovered = activeHoverId === item.id;
            return (
              <div
                key={item.id}
                id={`roaster-row-${item.id}`}
                onMouseEnter={() => setActiveHoverId(item.id)}
                onMouseLeave={() => setActiveHoverId(null)}
                className="group py-6 sm:py-8 grid grid-cols-12 items-center gap-4 transition-colors duration-200 hover:bg-[#EDE3D2]/40 px-2 sm:px-4 cursor-default"
              >
                {/* Left: Accent Label & Type */}
                <div className="col-span-12 sm:col-span-3 flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded bg-[#EDE3D2] text-[10px] font-sora font-semibold tracking-[0.14em] uppercase text-[#6B4632] border border-[rgba(74,52,40,0.1)]">
                    {item.type}
                  </span>
                  <span className="text-[11.5px] font-sora text-[#806B5D] hidden md:inline">
                    {item.partnerCity}
                  </span>
                </div>

                {/* Center: Large Display Name */}
                <div className="col-span-10 sm:col-span-7 space-y-1">
                  <h3 className="font-syne font-bold text-xl sm:text-2xl lg:text-3xl text-[#4A3428] group-hover:text-[#B97845] transition-colors tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-[12.5px] font-sora text-[#806B5D] leading-snug">
                    {item.description}
                  </p>
                </div>

                {/* Right: Count */}
                <div className="col-span-2 sm:col-span-2 text-right">
                  <span className="font-syne font-semibold text-lg sm:text-2xl text-[#806B5D] group-hover:text-[#4A3428] transition-colors">
                    {item.count.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] font-sora uppercase tracking-wider text-[#A39486] block">
                    LOTS
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
