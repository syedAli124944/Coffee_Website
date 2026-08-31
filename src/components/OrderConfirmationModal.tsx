import React, { useEffect } from 'react';
import { CheckCircle, Package, Truck, Calendar, MapPin, ArrowRight, X, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Order } from '../types';

interface OrderConfirmationModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onViewAccountOrders: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  isOpen,
  onClose,
  onViewAccountOrders
}) => {
  useEffect(() => {
    if (isOpen && order) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#B97845', '#7A856F', '#6B4632', '#EDE3D2']
        });
      } catch {
        // Safe fallback if canvas not available
      }
    }
  }, [isOpen, order]);

  useEffect(() => {
    if (!isOpen || !order) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, order, onClose]);

  if (!isOpen || !order) return null;

  return (
    <div
      id="order-confirmation-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-8 bg-[#EDE3D2]/70 border-b border-[rgba(74,52,40,0.12)] text-center relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#F7F2E8] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-full bg-[#7A856F]/15 border border-[#7A856F]/30 mx-auto flex items-center justify-center text-[#7A856F] mb-3">
            <CheckCircle className="w-7 h-7" />
          </div>

          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-sora font-semibold tracking-[0.2em] text-[#6B4632] uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#B97845]" />
            <span>ORDER CONFIRMED & DISPATCH SCHEDULED</span>
          </div>

          <h2 className="font-syne font-extrabold text-2xl sm:text-3xl text-[#4A3428] tracking-tight">
            THANK YOU, {order.customerName.split(' ')[0].toUpperCase()}
          </h2>

          <p className="text-xs font-sora text-[#806B5D] mt-1">
            Order Reference: <strong className="text-[#4A3428] font-mono">{order.orderNumber}</strong>
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Order Tracking Progress Bar */}
          <div className="p-4 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.1)] space-y-3">
            <div className="text-[10px] font-sora font-semibold uppercase tracking-wider text-[#806B5D]">
              ROASTERY STATUS: <span className="text-[#7A856F]">PAYMENT VERIFIED & QUEUED</span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-sora">
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-[#7A856F] rounded-full" />
                <span className="font-semibold text-[#4A3428]">Paid</span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-[#B97845] rounded-full animate-pulse" />
                <span className="font-semibold text-[#6B4632]">Roasting</span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-[#EDE3D2] rounded-full" />
                <span className="text-[#A39486]">Packing</span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-[#EDE3D2] rounded-full" />
                <span className="text-[#A39486]">Dispatched</span>
              </div>
            </div>
          </div>

          {/* Purchased Items List */}
          <div className="space-y-3">
            <h3 className="text-xs font-sora font-semibold uppercase tracking-wider text-[#806B5D]">
              ORDER ITEMS ({order.items.length})
            </h3>
            <div className="divide-y divide-[rgba(74,52,40,0.1)] border-y border-[rgba(74,52,40,0.1)]">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#EDE3D2] overflow-hidden shrink-0 border border-[rgba(74,52,40,0.1)]">
                      <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="font-syne font-bold text-sm text-[#4A3428]">{item.productName}</div>
                      <div className="text-[11px] font-sora text-[#806B5D]">
                        {item.size} • {item.grindType} • Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                  <div className="font-syne font-bold text-sm text-[#4A3428]">
                    ${item.lineTotal.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery & Financial Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sora">
            <div className="p-4 bg-[#EDE3D2]/40 rounded-xl border border-[rgba(74,52,40,0.1)] space-y-1">
              <span className="text-[10px] font-semibold text-[#A39486] uppercase block">
                SHIPPING DESTINATION
              </span>
              <div className="font-medium text-[#4A3428]">{order.deliveryAddress.fullName}</div>
              <div className="text-[#806B5D]">{order.deliveryAddress.addressLine1}</div>
              <div className="text-[#806B5D]">
                {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.postalCode}
              </div>
            </div>

            <div className="p-4 bg-[#EDE3D2]/40 rounded-xl border border-[rgba(74,52,40,0.1)] space-y-1">
              <span className="text-[10px] font-semibold text-[#A39486] uppercase block">
                PAYMENT BREAKDOWN
              </span>
              <div className="flex justify-between text-[#806B5D]">
                <span>Subtotal:</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#806B5D]">
                <span>Shipping:</span>
                <span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-syne font-bold text-sm text-[#4A3428] pt-1 border-t border-[rgba(74,52,40,0.1)]">
                <span>Total Paid:</span>
                <span>${order.total.toFixed(2)} USD</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                onViewAccountOrders();
              }}
              className="flex-1 py-3 px-6 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-wider uppercase rounded-full transition-all text-center cursor-pointer shadow-sm"
            >
              VIEW ORDER IN ACCOUNT
            </button>

            <button
              onClick={onClose}
              className="px-6 py-3 bg-[#EDE3D2] hover:bg-[#EDE3D2]/80 text-[#4A3428] font-sora text-xs font-semibold tracking-wider uppercase rounded-full border border-[rgba(74,52,40,0.2)] transition-all text-center cursor-pointer"
            >
              CONTINUE BROWSING
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
