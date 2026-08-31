import React, { useState, useEffect } from 'react';
import { X, BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { JournalArticle } from '../types';
import { api } from '../lib/api';

interface JournalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JournalModal: React.FC<JournalModalProps> = ({ isOpen, onClose }) => {
  const [articles, setArticles] = useState<JournalArticle[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    api.getJournal().then(data => {
      setArticles(data);
      if (data.length > 0) {
        setSelectedArticle(data[0]);
      }
    });
  }, []);

  if (!isOpen) return null;

  return (
    <div
      id="journal-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/50 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-sora font-semibold tracking-widest text-[#806B5D] uppercase">
              BREW. JOURNAL & CRAFT ARCHIVE
            </div>
            <h2 className="font-syne font-bold text-2xl sm:text-3xl text-[#4A3428]">
              BREW GUIDES & ORIGIN ESSAYS
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full hover:bg-[#EDE3D2] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
          {/* Article Sidebar List */}
          <div className="lg:col-span-4 border-r border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/30 p-4 sm:p-6 overflow-y-auto space-y-3">
            <span className="text-[10.5px] font-sora font-semibold tracking-wider text-[#A39486] uppercase block">
              ALL ARTICLES
            </span>
            {articles.map((art) => (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedArticle?.id === art.id
                    ? 'bg-[#EDE3D2] border-[#B97845]/50 shadow-sm'
                    : 'bg-[#F7F2E8]/80 border-[rgba(74,52,40,0.1)] hover:bg-[#EDE3D2]/60'
                }`}
              >
                <div className="flex items-center gap-2 text-[10px] font-sora font-semibold text-[#B97845] uppercase mb-1">
                  <span>{art.category}</span>
                  <span>•</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="font-syne font-bold text-sm text-[#4A3428] leading-snug">
                  {art.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Article Content Reading Pane */}
          <div className="lg:col-span-8 p-6 sm:p-10 overflow-y-auto space-y-6">
            {selectedArticle && (
              <article className="space-y-6 max-w-2xl">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-sora text-[#806B5D]">
                    <span className="font-semibold text-[#B97845]">{selectedArticle.category}</span>
                    <span>•</span>
                    <span>{selectedArticle.date}</span>
                    <span>•</span>
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <h1 className="font-syne font-extrabold text-2xl sm:text-3xl text-[#4A3428] leading-tight">
                    {selectedArticle.title}
                  </h1>
                  <p className="text-xs font-sora text-[#A39486] italic">
                    By {selectedArticle.author}
                  </p>
                </div>

                <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden bg-[#EDE3D2] border border-[rgba(74,52,40,0.1)]">
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 text-[14.5px] font-sora text-[#4A3428] leading-[1.75]">
                  {selectedArticle.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
