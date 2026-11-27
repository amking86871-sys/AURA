import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, Truck, RefreshCw, Lock, Unlock } from 'lucide-react';
import { PageView, CategoryType } from '../types';

export const Footer: React.FC = () => {
  const {
    setCurrentPage,
    setCategoryFilter,
    setSubcategoryFilter,
    setGlobalSearchQuery,
    isOwnerMode,
    setIsOwnerAuthModalOpen,
    lockOwnerMode,
  } = useStore();

  const handleNav = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryNav = (cat: CategoryType) => {
    setGlobalSearchQuery('');
    setCategoryFilter(cat);
    setSubcategoryFilter('All');
    handleNav('shop');
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      {/* Trust Pillars */}
      <div className="border-b border-stone-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="flex items-start gap-3.5">
            <Truck className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-white">Insured Global Courier</h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Complimentary tracked dispatch on qualifying orders.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-white">Certified Authentic</h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Direct atelier sourcing with individual serial verification.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <RefreshCw className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-white">30-Day Effortless Returns</h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Prepaid return courier pick-up included on eligible items.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Lock className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-white">Encrypted Gateways</h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                256-bit TLS checkout across global cards, wallets & COD.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 text-sm">
        <div className="sm:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
              alt="AURA Emblem"
              className="w-9 h-9 rounded-full object-cover border border-stone-800 bg-stone-900 shrink-0"
            />
            <span className="text-2xl font-serif tracking-[0.2em] text-white uppercase">AURA</span>
          </div>
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            Curators of fine horology, handcrafted leather goods, studio acoustics, clean beauty cosmetics, and artisanal couture.
          </p>
          <p className="text-xs text-stone-500">
            Flagship Atelier: 42-C Gulberg III, Lahore, Pakistan · Global shipping to 40+ countries.
          </p>
        </div>

        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Storefront</h5>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li>
              <button onClick={() => handleCategoryNav('All')} className="hover:text-white transition-colors cursor-pointer">
                Complete Catalog
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('Cosmetics')} className="hover:text-white transition-colors cursor-pointer">
                Cosmetics & Skincare
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav("Women's Unstitched")} className="hover:text-white transition-colors cursor-pointer">
                Women’s Unstitched
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav("Women's Stitched")} className="hover:text-white transition-colors cursor-pointer">
                Women’s Stitched
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('Watches')} className="hover:text-white transition-colors cursor-pointer">
                Chronograph Watches
              </button>
            </li>
            <li>
              <button onClick={() => handleCategoryNav('Leather Goods')} className="hover:text-white transition-colors cursor-pointer">
                Tuscan Leather Bags
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Client Services</h5>
          <ul className="space-y-2.5 text-xs text-stone-400">
            {isOwnerMode && (
              <li>
                <button
                  onClick={() => handleNav('inventory')}
                  className="hover:text-white transition-colors text-amber-200 cursor-pointer"
                >
                  Merchant Inventory Portal
                </button>
              </li>
            )}
            <li>
              <button onClick={() => handleNav('profile')} className="hover:text-white transition-colors cursor-pointer">
                Order Tracking & Account
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('cart')} className="hover:text-white transition-colors cursor-pointer">
                Shopping Bag
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer">
                About Our Atelier
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
                Client Concierge & FAQ
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Supported Payments</h5>
          <p className="text-xs text-stone-400 leading-relaxed mb-3">
            Visa, Mastercard, American Express, PayPal, JazzCash, EasyPaisa & Cash on Delivery.
          </p>
          <p className="text-[11px] font-mono text-stone-500 leading-relaxed">
            VISA · MC · AMEX · PAYPAL · JAZZCASH · EASYPAISA · COD
          </p>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-stone-800/70 max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} AURA Luxury Goods Ltd. All rights reserved.</span>
          <button
            onClick={() => (isOwnerMode ? lockOwnerMode() : setIsOwnerAuthModalOpen(true))}
            className="p-1 text-stone-600 hover:text-stone-300 transition-colors cursor-pointer"
            title={isOwnerMode ? 'Lock Owner Mode' : 'Owner Access'}
            aria-label={isOwnerMode ? 'Lock Owner Mode' : 'Owner Access'}
          >
            {isOwnerMode ? <Unlock className="w-3 h-3 text-amber-400" /> : <Lock className="w-3 h-3" />}
          </button>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer">
            Provenance Charter
          </button>
          <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
            Privacy Policy
          </button>
          <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
            Terms of Sale
          </button>
        </div>
      </div>
    </footer>
  );
};
