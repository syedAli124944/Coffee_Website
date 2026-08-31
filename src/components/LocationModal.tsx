import React, { useState, useEffect } from 'react';
import { X, MapPin, Clock, Phone, Mail, Sparkles, Coffee, Compass, CheckCircle, Navigation, Layers, ZoomIn, Info } from 'lucide-react';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreCoffee?: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  onClose,
  onExploreCoffee
}) => {
  const [activeLocation, setActiveLocation] = useState<'portland' | 'nyc'>('portland');
  const [viewMode, setViewMode] = useState<'map' | 'photo'>('map');
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const locations = {
    portland: {
      name: 'Flagship Roastery & Sensory Lab',
      city: 'Portland, Oregon',
      tagline: 'Birthplace & Production Hearth',
      address: '452 NW 13th Ave, Pearl District, Portland, OR 97209',
      shortAddress: 'Pearl District, Portland, OR',
      coords: '45.5262° N, 122.6853° W',
      embedMapQuery: '452+NW+13th+Ave,+Portland,+OR+97209',
      hours: {
        weekdays: '6:30 AM – 6:00 PM PST',
        weekends: '7:30 AM – 7:00 PM PST'
      },
      roastSchedule: 'Tuesdays & Thursdays (Live Roasting & Cupping)',
      phone: '+1 (503) 892-4421',
      email: 'roastery.pdx@brewcoffee.com',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop',
      features: ['Loring S35 Kestrel Roaster', 'Custom 3-Group Slayer Espresso', 'Sensory Cupping Bar', 'Fresh Morning Bakery'],
      transitNotes: '2 min walk from NW 11th & Glisan Streetcar stop'
    },
    nyc: {
      name: 'Tribeca Tasting Room & Bakery',
      city: 'New York City, New York',
      tagline: 'East Coast Tasting Flagship',
      address: '108 Hudson Street, Tribeca, New York, NY 10013',
      shortAddress: 'Tribeca, New York, NY',
      coords: '40.7193° N, 74.0086° W',
      embedMapQuery: '108+Hudson+St,+New+York,+NY+10013',
      hours: {
        weekdays: '7:00 AM – 6:30 PM EST',
        weekends: '8:00 AM – 7:00 PM EST'
      },
      roastSchedule: 'Fresh Air-Shipped Daily from PDX Roastery',
      phone: '+1 (212) 470-9923',
      email: 'tribeca.nyc@brewcoffee.com',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
      features: ['Synesso MVP Hydra', 'Artisanal Toast Bar', 'Cold Brew Nitrogen Taps', 'Retail Whole Bean Bar'],
      transitNotes: '1 block from Franklin St Subway (1 train)'
    }
  };

  const current = locations[activeLocation];

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(current.address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  return (
    <div
      id="roastery-location-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2C1810]/75 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar with Red Drop Marker Animation */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/70">
          <div className="flex items-center gap-3">
            {/* Red Animated Concentric Drop Layer Ripple Icon */}
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-red-100 border border-red-200 shadow-sm shrink-0">
              <span className="absolute w-full h-full rounded-full bg-red-500/30 animate-ping" />
              <span className="absolute w-8 h-8 rounded-full border-2 border-red-500/50 animate-pulse" />
              <div className="relative z-10 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xs">
                <MapPin className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-sora font-bold tracking-[0.2em] text-[#806B5D] uppercase">
                  IN-APP MINI MAP & ROASTERY LABS
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#7A856F]/15 text-[#7A856F] text-[9px] font-sora font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7A856F] animate-pulse" />
                  LIVE NOW
                </span>
              </div>
              <h2 className="font-syne font-bold text-lg sm:text-2xl text-[#4A3428]">
                Where We Are Based
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[rgba(74,52,40,0.08)] text-[#6B4632] hover:text-[#4A3428] transition-colors cursor-pointer"
            aria-label="Close location dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Location Switcher & View Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between border-b border-[rgba(74,52,40,0.1)] bg-[#F7F2E8] px-5 sm:px-8 pt-2.5 gap-2">
          {/* Location Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveLocation('portland')}
              className={`px-3.5 sm:px-4 py-2 rounded-t-xl font-sora text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
                activeLocation === 'portland'
                  ? 'bg-[#EDE3D2] text-[#4A3428] border-t-2 border-red-500 shadow-xs'
                  : 'text-[#806B5D] hover:text-[#4A3428] hover:bg-[#EDE3D2]/40'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-red-500" />
              PORTLAND (ORIGIN)
            </button>

            <button
              onClick={() => setActiveLocation('nyc')}
              className={`px-3.5 sm:px-4 py-2 rounded-t-xl font-sora text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
                activeLocation === 'nyc'
                  ? 'bg-[#EDE3D2] text-[#4A3428] border-t-2 border-red-500 shadow-xs'
                  : 'text-[#806B5D] hover:text-[#4A3428] hover:bg-[#EDE3D2]/40'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-red-500" />
              TRIBECA NYC
            </button>
          </div>

          {/* View Mode Switcher (Interactive Map vs Cafe Gallery) */}
          <div className="flex items-center bg-[#EDE3D2] p-1 rounded-xl mb-1.5 border border-[rgba(74,52,40,0.1)]">
            <button
              onClick={() => setViewMode('map')}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-sora font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[#F7F2E8] text-[#4A3428] shadow-xs'
                  : 'text-[#806B5D] hover:text-[#4A3428]'
              }`}
            >
              <Layers className="w-3 h-3 text-red-500" />
              <span>Interactive Mini Map</span>
            </button>
            <button
              onClick={() => setViewMode('photo')}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-sora font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'photo'
                  ? 'bg-[#F7F2E8] text-[#4A3428] shadow-xs'
                  : 'text-[#806B5D] hover:text-[#4A3428]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#B97845]" />
              <span>Roastery Space</span>
            </button>
          </div>
        </div>

        {/* Modal Body: In-Website Mini Map Viewport */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 custom-scrollbar">
          {/* Main In-Website Interactive Mini Map / Visual Banner */}
          <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-[rgba(74,52,40,0.16)] shadow-md bg-[#EDE3D2]">
            {viewMode === 'map' ? (
              <div className="relative w-full h-full">
                {/* Embedded Interactive Live Map inside the website */}
                <iframe
                  title={`Mini Map - ${current.name}`}
                  src={`https://maps.google.com/maps?q=${current.embedMapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  className="w-full h-full border-0 grayscale-[15%] contrast-[105%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                {/* In-Map Floating Red Animated Droplet Marker Legend */}
                <div className="absolute top-4 left-4 bg-[#F7F2E8]/95 backdrop-blur-md px-3 py-2 rounded-xl border border-[rgba(74,52,40,0.15)] shadow-lg flex items-center gap-2.5 pointer-events-none">
                  <div className="relative flex items-center justify-center w-5 h-5">
                    <span className="absolute w-full h-full rounded-full bg-red-500/40 animate-ping" />
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                  </div>
                  <div>
                    <div className="text-[9px] font-sora font-bold text-red-700 uppercase tracking-wider">
                      ACTIVE PIN
                    </div>
                    <div className="text-xs font-syne font-bold text-[#4A3428]">
                      {current.shortAddress}
                    </div>
                  </div>
                </div>

                {/* In-Map Floating Coordinates Badge */}
                <div className="absolute bottom-4 right-4 bg-[#2C1810]/85 backdrop-blur-md text-[#F7F2E8] px-3 py-1.5 rounded-xl text-[10px] font-mono shadow-md border border-white/10 hidden sm:block">
                  GPS: {current.coords}
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full group">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 via-[#2C1810]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] font-sora font-bold tracking-widest text-[#EDE3D2] uppercase">
                    {current.tagline}
                  </span>
                  <h3 className="font-syne font-bold text-xl sm:text-2xl text-white">
                    {current.name}
                  </h3>
                </div>
              </div>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Address & Visiting Info */}
            <div className="space-y-4 bg-[#EDE3D2]/50 p-5 sm:p-6 rounded-2xl border border-[rgba(74,52,40,0.12)]">
              <div className="space-y-1.5">
                <div className="text-[11px] font-sora font-semibold tracking-wider text-[#806B5D] uppercase flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  ROASTERY LOCATION
                </div>
                <p className="font-syne font-bold text-base text-[#4A3428] leading-snug">
                  {current.address}
                </p>
                <div className="text-xs font-sora text-[#806B5D] flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#B97845]" />
                  <span>{current.transitNotes}</span>
                </div>

                <div className="pt-1">
                  <button
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 text-xs font-sora font-semibold text-[#B97845] hover:text-[#6B4632] transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-[#7A856F]" />
                        <span className="text-[#7A856F]">Address copied to clipboard!</span>
                      </>
                    ) : (
                      <>
                        <span>Copy Full Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[rgba(74,52,40,0.1)] pt-3.5 space-y-2">
                <div className="text-[11px] font-sora font-semibold tracking-wider text-[#806B5D] uppercase flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#B97845]" />
                  HOURS OF SERVICE
                </div>
                <div className="text-xs font-sora space-y-1 text-[#4A3428]">
                  <div className="flex justify-between">
                    <span className="text-[#806B5D]">Monday – Friday:</span>
                    <span className="font-semibold">{current.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#806B5D]">Saturday – Sunday:</span>
                    <span className="font-semibold">{current.hours.weekends}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-[rgba(74,52,40,0.06)] text-[#6B4632]">
                    <span className="font-medium">Live Roasting:</span>
                    <span className="font-semibold">{current.roastSchedule}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[rgba(74,52,40,0.1)] pt-3.5 flex flex-wrap gap-4 text-xs font-sora text-[#6B4632]">
                <a href={`tel:${current.phone}`} className="flex items-center gap-1.5 hover:text-[#B97845] transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#B97845]" />
                  <span>{current.phone}</span>
                </a>
                <a href={`mailto:${current.email}`} className="flex items-center gap-1.5 hover:text-[#B97845] transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[#B97845]" />
                  <span>{current.email}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Space Amenities & Bean Ordering */}
            <div className="space-y-4 bg-[#EDE3D2]/50 p-5 sm:p-6 rounded-2xl border border-[rgba(74,52,40,0.12)] flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-sora font-semibold tracking-wider text-[#806B5D] uppercase flex items-center gap-1.5 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#B97845]" />
                  LAB & AMENITIES
                </div>
                <ul className="space-y-2.5">
                  {current.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs font-sora text-[#4A3428]">
                      <div className="w-5 h-5 rounded-full bg-[#B97845]/15 text-[#B97845] flex items-center justify-center shrink-0">
                        <Coffee className="w-3 h-3" />
                      </div>
                      <span className="font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[rgba(74,52,40,0.1)]">
                <div className="p-3.5 bg-[#F7F2E8] rounded-xl border border-[rgba(74,52,40,0.08)] flex items-center justify-between">
                  <div className="text-xs font-sora text-[#806B5D]">
                    <span className="font-bold text-[#4A3428] block">Pick Up Fresh Beans In-Person</span>
                    Order online for instant roastery counter pickup.
                  </div>
                  {onExploreCoffee && (
                    <button
                      onClick={() => {
                        onClose();
                        onExploreCoffee();
                      }}
                      className="px-3.5 py-2 bg-[#4A3428] text-[#F7F2E8] text-[10px] font-sora font-bold uppercase tracking-wider rounded-lg hover:bg-[#6B4632] transition-colors shrink-0 ml-2 cursor-pointer shadow-xs active:scale-95"
                    >
                      ORDER BEANS
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
