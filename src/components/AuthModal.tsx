import React, { useState, useEffect } from 'react';
import { X, User, Lock, Mail, Phone, ArrowRight, Check, Sparkles } from 'lucide-react';
import { User as UserType } from '../types';
import { api } from '../lib/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserType) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('client@brewcoffee.com');
  const [password, setPassword] = useState('coffee123');
  const [name, setName] = useState('Julian Vance');
  const [phone, setPhone] = useState('+1 (555) 382-9912');
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        const res = await api.login({ email, password });
        if (!res.success || !res.user) {
          throw new Error(res.error || 'Invalid credentials');
        }
        onAuthSuccess(res.user);
        onClose();
      } else if (mode === 'signup') {
        const res = await api.signup({ name, email, password, phone });
        if (!res.success || !res.user) {
          throw new Error(res.error || 'Signup failed');
        }
        onAuthSuccess(res.user);
        onClose();
      } else if (mode === 'forgot') {
        const res = await api.forgotPassword(email);
        setInfoMessage(res.message);
      }
    } catch (err: any) {
      setError(err.message || 'An authentication error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoFill = () => {
    setEmail('client@brewcoffee.com');
    setPassword('coffee123');
    setMode('login');
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/60 flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-[10px] font-sora font-semibold tracking-widest text-[#806B5D] uppercase">
              BREW. MEMBER PORTAL
            </div>
            <h2 className="font-syne font-bold text-2xl text-[#4A3428]">
              {mode === 'login' && 'WELCOME BACK'}
              {mode === 'signup' && 'CREATE ACCOUNT'}
              {mode === 'forgot' && 'RESET PASSWORD'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F7F2E8] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        {mode !== 'forgot' && (
          <div className="grid grid-cols-2 text-center text-xs font-sora font-semibold uppercase tracking-wider border-b border-[rgba(74,52,40,0.1)]">
            <button
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`py-3 cursor-pointer transition-colors ${
                mode === 'login'
                  ? 'bg-[#F7F2E8] text-[#B97845] border-b-2 border-[#B97845]'
                  : 'bg-[#EDE3D2]/40 text-[#806B5D]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`py-3 cursor-pointer transition-colors ${
                mode === 'signup'
                  ? 'bg-[#F7F2E8] text-[#B97845] border-b-2 border-[#B97845]'
                  : 'bg-[#EDE3D2]/40 text-[#806B5D]'
              }`}
            >
              Register
            </button>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-100/90 border border-red-300 text-red-800 text-xs font-sora">
              {error}
            </div>
          )}

          {infoMessage && (
            <div className="p-3 rounded-xl bg-emerald-100/90 border border-emerald-300 text-emerald-800 text-xs font-sora">
              {infoMessage}
            </div>
          )}

          {mode === 'signup' && (
            <div>
              <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A39486]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Julian Vance"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A39486]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full pl-10 pr-4 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[11px] font-sora text-[#806B5D] uppercase">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[10.5px] font-sora text-[#B97845] hover:underline"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A39486]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                />
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <div>
              <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A39486]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-[#4A3428] hover:bg-[#6B4632] disabled:opacity-60 text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 mt-4"
          >
            {isSubmitting ? (
              <span>AUTHENTICATING...</span>
            ) : mode === 'login' ? (
              <span>SIGN IN</span>
            ) : mode === 'signup' ? (
              <span>CREATE ACCOUNT</span>
            ) : (
              <span>SEND RESET LINK</span>
            )}
          </button>

          {/* Quick 1-Click Demo Fill Pill */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={handleDemoFill}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EDE3D2] hover:bg-[#EDE3D2]/70 text-[#6B4632] text-[10.5px] font-sora font-medium rounded-full border border-[rgba(74,52,40,0.12)] cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#B97845]" />
              <span>Use Test Member Credentials (Julian Vance)</span>
            </button>
          </div>

          {mode === 'forgot' && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-xs font-sora text-[#806B5D] hover:text-[#4A3428]"
              >
                ← Return to Sign In
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
