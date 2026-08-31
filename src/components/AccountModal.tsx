import React, { useEffect, useState } from 'react';
import { X, User, Package, MapPin, LogOut, Clock, Truck, CheckCircle2, ChevronRight } from 'lucide-react';
import { User as UserType, Order } from '../types';
import { api } from '../lib/api';

interface AccountModalProps {
  isOpen: boolean;
  currentUser: UserType | null;
  onClose: () => void;
  onLogout: () => void;
  onSelectOrderDetails?: (order: Order) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  currentUser,
  onClose,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!currentUser) return;
    setLoadingOrders(true);
    api.getOrders({ customerId: currentUser.id, email: currentUser.email })
      .then((data) => {
        setOrders(data);
        setLoadingOrders(false);
      })
      .catch(() => setLoadingOrders(false));
  }, [currentUser]);

  if (!isOpen || !currentUser) return null;

  return (
    <div
      id="account-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6 flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#4A3428] text-[#F7F2E8] flex items-center justify-center font-syne font-bold">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-syne font-bold text-xl text-[#4A3428]">
                {currentUser.name}
              </h2>
              <p className="text-xs font-sora text-[#806B5D]">{currentUser.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="px-3 py-1.5 rounded-full bg-[#EDE3D2] hover:bg-[#EDE3D2]/70 text-[#6B4632] text-xs font-sora font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>SIGN OUT</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#EDE3D2] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="grid grid-cols-3 text-center text-xs font-sora font-semibold uppercase tracking-wider border-b border-[rgba(74,52,40,0.1)]">
          <button
            onClick={() => {
              setActiveTab('orders');
              setSelectedOrder(null);
            }}
            className={`py-3 transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#F7F2E8] text-[#B97845] border-b-2 border-[#B97845]'
                : 'bg-[#EDE3D2]/40 text-[#806B5D]'
            }`}
          >
            Orders ({orders.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('profile');
              setSelectedOrder(null);
            }}
            className={`py-3 transition-colors ${
              activeTab === 'profile'
                ? 'bg-[#F7F2E8] text-[#B97845] border-b-2 border-[#B97845]'
                : 'bg-[#EDE3D2]/40 text-[#806B5D]'
            }`}
          >
            Preferences
          </button>
          <button
            onClick={() => {
              setActiveTab('addresses');
              setSelectedOrder(null);
            }}
            className={`py-3 transition-colors ${
              activeTab === 'addresses'
                ? 'bg-[#F7F2E8] text-[#B97845] border-b-2 border-[#B97845]'
                : 'bg-[#EDE3D2]/40 text-[#806B5D]'
            }`}
          >
            Addresses
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {selectedOrder ? (
                // Detailed Order Inspector View
                <div className="space-y-5 animate-fadeIn">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-xs font-sora text-[#B97845] hover:underline font-semibold flex items-center gap-1"
                  >
                    ← Back to all orders
                  </button>

                  <div className="p-5 bg-[#EDE3D2]/60 rounded-2xl border border-[rgba(74,52,40,0.12)] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(74,52,40,0.1)] pb-3">
                      <div>
                        <div className="font-mono text-sm font-bold text-[#4A3428]">
                          {selectedOrder.orderNumber}
                        </div>
                        <div className="text-[11px] font-sora text-[#806B5D]">
                          Placed on {new Date(selectedOrder.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#7A856F]/15 border border-[#7A856F]/30 text-[#7A856F] text-[11px] font-sora font-semibold uppercase">
                        {selectedOrder.orderStatus}
                      </span>
                    </div>

                    <div className="divide-y divide-[rgba(74,52,40,0.08)]">
                      {selectedOrder.items.map((it, idx) => (
                        <div key={idx} className="py-2.5 flex items-center justify-between text-xs font-sora">
                          <div>
                            <span className="font-syne font-bold text-[#4A3428] block">{it.productName}</span>
                            <span className="text-[#806B5D]">{it.size} • {it.grindType} (x{it.quantity})</span>
                          </div>
                          <span className="font-syne font-bold text-[#4A3428]">${it.lineTotal.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[rgba(74,52,40,0.1)] flex justify-between font-syne font-bold text-base text-[#4A3428]">
                      <span>Total</span>
                      <span>${selectedOrder.total.toFixed(2)} USD</span>
                    </div>

                    {selectedOrder.trackingNumber && (
                      <div className="p-3 bg-[#F7F2E8] rounded-xl border border-[rgba(74,52,40,0.1)] text-xs font-sora flex items-center justify-between">
                        <span className="text-[#806B5D]">Carrier Tracking Number:</span>
                        <span className="font-mono font-semibold text-[#6B4632]">{selectedOrder.trackingNumber}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : loadingOrders ? (
                <div className="text-center py-12 text-xs font-sora text-[#806B5D]">
                  Loading your orders...
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <Package className="w-8 h-8 text-[#A39486] mx-auto" />
                  <p className="font-syne font-bold text-[#4A3428]">No orders found</p>
                  <p className="text-xs font-sora text-[#806B5D]">
                    You haven't placed any coffee orders yet.
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="p-4 sm:p-5 bg-[#EDE3D2]/50 hover:bg-[#EDE3D2] rounded-2xl border border-[rgba(74,52,40,0.12)] flex items-center justify-between gap-4 transition-all cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm text-[#4A3428]">
                          {order.orderNumber}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#7A856F]/15 text-[#7A856F] text-[10px] font-sora font-semibold uppercase">
                          {order.orderStatus}
                        </span>
                      </div>
                      <div className="text-[11.5px] font-sora text-[#806B5D]">
                        {order.items.length} item(s) • ${order.total.toFixed(2)} USD •{' '}
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <ChevronRight className="w-4 h-4 text-[#806B5D]" />
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="p-5 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.12)] space-y-3">
                <h3 className="font-syne font-bold text-sm text-[#4A3428] uppercase">
                  MEMBER SUBSCRIPTION & ROAST PREFERENCES
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sora text-[#806B5D]">
                  <div>
                    <span className="text-[10px] text-[#A39486] uppercase block">Favorite Origin</span>
                    <span className="font-medium text-[#4A3428]">Ethiopian Yirgacheffe & Washed Geisha</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#A39486] uppercase block">Default Grind Method</span>
                    <span className="font-medium text-[#4A3428]">V60 Pour Over (Medium-Fine)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#A39486] uppercase block">Roast Cadence</span>
                    <span className="font-medium text-[#4A3428]">Weekly Small-Batch Rotation</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#A39486] uppercase block">Direct Trade Loyalty Tier</span>
                    <span className="font-medium text-[#7A856F]">Reserve Cupper (Level 2)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="p-5 bg-[#EDE3D2]/50 rounded-2xl border border-[rgba(74,52,40,0.12)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-syne font-bold text-sm text-[#4A3428]">DEFAULT DELIVERY ADDRESS</span>
                  <span className="text-[10px] font-sora font-semibold text-[#7A856F] bg-[#7A856F]/10 px-2 py-0.5 rounded">
                    PRIMARY
                  </span>
                </div>
                <div className="text-xs font-sora text-[#806B5D] leading-relaxed">
                  {currentUser.savedAddresses?.[0]?.addressLine1 || '452 Roastery Lane, Apt 3B'}<br />
                  {currentUser.savedAddresses?.[0]?.city || 'Portland'}, {currentUser.savedAddresses?.[0]?.state || 'OR'} {currentUser.savedAddresses?.[0]?.postalCode || '97201'}<br />
                  {currentUser.savedAddresses?.[0]?.country || 'United States'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
