import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag, ArrowRight, Check, Coffee, Droplets, Flame, Scale } from 'lucide-react';
import { Product, GrindType } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: { productId: string; size: string; grindType: GrindType; quantity: number }) => void;
  onDirectCheckout: (item: { productId: string; size: string; grindType: GrindType; quantity: number }) => void;
}

const GRIND_OPTIONS: GrindType[] = [
  'Whole Bean',
  'Filter / Pour Over',
  'Espresso',
  'French Press',
  'Aeropress'
];

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onDirectCheckout
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('250g');
  const [selectedGrind, setSelectedGrind] = useState<GrindType>('Whole Bean');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  useEffect(() => {
    if (product?.variants?.[0]?.size) {
      setSelectedSize(product.variants[0].size);
      setActiveImageIdx(0);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const currentVariant = product.variants.find(v => v.size === selectedSize) || product.variants[0];
  const unitPrice = currentVariant ? currentVariant.price : product.basePrice;
  const totalPrice = (unitPrice * quantity).toFixed(2);

  const handleAdd = () => {
    onAddToCart({
      productId: product.id,
      size: selectedSize,
      grindType: selectedGrind,
      quantity
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1600);
  };

  const handleBuyNow = () => {
    onDirectCheckout({
      productId: product.id,
      size: selectedSize,
      grindType: selectedGrind,
      quantity
    });
  };

  return (
    <div
      id="product-detail-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#4A3428]/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-[#EDE3D2] hover:bg-[#F7F2E8] text-[#4A3428] border border-[rgba(74,52,40,0.14)] transition-all cursor-pointer focus:outline-none"
          aria-label="Close product view"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 bg-[#EDE3D2]/50 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[rgba(74,52,40,0.14)]">
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden bg-[#F7F2E8] border border-[rgba(74,52,40,0.1)]">
                <img
                  src={product.images[activeImageIdx] || product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-[#F7F2E8]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-sora font-semibold tracking-wider text-[#6B4632] uppercase border border-[rgba(74,52,40,0.1)]">
                  {product.roastLevel} ROAST
                </div>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIdx === idx
                          ? 'border-[#B97845] scale-105 shadow-sm'
                          : 'border-[rgba(74,52,40,0.12)] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop';
                        }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Micro Specs Under Image */}
            <div className="grid grid-cols-2 gap-3 pt-6 text-[11px] font-sora text-[#806B5D] border-t border-[rgba(74,52,40,0.1)] mt-4">
              <div>
                <span className="text-[#A39486] uppercase block text-[9.5px]">FARM / MILL</span>
                <span className="font-medium text-[#4A3428]">{product.farm}</span>
              </div>
              <div>
                <span className="text-[#A39486] uppercase block text-[9.5px]">ALTITUDE</span>
                <span className="font-medium text-[#4A3428]">{product.altitude}</span>
              </div>
              <div>
                <span className="text-[#A39486] uppercase block text-[9.5px]">PROCESS METHOD</span>
                <span className="font-medium text-[#4A3428]">{product.processMethod}</span>
              </div>
              <div>
                <span className="text-[#A39486] uppercase block text-[9.5px]">HARVEST</span>
                <span className="font-medium text-[#4A3428]">{product.harvestYear}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details, Selection & Add to Cart */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
            {/* Header Info */}
            <div>
              <div className="flex items-center gap-2 text-[10.5px] font-sora font-semibold tracking-[0.18em] text-[#806B5D] uppercase mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B97845]" />
                <span>{product.origin}</span>
              </div>
              <h2 id="product-title" className="font-syne font-extrabold text-2xl sm:text-3xl text-[#4A3428] tracking-tight">
                {product.name}
              </h2>
              <div className="text-xl sm:text-2xl font-syne font-bold text-[#6B4632] mt-1.5">
                ${unitPrice.toFixed(2)}
                <span className="text-xs font-sora font-normal text-[#806B5D] ml-2">USD</span>
              </div>
            </div>

            {/* Tasting Notes */}
            <div className="space-y-2">
              <span className="text-[10px] font-sora font-semibold tracking-[0.16em] uppercase text-[#A39486]">
                TASTING NOTES
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.tastingNotes.map((note, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-[#EDE3D2] text-[11px] font-sora font-medium text-[#6B4632] border border-[rgba(74,52,40,0.1)]"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Description & Narrative */}
            <p className="text-[13.5px] font-sora text-[#806B5D] leading-relaxed">
              {product.detailedStory}
            </p>

            {/* Flavor Profile Gauges */}
            <div className="p-4 bg-[#EDE3D2]/60 rounded-xl border border-[rgba(74,52,40,0.1)] space-y-2.5">
              <span className="text-[10px] font-sora font-semibold uppercase tracking-wider text-[#6B4632] block">
                FLAVOR BALANCE PROFILE
              </span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] font-sora">
                <div>
                  <div className="flex justify-between text-[#806B5D] mb-1">
                    <span>Acidity</span>
                    <span>{product.flavorProfile.acidity}/5</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F7F2E8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B97845] rounded-full"
                      style={{ width: `${(product.flavorProfile.acidity / 5) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[#806B5D] mb-1">
                    <span>Sweetness</span>
                    <span>{product.flavorProfile.sweetness}/5</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F7F2E8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B97845] rounded-full"
                      style={{ width: `${(product.flavorProfile.sweetness / 5) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[#806B5D] mb-1">
                    <span>Body</span>
                    <span>{product.flavorProfile.body}/5</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F7F2E8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#6B4632] rounded-full"
                      style={{ width: `${(product.flavorProfile.body / 5) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[#806B5D] mb-1">
                    <span>Roast Depth</span>
                    <span>{product.flavorProfile.roast}/5</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F7F2E8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#6B4632] rounded-full"
                      style={{ width: `${(product.flavorProfile.roast / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bag Size Selector */}
            <div className="space-y-2">
              <label className="text-[10.5px] font-sora font-semibold tracking-[0.16em] uppercase text-[#A39486] block">
                SELECT BAG WEIGHT
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {product.variants.map((variant) => (
                  <button
                    key={variant.size}
                    type="button"
                    onClick={() => setSelectedSize(variant.size)}
                    className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedSize === variant.size
                        ? 'bg-[#4A3428] text-[#F7F2E8] border-[#4A3428] shadow-sm font-semibold'
                        : 'bg-[#EDE3D2]/70 text-[#4A3428] border-[rgba(74,52,40,0.14)] hover:bg-[#EDE3D2]'
                    }`}
                  >
                    <div className="font-syne text-sm">{variant.size}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">${variant.price.toFixed(2)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Grind Type Selector */}
            <div className="space-y-2">
              <label className="text-[10.5px] font-sora font-semibold tracking-[0.16em] uppercase text-[#A39486] block">
                GRIND PROFILE
              </label>
              <select
                value={selectedGrind}
                onChange={(e) => setSelectedGrind(e.target.value as GrindType)}
                className="w-full px-4 py-2.5 bg-[#EDE3D2]/70 border border-[rgba(74,52,40,0.18)] rounded-xl font-sora text-xs text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845] cursor-pointer"
              >
                {GRIND_OPTIONS.map((g) => (
                  <option key={g} value={g} className="bg-[#F7F2E8]">
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-4">
                {/* Quantity */}
                <div className="flex items-center border border-[rgba(74,52,40,0.2)] rounded-full bg-[#EDE3D2]/80 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 rounded-full hover:bg-[#F7F2E8] text-[#4A3428] transition-colors focus:outline-none"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center font-syne font-bold text-sm text-[#4A3428]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 rounded-full hover:bg-[#F7F2E8] text-[#4A3428] transition-colors focus:outline-none"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAdd}
                  className={`flex-1 py-3 px-6 rounded-full font-sora text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-sm ${
                    isAdded
                      ? 'bg-[#7A856F] text-[#F7F2E8]'
                      : 'bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>ADDED TO BAG (${totalPrice})</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD TO BAG • ${totalPrice}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Instant Buy Now Button */}
              <button
                onClick={handleBuyNow}
                className="w-full py-3 rounded-full bg-[#B97845] hover:bg-[#a66a3a] text-[#F7F2E8] font-sora text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer text-center shadow-sm flex items-center justify-center gap-2"
              >
                <span>INSTANT CHECKOUT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
