import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, Ticket, Check, Sparkles } from 'lucide-react';
import { EventItem } from '../types';
import { api } from '../lib/api';

interface EventBookingModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EventBookingModal: React.FC<EventBookingModalProps> = ({ event, isOpen, onClose }) => {
  const [name, setName] = useState('Julian Vance');
  const [email, setEmail] = useState('client@brewcoffee.com');
  const [spots, setSpots] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !event) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, event, onClose]);

  if (!isOpen || !event) return null;

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await api.registerEvent(event.id, name, email, spots);
      if (res.success) {
        setSuccessMsg(`Spot reserved! A confirmation pass has been dispatched to ${email}.`);
        setTimeout(() => {
          setSuccessMsg(null);
          onClose();
        }, 2200);
      }
    } catch {
      // ignore
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="event-booking-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/50 flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-[10px] font-sora font-semibold tracking-widest text-[#806B5D] uppercase">
              WORKSHOP REGISTRATION
            </div>
            <h2 className="font-syne font-bold text-xl sm:text-2xl text-[#4A3428]">
              {event.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EDE3D2] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="p-4 bg-[#EDE3D2]/60 rounded-2xl border border-[rgba(74,52,40,0.12)] space-y-2 text-xs font-sora">
            <div className="flex justify-between text-[#6B4632]">
              <span className="font-semibold">Date & Time:</span>
              <span>{event.formattedDate} • {event.time}</span>
            </div>
            <div className="flex justify-between text-[#6B4632]">
              <span className="font-semibold">Roastery Lab:</span>
              <span>{event.location}</span>
            </div>
            <div className="flex justify-between text-[#6B4632]">
              <span className="font-semibold">Tuition / Spot:</span>
              <span className="font-bold font-syne text-sm">${event.price} USD</span>
            </div>
          </div>

          {successMsg ? (
            <div className="p-5 text-center bg-emerald-100/90 border border-emerald-300 rounded-2xl space-y-2">
              <Check className="w-8 h-8 text-emerald-700 mx-auto" />
              <div className="font-syne font-bold text-emerald-900">{successMsg}</div>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                />
              </div>

              <div>
                <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                />
              </div>

              <div>
                <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                  Number of Attendees
                </label>
                <select
                  value={spots}
                  onChange={(e) => setSpots(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                >
                  {[1, 2, 3, 4].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Attendee' : 'Attendees'} (${num * event.price})</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-md"
              >
                {isSubmitting ? 'RESERVING...' : `CONFIRM RESERVATION ($${spots * event.price} USD)`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
