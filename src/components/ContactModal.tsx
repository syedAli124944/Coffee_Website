import React, { useState, useEffect } from 'react';
import { X, Mail, MapPin, Phone, Send, Check } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div
      id="contact-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/50 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-sora font-semibold tracking-widest text-[#806B5D] uppercase">
              GET IN TOUCH
            </div>
            <h2 className="font-syne font-bold text-2xl text-[#4A3428]">
              SAY HELLO TO BREW.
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
          <div className="grid grid-cols-2 gap-4 text-xs font-sora text-[#806B5D] p-4 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.1)]">
            <div>
              <span className="text-[10px] uppercase text-[#A39486] block font-semibold">ROASTERY LAB</span>
              <p className="mt-0.5 text-[#4A3428]">452 Roastery Lane, Melbourne</p>
            </div>
            <div>
              <span className="text-[10px] uppercase text-[#A39486] block font-semibold">DIRECT DESK</span>
              <p className="mt-0.5 text-[#4A3428]">hello@brewcoffee.com</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {submitted ? (
              <div className="p-6 text-center bg-emerald-100/80 border border-emerald-300 rounded-2xl space-y-2">
                <Check className="w-8 h-8 text-emerald-700 mx-auto" />
                <h4 className="font-syne font-bold text-base text-emerald-900">Message Dispatched</h4>
                <p className="text-xs font-sora text-emerald-800">
                  Our Roasting team will respond to your note within 24 business hours.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Vance"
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
                      placeholder="elena@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                    Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Wholesale & Cafés">Wholesale & Café Partnership</option>
                    <option value="Roast Profiles & Cupping">Roast Profiles & Cupping</option>
                    <option value="Order Support">Order Support</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your coffee preferences, questions, or wholesale inquiries..."
                    className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-[#B97845]" />
                  <span>TRANSMIT MESSAGE</span>
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
