import React, { useState, useEffect } from 'react';
import { X, Lock, CreditCard, CheckCircle2, ShieldCheck, ArrowRight, Truck, Coffee } from 'lucide-react';
import { Cart, DeliveryAddress, Order, User } from '../types';
import { api } from '../lib/api';

interface CheckoutModalProps {
  isOpen: boolean;
  cart: Cart | null;
  currentUser: User | null;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
  onOpenAuth: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  cart,
  currentUser,
  onClose,
  onOrderSuccess,
  onOpenAuth
}) => {
  const [step, setStep] = useState<'details' | 'payment'>('details');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form Fields
  const [formData, setFormData] = useState<DeliveryAddress>({
    fullName: currentUser?.name || 'Julian Vance',
    email: currentUser?.email || 'client@brewcoffee.com',
    phone: currentUser?.phone || '+1 (555) 382-9912',
    addressLine1: '452 Roastery Lane, Apt 3B',
    addressLine2: '',
    city: 'Portland',
    state: 'OR',
    postalCode: '97201',
    country: 'United States'
  });

  // Stripe Card Details
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        fullName: currentUser.name || prev.fullName,
        email: currentUser.email || prev.email,
        phone: currentUser.phone || prev.phone
      }));
    }
  }, [currentUser]);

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
  const shipping = cart?.shipping || 0;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + shipping + tax).toFixed(2));

  const handleInputChange = (field: keyof DeliveryAddress, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.addressLine1 || !formData.city || !formData.postalCode) {
      setErrorMessage('Please fill in all required delivery fields.');
      return;
    }
    setErrorMessage(null);
    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage(null);

    try {
      // 1. Create / Verify Payment Intent server-side
      const intentRes = await api.createPaymentIntent(total);
      if (!intentRes.success) {
        throw new Error(intentRes.error || 'Payment gateway initialization failed');
      }

      // 2. Execute server-authoritative checkout
      const checkoutRes = await api.checkout({
        deliveryAddress: formData,
        items,
        customerId: currentUser?.id || 'guest_' + Date.now(),
        customerEmail: formData.email,
        customerName: formData.fullName
      });

      if (!checkoutRes.success || !checkoutRes.order) {
        throw new Error(checkoutRes.error || 'Order processing failed');
      }

      // Success
      setIsProcessing(false);
      onOrderSuccess(checkoutRes.order);
    } catch (err: any) {
      setIsProcessing(false);
      setErrorMessage(err.message || 'An unexpected error occurred during payment.');
    }
  };

  return (
    <div
      id="checkout-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-[#EDE3D2] border border-[rgba(74,52,40,0.12)] text-[#6B4632]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-sora font-semibold tracking-widest text-[#806B5D] uppercase">
                SECURE 256-BIT ENCRYPTED CHECKOUT
              </div>
              <h2 className="font-syne font-bold text-xl sm:text-2xl text-[#4A3428]">
                {step === 'details' ? 'DELIVERY & RECIPIENT' : 'PAYMENT & CONFIRMATION'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EDE3D2] text-[#4A3428] transition-colors focus:outline-none cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Step Bar */}
        <div className="grid grid-cols-2 text-center text-xs font-sora font-semibold uppercase tracking-wider border-b border-[rgba(74,52,40,0.1)]">
          <div
            onClick={() => setStep('details')}
            className={`py-3 cursor-pointer transition-colors ${
              step === 'details'
                ? 'bg-[#F7F2E8] text-[#B97845] border-b-2 border-[#B97845]'
                : 'bg-[#EDE3D2]/40 text-[#806B5D]'
            }`}
          >
            1. Shipping Address
          </div>
          <div
            className={`py-3 ${
              step === 'payment'
                ? 'bg-[#F7F2E8] text-[#B97845] border-b-2 border-[#B97845]'
                : 'bg-[#EDE3D2]/40 text-[#806B5D]'
            }`}
          >
            2. Stripe Card Payment
          </div>
        </div>

        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-red-100/80 border border-red-300 text-red-800 text-xs font-sora">
            {errorMessage}
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {step === 'details' ? (
            <form onSubmit={handleDetailsSubmit} className="space-y-6">
              {/* Account Quick Alert if not logged in */}
              {!currentUser && (
                <div className="p-3.5 bg-[#EDE3D2]/60 rounded-xl border border-[rgba(74,52,40,0.12)] flex items-center justify-between text-xs font-sora">
                  <span className="text-[#6B4632]">Already have a BREW. account?</span>
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="text-[#B97845] font-semibold hover:underline"
                  >
                    Log In for 1-Click Checkout
                  </button>
                </div>
              )}

              {/* Contact Information */}
              <div className="space-y-3">
                <h3 className="font-syne font-bold text-sm text-[#4A3428] uppercase tracking-wider">
                  CONTACT DETAILS
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                      Email Address (For Tracking) *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                      Phone Number (Delivery Notifications)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="space-y-3 pt-2">
                <h3 className="font-syne font-bold text-sm text-[#4A3428] uppercase tracking-wider">
                  DELIVERY ADDRESS
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="123 Coffee Roasters Way"
                      value={formData.addressLine1}
                      onChange={(e) => handleInputChange('addressLine1', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                      Apartment, Suite, Unit (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.addressLine2 || ''}
                      onChange={(e) => handleInputChange('addressLine2', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                        State / Province *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-sora text-[#806B5D] uppercase block mb-1">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange('postalCode', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.16)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit to Step 2 */}
              <div className="pt-4 flex items-center justify-between border-t border-[rgba(74,52,40,0.1)]">
                <div>
                  <span className="text-xs text-[#806B5D]">Total to pay:</span>
                  <div className="font-syne font-bold text-lg text-[#4A3428]">${total.toFixed(2)} USD</div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase rounded-full transition-all duration-200 cursor-pointer flex items-center gap-2"
                >
                  <span>CONTINUE TO PAYMENT</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B97845]" />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              {/* Order Summary Recap */}
              <div className="p-4 bg-[#EDE3D2]/60 rounded-2xl border border-[rgba(74,52,40,0.12)] space-y-2">
                <div className="flex items-center justify-between text-xs font-sora text-[#6B4632]">
                  <span className="font-semibold">Shipping To:</span>
                  <span>{formData.fullName}, {formData.city}, {formData.state}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-sora text-[#806B5D]">
                  <span>Items:</span>
                  <span>{items.length} specialty coffees</span>
                </div>
                <div className="flex items-center justify-between font-syne font-bold text-base text-[#4A3428] pt-2 border-t border-[rgba(74,52,40,0.1)]">
                  <span>Authorized Total</span>
                  <span>${total.toFixed(2)} USD</span>
                </div>
              </div>

              {/* Stripe Card Sheet */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-syne font-bold text-sm text-[#4A3428] uppercase tracking-wider flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#B97845]" />
                    <span>CREDIT / DEBIT CARD (STRIPE)</span>
                  </h3>
                  <span className="text-[10px] font-sora font-semibold text-[#7A856F] bg-[#7A856F]/10 px-2 py-0.5 rounded">
                    TEST MODE ACTIVE
                  </span>
                </div>

                <div className="p-4 bg-[#EDE3D2]/80 rounded-2xl border border-[rgba(74,52,40,0.2)] space-y-3">
                  <div>
                    <label className="text-[10.5px] font-sora text-[#806B5D] uppercase block mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.18)] rounded-xl font-mono text-xs text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                      placeholder="4242 4242 4242 4242"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10.5px] font-sora text-[#806B5D] uppercase block mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.18)] rounded-xl font-mono text-xs text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="text-[10.5px] font-sora text-[#806B5D] uppercase block mb-1">
                        CVC Security Code
                      </label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.18)] rounded-xl font-mono text-xs text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                        placeholder="123"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-sora text-[#806B5D]">
                  <ShieldCheck className="w-4 h-4 text-[#7A856F]" />
                  <span>Stripe uses end-to-end tokenization. Your card number is never stored in plaintext.</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center justify-between border-t border-[rgba(74,52,40,0.1)]">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="text-xs font-sora text-[#806B5D] hover:text-[#4A3428] font-semibold"
                >
                  ← Edit Address
                </button>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-8 py-3.5 bg-[#4A3428] hover:bg-[#6B4632] disabled:opacity-60 text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.16em] uppercase rounded-full transition-all duration-200 cursor-pointer shadow-md flex items-center gap-2"
                >
                  {isProcessing ? (
                    <span>AUTHORIZING PAYMENT...</span>
                  ) : (
                    <span>PAY ${total.toFixed(2)} USD</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
