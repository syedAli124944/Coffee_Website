import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { Cart, GrindType } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cart: Cart | null;
  onClose: () => void;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onExploreProducts: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onExploreProducts
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const items = cart?.items || [];
  const subtotal = cart?.subtotal || 0;
  const freeThreshold = cart?.freeShippingThreshold || 50;
  const amountToFree = Math.max(0, freeThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeThreshold) * 100);

  return (
    <div
      id="cart-drawer-overlay"
      className="fixed inset-0 z-50 overflow-hidden bg-[#4A3428]/40 backdrop-blur-xs flex justify-end animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        id="cart-drawer-panel"
        className="w-full max-w-md bg-[#F7F2E8] h-full shadow-2xl flex flex-col border-l border-[rgba(74,52,40,0.18)] animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#6B4632]" />
            <h2 className="font-syne font-bold text-lg text-[#4A3428] uppercase tracking-tight">
              YOUR COFFEE BAG ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EDE3D2] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-3 bg-[#EDE3D2]/30 border-b border-[rgba(74,52,40,0.08)]">
          <div className="flex justify-between text-[11px] font-sora font-medium text-[#6B4632] mb-1.5">
            {amountToFree === 0 ? (
              <span className="text-[#7A856F] font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> FREE SHIPPING UNLOCKED
              </span>
            ) : (
              <span>Add ${amountToFree.toFixed(2)} more for Free Shipping</span>
            )}
            <span>${subtotal.toFixed(2)} / ${freeThreshold.toFixed(2)}</span>
          </div>
          <div className="h-1.5 w-full bg-[#EDE3D2] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 rounded-full ${
                amountToFree === 0 ? 'bg-[#7A856F]' : 'bg-[#B97845]'
              }`}
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 divide-y divide-[rgba(74,52,40,0.1)]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-16 h-16 rounded-full bg-[#EDE3D2] flex items-center justify-center text-[#806B5D]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="font-syne font-bold text-base text-[#4A3428]">Your bag is currently empty</p>
                <p className="text-xs font-sora text-[#806B5D] max-w-xs">
                  Explore our seasonal single-origin harvests and curated micro-lots.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onExploreProducts();
                }}
                className="px-6 py-2.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-wider uppercase rounded-full shadow-sm"
              >
                BROWSE COFFEES
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="py-4 flex gap-4 items-center">
                {/* Thumbnail */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#EDE3D2] shrink-0 border border-[rgba(74,52,40,0.1)]">
                  <img
                    src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop'}
                    alt={item.product?.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="font-syne font-bold text-sm text-[#4A3428] truncate">
                    {item.product?.name}
                  </h4>
                  <div className="text-[11px] font-sora text-[#806B5D] flex gap-2">
                    <span className="font-medium text-[#6B4632]">{item.size}</span>
                    <span>•</span>
                    <span className="truncate">{item.grindType}</span>
                  </div>
                  <div className="font-syne font-semibold text-sm text-[#4A3428]">
                    ${item.lineTotal.toFixed(2)}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-[#A39486] hover:text-[#B97845] transition-colors p-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center border border-[rgba(74,52,40,0.18)] rounded-full bg-[#EDE3D2]/70 px-1 py-0.5">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-[#F7F2E8] rounded-full text-[#4A3428]"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center font-syne text-xs font-bold text-[#4A3428]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-[#F7F2E8] rounded-full text-[#4A3428]"
                      aria-label="Increase"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[rgba(74,52,40,0.14)] bg-[#EDE3D2]/40 space-y-4">
            <div className="space-y-2 text-xs font-sora">
              <div className="flex justify-between text-[#806B5D]">
                <span>Subtotal</span>
                <span className="font-syne font-bold text-[#4A3428]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#806B5D]">
                <span>Estimated Shipping</span>
                <span>{cart?.shipping === 0 ? 'FREE' : `$${cart?.shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-syne font-bold text-base text-[#4A3428] pt-2 border-t border-[rgba(74,52,40,0.1)]">
                <span>Total</span>
                <span>${cart?.total.toFixed(2)} USD</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onCheckout();
              }}
              className="w-full py-3.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer text-center shadow-md flex items-center justify-center gap-2 active:scale-98"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B97845]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
