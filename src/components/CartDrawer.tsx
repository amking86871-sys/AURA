import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ShoppingBag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    removeFromCart,
    updateCartItemQuantity,
    cartSubtotal,
    formatPrice,
    activeCoupon,
    couponDiscountAmount,
    applyCoupon,
    removeCoupon,
    setCurrentPage,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');

  if (!isCartDrawerOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 150;
  const progressToFreeShipping = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToFullCart = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalEstimatedTotal = Math.max(0, cartSubtotal - couponDiscountAmount);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/50 backdrop-blur-xs animate-in fade-in">
      <div className="absolute inset-0" onClick={() => setIsCartDrawerOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-stone-200">
          
          {/* Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
                alt="AURA Icon"
                className="w-7 h-7 rounded-full object-cover border border-stone-800 bg-stone-950 shrink-0"
              />
              <h2 className="text-base font-semibold text-stone-900 uppercase tracking-wider">
                Shopping Bag
              </h2>
              <span className="text-xs font-mono text-stone-500">
                ({cart.reduce((a, b) => a + b.quantity, 0)} items)
              </span>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1.5 text-stone-500 hover:text-stone-900 rounded-md transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress bar */}
          <div className="px-5 py-3 bg-stone-50 border-b border-stone-200">
            <div className="flex justify-between text-xs font-medium text-stone-700 mb-1.5">
              {remainingForFreeShipping > 0 ? (
                <span>Add <strong className="font-mono text-stone-900">{formatPrice(remainingForFreeShipping)}</strong> more for Free Express Courier</span>
              ) : (
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  ✓ Unlocked Free Express Courier
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-stone-900 transition-all duration-300 rounded-full"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-stone-100">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-stone-500">
                <div className="w-14 h-14 bg-stone-100 rounded-full flex items-center justify-center mb-4 text-stone-500">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-stone-800">Your shopping bag is empty</p>
                <p className="text-xs text-stone-400 mt-1 max-w-xs">
                  Discover our Swiss chronographs, handcrafted leather duffels, and niche fragrances.
                </p>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    setCurrentPage('shop');
                  }}
                  className="mt-6 px-4 py-2 bg-stone-950 text-white text-xs font-semibold rounded-lg hover:bg-stone-800 transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item, idx) => {
                const itemKey = `${item.product.id}-${item.selectedColor || ''}-${item.selectedSize || ''}-${idx}`;
                const itemImage =
                  item.product.colors?.find((c) => c.name === item.selectedColor)?.image ||
                  item.product.image;
                return (
                  <div key={itemKey} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                    <img
                      src={itemImage}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-18 h-20 object-cover rounded-lg bg-stone-100 border border-stone-200 shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xs font-semibold text-stone-900 line-clamp-1">
                            {item.product.name}
                          </h4>
                          <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                            {item.selectedColor && <span>{item.selectedColor}</span>}
                            {item.selectedColor && item.selectedSize && <span>·</span>}
                            {item.selectedSize && <span>{item.selectedSize}</span>}
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                          className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Stepper */}
                        <div className="flex items-center border border-stone-200 rounded-md bg-stone-50 text-xs">
                          <button
                            onClick={() => updateCartItemQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                            className="p-1 px-2 text-stone-600 hover:text-stone-950"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 font-mono font-medium text-stone-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartItemQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                            disabled={item.quantity >= item.product.stock}
                            className="p-1 px-2 text-stone-600 hover:text-stone-950 disabled:opacity-30"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Line Total */}
                        <span className="text-xs font-mono font-semibold text-stone-900 tabular-nums">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-stone-50/70 space-y-3.5">
              {/* Coupon Form */}
              <div className="flex items-center gap-2">
                {activeCoupon ? (
                  <div className="flex-1 flex items-center justify-between px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Tag className="w-3.5 h-3.5 text-emerald-600" />
                      Promo {activeCoupon} Applied (-{formatPrice(couponDiscountAmount)})
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-stone-400 hover:text-stone-700 ml-2 text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex-1 flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code (WELCOME10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 border border-stone-200 rounded-lg bg-white focus:outline-none focus:border-stone-500 uppercase font-mono"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-medium rounded-lg transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums text-stone-800">{formatPrice(cartSubtotal)}</span>
                </div>
                {couponDiscountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span className="font-mono tabular-nums">-{formatPrice(couponDiscountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-500">
                  <span>Estimated Shipping</span>
                  <span className="font-mono">
                    {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 'Free' : 'Calculated at checkout'}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-stone-950 pt-2 border-t border-stone-200 text-sm">
                  <span>Estimated Total</span>
                  <span className="font-mono tabular-nums text-base">{formatPrice(finalEstimatedTotal)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-3 px-4 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold rounded-xl uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleGoToFullCart}
                  className="w-full py-2 text-xs font-medium text-stone-600 hover:text-stone-950 transition-colors text-center"
                >
                  View Full Cart Page
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5 text-stone-400" />
                <span>SSL Encrypted Checkout · Guaranteed Safe Payment</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
