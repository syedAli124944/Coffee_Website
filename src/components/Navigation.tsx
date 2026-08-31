import React, { useState } from 'react';
import { ShoppingBag, User as UserIcon, Menu, X, Coffee, BookOpen, Compass, Mail, Utensils, MapPin, MessageSquare } from 'lucide-react';
import { User, Cart } from '../types';

interface NavigationProps {
  cart: Cart | null;
  currentUser: User | null;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenAccount: () => void;
  onOpenCatalog: () => void;
  onOpenJournal: () => void;
  onOpenContact: () => void;
  onOpenAbout?: () => void;
  onOpenLocation?: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  cart,
  currentUser,
  onOpenCart,
  onOpenAuth,
  onOpenAccount,
  onOpenCatalog,
  onOpenJournal,
  onOpenContact,
  onOpenAbout,
  onOpenLocation,
  onScrollToSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalItemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const handleNavClick = (sectionId?: string, action?: () => void) => {
    setMobileMenuOpen(false);
    if (action) {
      action();
    } else if (sectionId) {
      onScrollToSection(sectionId);
    }
  };

  return (
    <>
      <header
        id="main-navigation"
        className="fixed top-0 left-0 right-0 z-40 h-[58px] bg-[#F7F2E8]/85 backdrop-blur-[14px] border-b border-[rgba(74,52,40,0.14)] transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Wordmark */}
          <button
            id="nav-brand-logo"
            onClick={() => handleNavClick('portal-hero')}
            className="flex items-center gap-1 group text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#B97845]/50 rounded-sm"
          >
            <span className="font-syne font-bold text-[17px] tracking-[-0.03em] text-[#4A3428] group-hover:text-[#6B4632] transition-colors">
              BREW
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#B97845] transition-transform duration-300 group-hover:scale-125" />
          </button>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-links" className="hidden md:flex items-center space-x-6 lg:space-x-7" aria-label="Main Navigation">
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('portal-hero')}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              HOME
            </button>
            <button
              id="nav-link-story"
              onClick={() => handleNavClick('philosophy-section')}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              STORY
            </button>
            <button
              id="nav-link-coffee"
              onClick={onOpenCatalog}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              COFFEE
            </button>
            <button
              id="nav-link-eatery"
              onClick={() => handleNavClick('eatery-section')}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              EATERY
            </button>
            <button
              id="nav-link-events"
              onClick={() => handleNavClick('reviews-section')}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              REVIEWS
            </button>
            <button
              id="nav-link-journal"
              onClick={onOpenJournal}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              JOURNAL
            </button>
            <button
              id="nav-link-contact"
              onClick={onOpenContact}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              CONTACT
            </button>
            <button
              id="nav-link-about"
              onClick={() => handleNavClick(undefined, onOpenAbout)}
              className="text-[10.5px] font-sora font-medium tracking-[0.14em] text-[#4A3428] hover:text-[#B97845] transition-colors uppercase focus:outline-none cursor-pointer"
            >
              ABOUT US
            </button>
          </nav>

          {/* Right Action Icons & CTA */}
          <div className="flex items-center space-x-2.5 sm:space-x-3.5">
            {/* Account Action */}
            <button
              id="nav-user-account-btn"
              onClick={currentUser ? onOpenAccount : onOpenAuth}
              className="flex items-center gap-1.5 text-[11px] font-sora text-[#4A3428] hover:text-[#B97845] transition-colors px-2 py-1 rounded border border-transparent hover:border-[rgba(74,52,40,0.14)] focus:outline-none cursor-pointer"
              title={currentUser ? `Account: ${currentUser.name}` : 'Sign In'}
            >
              <UserIcon className="w-4 h-4 text-[#6B4632]" />
              <span className="hidden sm:inline font-medium tracking-wider uppercase text-[10px]">
                {currentUser ? currentUser.name.split(' ')[0] : 'SIGN IN'}
              </span>
            </button>

            {/* Shopping Cart Pill Button with Active Glow & Notification Badge */}
            <button
              id="nav-cart-btn"
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3 py-1.5 bg-[#EDE3D2]/80 hover:bg-[#EDE3D2] border border-[rgba(74,52,40,0.18)] rounded-full text-[#4A3428] hover:text-[#6B4632] transition-all cursor-pointer focus:outline-none hover:scale-105 active:scale-95 shadow-sm"
              aria-label={`Shopping Cart with ${totalItemCount} items`}
            >
              <div className="relative">
                <ShoppingBag className="w-3.5 h-3.5 text-[#6B4632]" />
                {totalItemCount > 0 && (
                  <span
                    id="nav-cart-indicator-dot"
                    className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-[#B97845] animate-ping"
                  />
                )}
              </div>

              <span className="text-[11px] font-sora font-semibold">
                {totalItemCount}
              </span>

              {totalItemCount > 0 && (
                <span className="hidden sm:inline text-[10px] tracking-wider text-[#806B5D] border-l border-[rgba(74,52,40,0.14)] pl-2">
                  ${cart?.subtotal.toFixed(2)}
                </span>
              )}
            </button>

            {/* Primary CTA Button */}
            <button
              id="nav-shop-coffee-cta"
              onClick={onOpenCatalog}
              className="hidden lg:inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-[rgba(74,52,40,0.25)] bg-[#F7F2E8] hover:bg-[#EDE3D2] text-[#4A3428] hover:text-[#6B4632] text-[10.5px] font-sora font-semibold tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer shadow-sm hover:scale-105 active:scale-95"
            >
              SHOP COFFEE
            </button>

            {/* Red Animated Drop Layer Animation Icon for Mini Map */}
            <button
              id="nav-mini-map-drop-icon"
              onClick={onOpenLocation}
              className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 transition-all cursor-pointer focus:outline-none hover:scale-110 active:scale-95 shadow-sm ml-0.5"
              title="View Roastery Mini Map (Portland & NYC)"
              aria-label="Open Roastery Mini Map"
            >
              {/* Concentric Red Drop Layer Ripple Waves */}
              <span className="absolute -inset-1.5 rounded-full bg-red-500/25 animate-ping pointer-events-none" />
              <span className="absolute -inset-1 rounded-full border-2 border-red-500/40 animate-pulse pointer-events-none" />
              <span className="absolute inset-0 rounded-full bg-red-400/20" />
              
              {/* Red Map Pin / Drop Core */}
              <div className="relative z-10 flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-white shadow-sm">
                <MapPin className="w-3.5 h-3.5" />
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="nav-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-[#4A3428] hover:text-[#B97845] transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-overlay"
          className="fixed inset-0 z-30 bg-[#F7F2E8]/98 pt-[64px] px-6 pb-8 md:hidden flex flex-col justify-between backdrop-blur-md animate-fadeIn overflow-y-auto"
        >
          <div className="space-y-3.5 pt-4">
            <div className="text-[10px] font-sora font-semibold tracking-[0.18em] text-[#A39486] uppercase mb-2">
              DIRECTORY MENU
            </div>
            <button
              onClick={() => handleNavClick('portal-hero')}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              01 / HOME
            </button>
            <button
              onClick={() => handleNavClick('philosophy-section')}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              02 / OUR PHILOSOPHY
            </button>
            <button
              onClick={() => handleNavClick(undefined, onOpenCatalog)}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              03 / COFFEE COLLECTION
            </button>
            <button
              onClick={() => handleNavClick('eatery-section')}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              04 / MORNING EATERY & BAKERY
            </button>
            <button
              onClick={() => handleNavClick('reviews-section')}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              05 / COMMUNITY REVIEWS
            </button>
            <button
              onClick={() => handleNavClick(undefined, onOpenLocation)}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)] flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                </span>
                <span>06 / ROASTERY MINI MAP</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-sora font-semibold">PDX & NYC</span>
            </button>
            <button
              onClick={() => handleNavClick(undefined, onOpenJournal)}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              07 / JOURNAL & BREW GUIDES
            </button>
            <button
              onClick={() => handleNavClick(undefined, onOpenContact)}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              08 / CONTACT & SUPPORT
            </button>
            <button
              onClick={() => handleNavClick(undefined, onOpenAbout)}
              className="block w-full text-left py-2 text-[15px] font-syne font-semibold text-[#4A3428] hover:text-[#B97845] border-b border-[rgba(74,52,40,0.08)]"
            >
              09 / ABOUT US & ROASTERS
            </button>
          </div>

          <div className="pt-4 space-y-3">
            <button
              onClick={() => handleNavClick(undefined, onOpenCatalog)}
              className="w-full py-3.5 bg-[#4A3428] text-[#F7F2E8] font-sora font-semibold text-xs tracking-[0.14em] uppercase rounded-full text-center hover:bg-[#6B4632] transition-colors shadow-md"
            >
              EXPLORE COFFEE CATALOGUE
            </button>
            <div className="text-center text-[10.5px] text-[#A39486] font-sora">
              ROASTED FRESH WEEKLY IN MELBOURNE & PORTLAND
            </div>
          </div>
        </div>
      )}
    </>
  );
};
