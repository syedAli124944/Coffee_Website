/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Product, Cart, User, Order, EventItem, GrindType } from './types';
import { api } from './lib/api';
import { Navigation } from './components/Navigation';
import { PortalHero } from './components/PortalHero';
import { PhilosophySection } from './components/PhilosophySection';
import { CoffeeCollection } from './components/CoffeeCollection';
import { EaterySection } from './components/EaterySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ClosingSection } from './components/ClosingSection';
import { Footer } from './components/Footer';
import { AboutUsModal } from './components/AboutUsModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductCatalogModal } from './components/ProductCatalogModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { AuthModal } from './components/AuthModal';
import { AccountModal } from './components/AccountModal';
import { JournalModal } from './components/JournalModal';
import { ContactModal } from './components/ContactModal';
import { LocationModal } from './components/LocationModal';
import { EventBookingModal } from './components/EventBookingModal';
import { ScrollCoffeeCup } from './components/ScrollCoffeeCup';

export default function App() {
  // State management
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Cart | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Active Modals & Overlays
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Prevent background scrolling whenever any modal or drawer is open
  const isAnyModalOpen = Boolean(
    isCatalogOpen ||
    isAboutOpen ||
    isCartOpen ||
    isCheckoutOpen ||
    isAuthOpen ||
    isAccountOpen ||
    isJournalOpen ||
    isContactOpen ||
    isLocationOpen ||
    selectedProduct ||
    selectedEvent ||
    confirmedOrder
  );

  useEffect(() => {
    if (isAnyModalOpen) {
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (scrollBarWidth > 0) {
        document.body.style.paddingRight = `${scrollBarWidth}px`;
      }

      return () => {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      };
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
  }, [isAnyModalOpen]);

  // Initial Data Fetch
  useEffect(() => {
    // 1. Fetch Products
    api.getProducts().then((data) => setProducts(data));

    // 2. Fetch Cart
    api.getCart().then((c) => setCart(c));

    // 3. Fetch current user if token exists
    api.getMe().then((u) => {
      if (u) setCurrentUser(u);
    });
  }, []);

  // Cart Handlers
  const handleAddToCart = async (itemInput: {
    productId: string;
    size?: string;
    grindType?: GrindType;
    quantity?: number;
  }) => {
    const updatedCart = await api.addToCart(itemInput);
    setCart(updatedCart);
    showToast('Added to your coffee bag');
  };

  const handleQuickAddFromCard = (product: Product) => {
    handleAddToCart({
      productId: product.id,
      size: '250g',
      grindType: 'Whole Bean',
      quantity: 1
    });
  };

  const handleUpdateQuantity = async (id: string, qty: number) => {
    const updatedCart = await api.updateCartItem(id, { quantity: qty });
    setCart(updatedCart);
  };

  const handleRemoveCartItem = async (id: string) => {
    const updatedCart = await api.removeCartItem(id);
    setCart(updatedCart);
  };

  // Direct Checkout Handler
  const handleDirectCheckout = async (itemInput: {
    productId: string;
    size: string;
    grindType: GrindType;
    quantity: number;
  }) => {
    const updatedCart = await api.addToCart(itemInput);
    setCart(updatedCart);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (order: Order) => {
    setIsCheckoutOpen(false);
    setConfirmedOrder(order);
    api.getCart().then((c) => setCart(c));
  };

  // Smooth Scroll
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F2E8] text-[#4A3428] relative font-sora selection:bg-[#B97845]/20 selection:text-[#4A3428]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 bg-[#4A3428] text-[#F7F2E8] text-xs font-sora font-semibold tracking-wider uppercase rounded-full shadow-lg border border-[rgba(247,242,232,0.2)] animate-bounce flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B97845]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Fixed 58px Warm Translucent Navigation */}
      <Navigation
        cart={cart}
        currentUser={currentUser}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCatalog={() => setIsCatalogOpen(true)}
        onOpenJournal={() => setIsJournalOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenLocation={() => setIsLocationOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* Continuous Scroll-Driven Floating Artisanal Coffee Cup */}
      <ScrollCoffeeCup />

      {/* 1. Interactive Portal Hero with Split Wordmark & Opening Panels */}
      <PortalHero
        onExploreClick={() => scrollToSection('coffee-collection-section')}
        onStoryClick={() => scrollToSection('philosophy-section')}
      />

      {/* 2. Coffee Philosophy & Editorial Statement */}
      <PhilosophySection
        onExploreCoffee={() => scrollToSection('coffee-collection-section')}
        onReadJournal={() => setIsJournalOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* 3. Coffee Collection & Interactive Physical Throwable Card Deck */}
      <CoffeeCollection
        products={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onAddToCart={handleQuickAddFromCard}
        onOpenCatalog={() => setIsCatalogOpen(true)}
        onOpenBrewGuide={() => setIsJournalOpen(true)}
      />

      {/* 3B. Light Eatery & Morning Bakery Grid (Toasts, Brioche, Sweet Bread, Soufflé Pancakes, Croffles) */}
      <EaterySection
        onAddEateryItem={(eatery) => {
          handleAddToCart({
            productId: eatery.id,
            size: 'Single Serving',
            grindType: 'Whole Bean',
            quantity: 1
          });
        }}
        onExploreCoffee={() => setIsCatalogOpen(true)}
      />

      {/* 4. Community & Verified Patron Tasting Reviews */}
      <ReviewsSection
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onExploreCoffee={() => setIsCatalogOpen(true)}
      />

      {/* 5. Closing Section with Cropped Signature Wordmark */}
      <ClosingSection
        onShopClick={() => setIsCatalogOpen(true)}
        onContactClick={() => setIsContactOpen(true)}
        onOpenJournal={() => setIsJournalOpen(true)}
      />

      {/* 6. Comprehensive Editorial Footer */}
      <Footer
        onOpenCatalog={() => setIsCatalogOpen(true)}
        onOpenJournal={() => setIsJournalOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* Modals & Dialogs */}
      <AboutUsModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        onExploreCoffee={() => {
          setIsAboutOpen(false);
          setIsCatalogOpen(true);
        }}
      />
      <LocationModal
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
        onExploreCoffee={() => {
          setIsLocationOpen(false);
          setIsCatalogOpen(true);
        }}
      />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onDirectCheckout={handleDirectCheckout}
      />

      <ProductCatalogModal
        products={products.filter((p) => !p.id.startsWith('eat_'))}
        isOpen={isCatalogOpen}
        cart={cart}
        onClose={() => setIsCatalogOpen(false)}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectProduct={(p) => {
          setIsCatalogOpen(false);
          setSelectedProduct(p);
        }}
        onAddToCart={handleQuickAddFromCard}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onExploreProducts={() => setIsCatalogOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        cart={cart}
        currentUser={currentUser}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={handleOrderSuccess}
        onOpenAuth={() => {
          setIsCheckoutOpen(false);
          setIsAuthOpen(true);
        }}
      />

      <OrderConfirmationModal
        order={confirmedOrder}
        isOpen={!!confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onViewAccountOrders={() => {
          setConfirmedOrder(null);
          setIsAccountOpen(true);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(u) => {
          setCurrentUser(u);
          showToast(`Welcome back, ${u.name}`);
        }}
      />

      <AccountModal
        isOpen={isAccountOpen}
        currentUser={currentUser}
        onClose={() => setIsAccountOpen(false)}
        onLogout={async () => {
          await api.logout();
          setCurrentUser(null);
          showToast('Logged out');
        }}
      />

      <JournalModal
        isOpen={isJournalOpen}
        onClose={() => setIsJournalOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <EventBookingModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
