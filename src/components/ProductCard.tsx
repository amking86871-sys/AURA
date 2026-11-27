import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { getColorVisualEffect } from '../utils/colorEffects';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product, selectedColor?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { formatPrice, addToCart, isInWishlist, toggleWishlist, setSelectedProductId } = useStore();
  const [imageLoaded, setImageLoaded] = useState(true);
  const [justAdded, setJustAdded] = useState(false);
  const [activeColor, setActiveColor] = useState<string>(product.colors?.[0]?.name || '');

  const isFavorited = isInWishlist(product.id);
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= product.lowStockThreshold;

  const activeColorIndex =
    product.colors?.findIndex((c) => c.name === activeColor) ?? -1;
  const activeColorObj =
    activeColorIndex >= 0 && product.colors
      ? product.colors[activeColorIndex]
      : product.colors?.[0];

  const displayImage = activeColorObj?.image || product.image;
  const hasDedicatedImage = Boolean(activeColorObj?.image);

  const colorEffect = getColorVisualEffect(
    activeColor,
    activeColorObj?.hex || '#1c1917',
    activeColorIndex
  );

  const savingsPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    const ok = addToCart(product, 1, activeColor || product.colors?.[0]?.name, product.sizes?.[0]);
    if (ok) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1400);
    }
  };

  const handleCardClick = () => {
    if (onQuickView) {
      onQuickView(product, activeColor || undefined);
    } else {
      setSelectedProductId(product.id);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className="group cursor-pointer bg-white border border-stone-200/90 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-stone-300"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-4/3 bg-stone-100 overflow-hidden">
        {imageLoaded ? (
          <>
            <img
              key={displayImage}
              src={displayImage}
              alt={`${product.name}${activeColor ? ` - ${activeColor}` : ''}`}
              referrerPolicy="no-referrer"
              onError={() => setImageLoaded(false)}
              style={hasDedicatedImage ? undefined : { filter: colorEffect.filter }}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            {!hasDedicatedImage && (
              <div
                className="absolute inset-0 pointer-events-none transition-all duration-500"
                style={{
                  backgroundColor: colorEffect.overlayColor,
                  mixBlendMode: colorEffect.mixBlendMode,
                }}
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-stone-100 text-stone-500 p-4 text-center">
            <span className="text-[11px] font-mono uppercase tracking-widest">{product.category}</span>
            <span className="text-xs text-stone-700 font-medium mt-1">{product.name}</span>
          </div>
        )}

        {/* Wishlist Action */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
            isFavorited
              ? 'bg-stone-950 text-amber-400'
              : 'bg-white/85 text-stone-700 hover:bg-white hover:text-stone-950 shadow-xs'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Desktop Quick Actions Bar */}
        <div className="hidden sm:flex absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onQuickView) onQuickView(product, activeColor || undefined);
            }}
            className="flex-1 bg-white/95 hover:bg-white text-stone-900 text-xs font-semibold py-2 px-3 rounded-lg shadow-md transition-colors flex items-center justify-center gap-1.5 backdrop-blur-sm cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick Inspect</span>
          </button>

          {!isOutOfStock && (
            <button
              onClick={handleAddToCart}
              aria-label="Add to bag"
              className={`px-3 py-2 rounded-lg text-xs font-semibold shadow-md transition-colors flex items-center justify-center cursor-pointer ${
                justAdded
                  ? 'bg-emerald-700 text-white'
                  : 'bg-stone-950 hover:bg-stone-800 text-white'
              }`}
            >
              {justAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Product Body Content */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          {/* Clean Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-[11px] text-stone-500">
            <span className="uppercase tracking-wider font-medium truncate">
              {product.subcategory || product.category}
            </span>
            {isOutOfStock ? (
              <span className="text-stone-400 font-medium shrink-0">Sold Out</span>
            ) : isLowStock ? (
              <span className="text-amber-700 font-medium shrink-0">{product.stock} left</span>
            ) : (
              <span className="text-stone-400 font-mono shrink-0">{product.stock} in stock</span>
            )}
          </div>

          <h3 className="text-xs sm:text-sm font-semibold text-stone-950 leading-snug group-hover:text-amber-900 transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-[11px] sm:text-xs text-stone-500 line-clamp-2 leading-relaxed min-h-[2.25rem]">
            {product.tagline}
          </p>

          {/* Interactive Color Swatches or Edition Note */}
          {product.colors && product.colors.length > 0 ? (
            <div
              className="flex items-center gap-1.5 pt-1 min-h-[24px]"
              onClick={(e) => e.stopPropagation()}
            >
              {product.colors.map((c) => {
                const isSelected = activeColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveColor(c.name);
                    }}
                    title={c.name}
                    aria-label={`Preview ${c.name}`}
                    className={`w-4 h-4 rounded-full border transition-all p-0.5 cursor-pointer ${
                      isSelected
                        ? 'border-stone-950 scale-115'
                        : 'border-stone-300 hover:border-stone-500 hover:scale-110'
                    }`}
                  >
                    <span
                      className="w-full h-full rounded-full block"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                );
              })}
              <span className="text-[10px] text-stone-400 ml-1 truncate">
                {activeColor}
              </span>
            </div>
          ) : (
            <div className="pt-1 min-h-[24px] flex items-center text-[10px] text-stone-400 font-mono truncate">
              <span>{product.sizes?.[0] || product.sku}</span>
            </div>
          )}
        </div>

        {/* Footer Price & Rating Baseline */}
        <div>
          <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-sm sm:text-[15px] font-semibold text-stone-950 font-mono tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-[10px] sm:text-xs text-stone-400 line-through font-mono tabular-nums">
                    {formatPrice(product.originalPrice)}
                  </span>
                  {savingsPct > 0 && (
                    <span className="text-[10px] font-mono text-amber-800 font-medium">
                      -{savingsPct}%
                    </span>
                  )}
                </>
              )}
            </div>

            <span className="text-[11px] font-mono text-stone-600 shrink-0 tabular-nums">
              <span className="text-amber-600">★</span> {product.rating}
            </span>
          </div>

          {/* Mobile Touch Actions */}
          <div className="sm:hidden mt-2.5 pt-2 border-t border-stone-100 flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onQuickView) onQuickView(product, activeColor || undefined);
              }}
              className="flex-1 py-1.5 px-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-semibold rounded-md flex items-center justify-center gap-1 transition-colors"
            >
              <Eye className="w-3 h-3" />
              <span>Inspect</span>
            </button>
            {!isOutOfStock && (
              <button
                onClick={handleAddToCart}
                className={`py-1.5 px-3 rounded-md text-[11px] font-semibold transition-colors flex items-center justify-center ${
                  justAdded ? 'bg-emerald-700 text-white' : 'bg-stone-950 text-white'
                }`}
                aria-label="Add to bag"
              >
                {justAdded ? <Check className="w-3 h-3" /> : <ShoppingBag className="w-3 h-3" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
