import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { getColorVisualEffect } from '../utils/colorEffects';
import { X, Heart, Shield, Truck, RotateCcw, Check, Plus, Minus, AlertCircle, PackagePlus } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  initialColor?: string;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialColor,
  onClose,
}) => {
  const {
    formatPrice,
    addToCart,
    isInWishlist,
    toggleWishlist,
    setCurrentPage,
    isOwnerMode,
    setIsAddProductModalOpen,
    updateProductStock,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState<string>(
    initialColor || product?.colors?.[0]?.name || ''
  );
  const [selectedSize, setSelectedSize] = useState<string>(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [isSuccessAdded, setIsSuccessAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor || product.colors?.[0]?.name || '');
      setSelectedSize(product.sizes?.[0] || '');
      setQuantity(1);
      setIsSuccessAdded(false);
    }
  }, [product?.id, initialColor]);

  if (!product) return null;

  const isFavorited = isInWishlist(product.id);
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= product.lowStockThreshold;

  const activeColorIndex =
    product.colors?.findIndex((c) => c.name === selectedColor) ?? -1;
  const activeColorObj =
    activeColorIndex >= 0 && product.colors
      ? product.colors[activeColorIndex]
      : product.colors?.[0];

  const displayImage = activeColorObj?.image || product.image;
  const hasDedicatedImage = Boolean(activeColorObj?.image);

  const colorEffect = getColorVisualEffect(
    selectedColor,
    activeColorObj?.hex || '#1c1917',
    activeColorIndex
  );

  const handleAdd = () => {
    if (isOutOfStock) return;
    const ok = addToCart(product, quantity, selectedColor, selectedSize);
    if (ok) {
      setIsSuccessAdded(true);
      setTimeout(() => {
        setIsSuccessAdded(false);
      }, 1500);
    }
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity, selectedColor, selectedSize);
    onClose();
    setCurrentPage('checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-stone-950/60 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[94vh] flex flex-col md:block"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 p-2 rounded-full bg-white/95 text-stone-700 hover:text-stone-950 shadow-md border border-stone-200 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 overflow-y-auto md:overflow-visible">
          {/* Gallery Stage Left */}
          <div className="relative bg-stone-100 min-h-[260px] sm:min-h-[320px] md:min-h-full flex items-center justify-center overflow-hidden shrink-0">
            <img
              key={displayImage}
              src={displayImage}
              alt={`${product.name}${selectedColor ? ` - ${selectedColor}` : ''}`}
              referrerPolicy="no-referrer"
              style={hasDedicatedImage ? undefined : { filter: colorEffect.filter }}
              className="w-full h-full object-cover object-center max-h-[340px] md:max-h-[540px] transition-all duration-300"
            />
            {/* Dynamic Color Blend Overlay only when no dedicated variant image */}
            {!hasDedicatedImage && (
              <div
                className="absolute inset-0 pointer-events-none transition-all duration-500"
                style={{
                  backgroundColor: colorEffect.overlayColor,
                  mixBlendMode: colorEffect.mixBlendMode,
                }}
              />
            )}

            <div className="absolute top-3 left-3 text-[11px] sm:text-xs font-mono text-stone-700 bg-white/85 backdrop-blur-sm px-2.5 py-1 rounded shadow-2xs">
              SKU: {product.sku}
            </div>

            {/* Active Color Variant Pill on Image Stage */}
            {selectedColor && activeColorObj && (
              <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-stone-950/85 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[11px] font-medium shadow-md border border-white/15 transition-all duration-300">
                <span
                  className="w-3 h-3 rounded-full border border-white/60 shrink-0"
                  style={{ backgroundColor: activeColorObj.hex }}
                />
                <span>{selectedColor}</span>
              </div>
            )}

            {/* Quick Variant Thumbnails inside Stage if multiple color images exist */}
            {product.colors && product.colors.length > 1 && (
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-white/85 backdrop-blur-md p-1 rounded-lg shadow-md border border-stone-200/80">
                {product.colors.map((c) => {
                  const isActive = selectedColor === c.name;
                  return (
                    <button
                      key={`thumb-${c.name}`}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`w-8 h-8 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                        isActive ? 'border-stone-950 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={c.image || product.image}
                        alt={c.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Contiguous Purchase Module Right */}
          <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div className="space-y-4">
              {/* Category & Stock */}
              <div className="flex items-center justify-between text-xs text-stone-500 pr-8 md:pr-0">
                <span className="uppercase tracking-wider font-semibold">{product.category}</span>
                {isOutOfStock ? (
                  <span className="text-rose-700 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> Out of stock
                  </span>
                ) : isLowStock ? (
                  <span className="text-amber-700 font-medium">
                    Only {product.stock} remaining in stock
                  </span>
                ) : (
                  <span className="text-emerald-700 font-medium">
                    In Stock ({product.stock} units available)
                  </span>
                )}
              </div>

              {/* Title & Tagline */}
              <div>
                <h2 className="text-xl md:text-2xl font-serif text-stone-900 leading-tight">
                  {product.name}
                </h2>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  {product.tagline}
                </p>
              </div>

              {/* Price & Rating */}
              <div className="flex items-center justify-between py-2 border-y border-stone-100">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-stone-950 font-mono tabular-nums">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-stone-400 line-through font-mono tabular-nums">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="text-xs text-stone-600 font-mono">
                  <span className="text-amber-600 font-semibold">★ {product.rating}</span>
                  <span className="text-stone-400 ml-1">({product.reviewsCount} verified reviews)</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-stone-600 leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection if available */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600 font-medium">Shade / Color:</span>
                    <span className="text-stone-900 font-semibold">{selectedColor}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((c) => {
                      const isActive = selectedColor === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-8 h-8 rounded-full border-2 transition-all p-0.5 cursor-pointer ${
                            isActive
                              ? 'border-stone-950 scale-110 shadow-sm'
                              : 'border-stone-200 hover:border-stone-400 hover:scale-105'
                          }`}
                          title={`Select ${c.name}`}
                          aria-label={`Select color ${c.name}`}
                        >
                          <span
                            className="w-full h-full rounded-full block border border-black/15"
                            style={{ backgroundColor: c.hex }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Size Selection if available */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600 font-medium">Dimension / Size:</span>
                    <span className="text-stone-900 font-semibold">{selectedSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md border transition-colors cursor-pointer ${
                          selectedSize === s
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Stepper & Stock Check */}
              {!isOutOfStock && (
                <div className="flex items-center gap-4 pt-2">
                  <span className="text-xs text-stone-600 font-medium">Quantity:</span>
                  <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-stone-50">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="p-2 text-stone-600 hover:text-stone-950 disabled:opacity-40 transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-xs font-mono font-semibold text-stone-900 tabular-nums">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                      className="p-2 text-stone-600 hover:text-stone-950 disabled:opacity-40 transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-6 space-y-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAdd}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer ${
                    isOutOfStock
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      : isSuccessAdded
                      ? 'bg-emerald-800 text-white'
                      : 'bg-stone-950 hover:bg-stone-800 text-white'
                  }`}
                >
                  {isSuccessAdded ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Shopping Bag
                    </>
                  ) : isOutOfStock ? (
                    'Sold Out'
                  ) : (
                    'Add to Shopping Bag'
                  )}
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                    isFavorited
                      ? 'border-stone-900 bg-stone-900 text-amber-400'
                      : 'border-stone-200 hover:border-stone-400 text-stone-700 bg-white'
                  }`}
                  aria-label="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                </button>
              </div>

              {!isOutOfStock && (
                <button
                  onClick={handleBuyNow}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-medium text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors cursor-pointer"
                >
                  Instant Checkout with Payment Gateway →
                </button>
              )}

              {/* Owner-Only Quick Controls (Only shown on authorized owner PC) */}
              {isOwnerMode && (
                <div className="pt-3 border-t border-amber-200/70 flex items-center justify-between gap-2 bg-amber-50/80 px-3 py-2 rounded-xl border">
                  <span className="text-[11px] font-mono font-semibold text-amber-900 uppercase tracking-wider">
                    Owner PC
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateProductStock(product.id, 5, 'Owner quick +5 restock')}
                      className="px-2.5 py-1 bg-white hover:bg-amber-100 text-amber-950 border border-amber-300 rounded-md text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <PackagePlus className="w-3 h-3" />
                      <span>+5 Stock</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        setIsAddProductModalOpen(true);
                      }}
                      className="px-2.5 py-1 bg-stone-950 hover:bg-stone-800 text-white rounded-md text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Product</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Guarantees */}
              <div className="pt-3 border-t border-stone-100 grid grid-cols-3 gap-2 text-[11px] text-stone-500">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <span>Insured Courier</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <span>Authentic Cert.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <span>30-Day Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
