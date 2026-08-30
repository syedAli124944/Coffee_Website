import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Ticket, Sparkles } from 'lucide-react';
import { EventItem } from '../types';
import { api } from '../lib/api';

interface EventsSectionProps {
  onBookEvent: (event: EventItem) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onBookEvent }) => {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    api.getEvents().then(data => setEvents(data));
  }, []);

  return (
    <section
      id="events-section"
      className="relative w-full bg-[#EDE3D2]/50 py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[rgba(74,52,40,0.12)]"
      aria-label="BREW Workshops and Cupping Events"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B97845]" />
              <span className="text-[11px] font-sora font-semibold tracking-[0.2em] text-[#806B5D] uppercase">
                CALENDAR & MASTERCLASSES
              </span>
            </div>
            <h2 className="font-syne font-bold text-[clamp(26px,3.5vw,46px)] text-[#4A3428] tracking-[-0.02em]">
              UPCOMING SESSIONS
            </h2>
          </div>

          <p className="text-[13px] sm:text-[14px] text-[#806B5D] font-sora max-w-sm sm:text-right">
            Intimate sensory cuppings, roast profile analyses, and barista workshops in our lab spaces.
          </p>
        </div>

        {/* Editorial Events Table */}
        <div className="bg-[#F7F2E8] rounded-2xl border border-[rgba(74,52,40,0.14)] overflow-hidden shadow-sm">
          {/* Table Header (Hidden on Mobile) */}
          <div className="hidden md:grid grid-cols-12 px-6 py-4 bg-[#EDE3D2]/80 border-b border-[rgba(74,52,40,0.12)] text-[10.5px] font-sora font-semibold uppercase tracking-[0.16em] text-[#806B5D]">
            <div className="col-span-2">DATE</div>
            <div className="col-span-6">EVENT & FOCUS</div>
            <div className="col-span-2">LOCATION</div>
            <div className="col-span-2 text-right">ACTION</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-[rgba(74,52,40,0.1)]">
            {events.map((evt) => (
              <div
                key={evt.id}
                id={`event-row-${evt.id}`}
                className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center hover:bg-[#EDE3D2]/30 transition-colors"
              >
                {/* Column 1: Date & Type */}
                <div className="md:col-span-2 flex items-center md:flex-col md:items-start gap-2">
                  <span className="font-syne font-bold text-xl sm:text-2xl text-[#4A3428]">
                    {evt.formattedDate}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#EDE3D2] text-[9.5px] font-sora font-semibold tracking-wider uppercase text-[#6B4632] border border-[rgba(74,52,40,0.08)]">
                    {evt.type}
                  </span>
                </div>

                {/* Column 2: Title, Description & Time */}
                <div className="md:col-span-6 space-y-1">
                  <h3 className="font-syne font-bold text-base sm:text-lg text-[#4A3428] hover:text-[#B97845] transition-colors">
                    {evt.title}
                  </h3>
                  <p className="text-[12.5px] font-sora text-[#806B5D] leading-relaxed">
                    {evt.description}
                  </p>
                  <div className="text-[11px] font-sora text-[#A39486] flex items-center gap-2 pt-0.5">
                    <span>{evt.time}</span>
                    <span>•</span>
                    <span className="text-[#7A856F] font-medium">{evt.spotsLeft} SPOTS LEFT</span>
                  </div>
                </div>

                {/* Column 3: Location */}
                <div className="md:col-span-2 flex items-center gap-1.5 text-[12.5px] font-sora font-medium text-[#6B4632]">
                  <MapPin className="w-3.5 h-3.5 text-[#B97845] shrink-0" />
                  <span>{evt.location}</span>
                </div>

                {/* Column 4: Action */}
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0">
                  <span className="font-syne font-bold text-base text-[#4A3428] md:hidden">
                    ${evt.price}
                  </span>
                  <button
                    onClick={() => onBookEvent(evt)}
                    className="w-full md:w-auto px-4 py-2 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] text-[11px] font-sora font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer text-center active:scale-95 shadow-sm"
                  >
                    RESERVE (${evt.price})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
