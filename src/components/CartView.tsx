import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ShoppingBag, ArrowLeft } from 'lucide-react';

export const CartView: React.FC = () => {
  const {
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

  const [promoCodeInput, setPromoCodeInput] = useState('');

  const FREE_SHIPPING_THRESHOLD = 150;
  const isFreeShipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCodeInput.trim()) return;
    applyCoupon(promoCodeInput);
    setPromoCodeInput('');
  };

  const finalEstimatedTotal = Math.max(0, cartSubtotal - couponDiscountAmount);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-500">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-serif text-stone-900 mb-2">Your Shopping Bag is Empty</h1>
        <p className="text-sm text-stone-500 max-w-md mx-auto mb-8">
          You haven't added any products to your bag yet. Explore our curated selection of timepieces, leather goods, and fragrances.
        </p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-stone-950 text-white text-xs font-semibold rounded-xl uppercase tracking-wider hover:bg-stone-800 transition-colors shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Page Title */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif text-stone-950">Shopping Bag</h1>
          <p className="text-xs text-stone-500 mt-1">Review your selections and proceed to checkout.</p>
        </div>
        <button
          onClick={() => setCurrentPage('shop')}
          className="text-xs text-stone-600 hover:text-stone-950 font-medium flex items-center gap-1 self-start"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Cart Items Table / List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Incentive Bar */}
          <div className="p-4 bg-stone-100/80 rounded-xl border border-stone-200 text-xs flex items-center justify-between">
            {isFreeShipping ? (
              <span className="text-emerald-800 font-semibold flex items-center gap-1.5">
                ✓ You have qualified for complimentary insured express delivery
              </span>
            ) : (
              <span className="text-stone-700">
                Add <strong className="font-mono text-stone-950">{formatPrice(remainingForFreeShipping)}</strong> more to your order for <strong className="font-medium">Free Express Shipping</strong>.
              </span>
            )}
          </div>

          <div className="bg-white rounded-xl border border-stone-200 overflow-hidden divide-y divide-stone-100">
            {cart.map((item, idx) => {
              const itemKey = `${item.product.id}-${item.selectedColor || ''}-${item.selectedSize || ''}-${idx}`;
              return (
                <div key={itemKey} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={
                        item.product.colors?.find((c) => c.name === item.selectedColor)?.image ||
                        item.product.image
                      }
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 object-cover rounded-lg bg-stone-100 border border-stone-200 shrink-0"
                    />
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                        {item.product.category}
                      </span>
                      <h3 className="text-sm font-semibold text-stone-900 mt-0.5">
                        {item.product.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-stone-500 mt-1">
                        {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                        {item.selectedColor && item.selectedSize && <span>·</span>}
                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                      </div>
                      <div className="text-xs font-mono text-stone-700 mt-1">
                        {formatPrice(item.product.price)} each
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0">
                    {/* Stepper */}
                    <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-stone-50">
                      <button
                        onClick={() => updateCartItemQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                        className="p-1.5 px-2.5 text-stone-600 hover:text-stone-950 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-mono font-semibold text-stone-900 tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartItemQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                        disabled={item.quantity >= item.product.stock}
                        className="p-1.5 px-2.5 text-stone-600 hover:text-stone-950 disabled:opacity-30 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total */}
                    <div className="text-right">
                      <span className="text-sm font-semibold font-mono text-stone-900 tabular-nums block">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      className="text-stone-400 hover:text-rose-600 p-1.5 transition-colors"
                      title="Remove from bag"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Summary Module Right */}
        <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-5">
          <h2 className="text-base font-semibold text-stone-950 pb-3 border-b border-stone-100">
            Order Summary
          </h2>

          {/* Promo Code Input */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-stone-700">Promotional Voucher</label>
            {activeCoupon ? (
              <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800">
                <span className="flex items-center gap-1.5 font-medium">
                  <Tag className="w-3.5 h-3.5 text-emerald-600" />
                  Code {activeCoupon} Applied (-{formatPrice(couponDiscountAmount)})
                </span>
                <button
                  onClick={removeCoupon}
                  className="text-stone-400 hover:text-stone-700 text-xs font-medium ml-2"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Code (e.g. WELCOME10)"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  className="flex-1 text-xs px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-500 uppercase font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-stone-800 transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
            <p className="text-[11px] text-stone-400">Try coupon code <span className="font-mono text-stone-600">WELCOME10</span> (10% off) or <span className="font-mono text-stone-600">AURA20</span> (20% off)</p>
          </div>

          {/* Breakdown */}
          <div className="space-y-2.5 pt-3 border-t border-stone-100 text-xs">
            <div className="flex justify-between text-stone-600">
              <span>Items Subtotal</span>
              <span className="font-mono tabular-nums text-stone-900">{formatPrice(cartSubtotal)}</span>
            </div>
            {couponDiscountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Promotional Discount</span>
                <span className="font-mono tabular-nums">-{formatPrice(couponDiscountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <span>Courier Delivery</span>
              <span className="font-mono text-stone-900">
                {isFreeShipping ? 'Complimentary' : 'Calculated at Checkout'}
              </span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Estimated Tax (5%)</span>
              <span className="font-mono tabular-nums text-stone-900">
                {formatPrice(Math.round((cartSubtotal - couponDiscountAmount) * 0.05))}
              </span>
            </div>
            <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline text-sm font-semibold text-stone-950">
              <span>Estimated Total</span>
              <span className="text-xl font-mono tabular-nums">
                {formatPrice(finalEstimatedTotal + Math.round((cartSubtotal - couponDiscountAmount) * 0.05))}
              </span>
            </div>
          </div>

          {/* Primary Proceed CTA */}
          <button
            onClick={() => {
              setCurrentPage('checkout');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-3.5 px-4 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <span>Proceed to Secure Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
            <ShieldCheck className="w-3.5 h-3.5 text-stone-500" />
            <span>Multi-Gateway Payment Integration (Card, PayPal, JazzCash, EasyPaisa, COD)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
