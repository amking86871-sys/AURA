import React, { useState, useRef, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import {
  ShoppingBag,
  Heart,
  User,
  Boxes,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Plus,
  Lock,
  Search,
} from 'lucide-react';
import { PageView } from '../types';

export const Header: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    cartTotalCount,
    setIsCartDrawerOpen,
    wishlist,
    currency,
    setCurrency,
    isOwnerMode,
    setIsAddProductModalOpen,
    setIsOwnerAuthModalOpen,
    lockOwnerMode,
    products,
    formatPrice,
    setSelectedProductId,
    globalSearchQuery,
    setGlobalSearchQuery,
    setCategoryFilter,
    setSubcategoryFilter,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState(globalSearchQuery);

  const logoTapCount = useRef(0);
  const logoTapTimer = useRef<number | null>(null);

  const navLinks: { label: string; page: PageView; subtitle?: string }[] = [
    { label: 'Home', page: 'home', subtitle: 'Atelier front & curated picks' },
    { label: 'Shop', page: 'shop', subtitle: 'Full collection & fine goods' },
    { label: 'About', page: 'about', subtitle: 'Craftsmanship & heritage' },
    { label: 'Contact', page: 'contact', subtitle: 'Atelier concierge & support' },
    ...(isOwnerMode
      ? [{ label: 'Inventory', page: 'inventory' as PageView, subtitle: 'Live stock & merchant logs' }]
      : []),
  ];

  const instantMatches = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
          p.sku.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [localQuery, products]);

  const handleNavClick = (page: PageView) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalSearchQuery(localQuery.trim());
    setCategoryFilter('All');
    setSubcategoryFilter('All');
    setCurrentPage('shop');
    setSearchOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    handleNavClick('home');
    logoTapCount.current += 1;
    if (logoTapTimer.current) {
      window.clearTimeout(logoTapTimer.current);
    }
    if (logoTapCount.current >= 3) {
      logoTapCount.current = 0;
      if (!isOwnerMode) {
        setIsOwnerAuthModalOpen(true);
      }
      return;
    }
    logoTapTimer.current = window.setTimeout(() => {
      logoTapCount.current = 0;
    }, 1200);
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200/90">
      {/* Slim Dismissible Announcement Bar */}
      {showAnnouncement && (
        <div className="relative bg-stone-950 text-stone-300 text-[11px] h-8 px-8 flex items-center justify-center tracking-wide">
          <p className="truncate max-w-4xl text-center">
            Complimentary insured global shipping over $150 · Code{' '}
            <strong className="text-white font-semibold tracking-wider">WELCOME10</strong> for 10% off
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Dismiss announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main 3-Zone Navigation Bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 shrink-0 group text-left cursor-pointer"
          aria-label="AURA Home"
        >
          <img
            src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
            alt="AURA Emblem"
            className="w-9 h-9 rounded-full object-cover border border-stone-800 bg-stone-950 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-xl sm:text-2xl font-serif tracking-[0.2em] text-stone-950 uppercase whitespace-nowrap select-none">
            AURA
          </span>
        </button>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9 text-[13px] font-medium text-stone-600">
          {navLinks.map((link) => {
            const isActive = currentPage === link.page;
            const isInventory = link.page === 'inventory';
            return (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className={`whitespace-nowrap shrink-0 transition-colors py-1.5 relative cursor-pointer ${
                  isActive
                    ? 'text-stone-950 font-semibold'
                    : 'text-stone-600 hover:text-stone-950'
                } ${isInventory ? 'inline-flex items-center gap-1.5 text-stone-900 font-semibold' : ''}`}
              >
                {isInventory && <Boxes className="w-3.5 h-3.5 text-amber-700" />}
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-stone-950 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Account & Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Owner-Only Add Button */}
          {isOwnerMode && (
            <button
              onClick={() => setIsAddProductModalOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-amber-950 bg-amber-300 hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Owner Only: Add New Product"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Add</span>
            </button>
          )}

          {/* Quick Search Trigger */}
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              searchOpen
                ? 'bg-stone-900 text-white'
                : 'text-stone-600 hover:text-stone-950 hover:bg-stone-200/50'
            }`}
            title="Search Catalog"
            aria-label="Search Catalog"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          {/* Currency Switch */}
          <button
            onClick={() => setCurrency(currency === 'USD' ? 'PKR' : 'USD')}
            className="hidden sm:inline-flex px-2.5 py-1.5 text-[11px] font-mono font-medium rounded-md border border-stone-300 bg-white text-stone-700 hover:border-stone-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Toggle between USD and PKR currency"
          >
            {currency}
          </button>

          {/* Wishlist Link */}
          <button
            onClick={() => handleNavClick('profile')}
            className="relative p-2 text-stone-600 hover:text-stone-950 hover:bg-stone-200/50 rounded-lg transition-colors cursor-pointer"
            title="Saved Wishlist"
            aria-label="Wishlist"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-stone-950 text-white rounded-full text-[10px] font-mono flex items-center justify-center font-semibold">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Account Link */}
          <button
            onClick={() => handleNavClick('profile')}
            className={`hidden sm:inline-flex p-2 rounded-lg transition-colors cursor-pointer ${
              currentPage === 'profile'
                ? 'text-stone-950 bg-stone-200/70'
                : 'text-stone-600 hover:text-stone-950 hover:bg-stone-200/50'
            }`}
            title="Customer Profile & Orders"
            aria-label="Customer Profile"
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          {/* Primary Action: Shopping Bag */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-semibold text-white bg-stone-950 rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="bg-stone-800 text-stone-100 px-1.5 py-0.5 rounded text-[11px] font-mono tabular-nums">
              {cartTotalCount}
            </span>
          </button>

          {/* Owner Lock Control */}
          {isOwnerMode && (
            <button
              onClick={lockOwnerMode}
              className="hidden sm:inline-flex p-2 text-amber-700 hover:text-stone-950 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer"
              title="Lock Owner Mode"
              aria-label="Lock Owner Mode"
            >
              <Lock className="w-4 h-4" />
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => {
              setSearchOpen(false);
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 text-stone-700 hover:text-stone-950 hover:bg-stone-200/60 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Instant Search Bar */}
      {searchOpen && (
        <div className="border-t border-stone-200 bg-white px-4 sm:px-6 py-4 shadow-md animate-fadeIn">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="Search watches, leather duffels, cosmetics, kurtas, bridal suits..."
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 focus:bg-white"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search Store
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 text-stone-400 hover:text-stone-900"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            {instantMatches.length > 0 && (
              <div className="mt-3 pt-3 border-t border-stone-100 divide-y divide-stone-100">
                {instantMatches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedProductId(item.id);
                      setSearchOpen(false);
                    }}
                    className="w-full py-2 px-2 flex items-center justify-between gap-3 text-left hover:bg-stone-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded object-cover bg-stone-100 border border-stone-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-900 truncate">{item.name}</div>
                        <div className="text-[11px] text-stone-500 truncate">
                          {item.category}
                          {item.subcategory ? ` · ${item.subcategory}` : ''}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-semibold text-stone-900 shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-stone-50 px-4 sm:px-6 py-5 space-y-4 shadow-xl animate-fadeIn">
          {isOwnerMode && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAddProductModalOpen(true);
                }}
                className="flex-1 flex items-center justify-center gap-2 p-2.5 bg-amber-300 hover:bg-amber-400 text-amber-950 rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Product</span>
              </button>
              <button
                onClick={() => {
                  lockOwnerMode();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock</span>
              </button>
            </div>
          )}

          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              const isInventory = link.page === 'inventory';
              return (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                    isActive
                      ? 'bg-stone-950 text-white font-medium'
                      : 'text-stone-800 hover:bg-stone-200/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isInventory && (
                      <Boxes className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-stone-700'}`} />
                    )}
                    <div>
                      <span className="text-sm font-medium block leading-tight">{link.label}</span>
                      {link.subtitle && (
                        <span className={`text-[11px] block mt-0.5 ${isActive ? 'text-stone-300' : 'text-stone-500'}`}>
                          {link.subtitle}
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-stone-200' : 'text-stone-400'}`} />
                </button>
              );
            })}

            <button
              onClick={() => handleNavClick('profile')}
              className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                currentPage === 'profile'
                  ? 'bg-stone-950 text-white font-medium'
                  : 'text-stone-800 hover:bg-stone-200/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <User className={`w-4 h-4 ${currentPage === 'profile' ? 'text-amber-300' : 'text-stone-700'}`} />
                <div>
                  <span className="text-sm font-medium block leading-tight">My Account & Orders</span>
                  <span className={`text-[11px] block mt-0.5 ${currentPage === 'profile' ? 'text-stone-300' : 'text-stone-500'}`}>
                    Order tracking & profile management
                  </span>
                </div>
              </div>
              <ArrowRight className={`w-4 h-4 ${currentPage === 'profile' ? 'text-stone-200' : 'text-stone-400'}`} />
            </button>
          </div>

          <div className="pt-3 border-t border-stone-200 space-y-3">
            <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-stone-200">
              <span className="text-xs font-medium text-stone-600">Store Currency</span>
              <div className="flex items-center gap-1 bg-stone-100 p-0.5 rounded-md border border-stone-200">
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-3 py-1 text-xs font-mono rounded font-medium transition-colors ${
                    currency === 'USD'
                      ? 'bg-stone-950 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  USD ($)
                </button>
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`px-3 py-1 text-xs font-mono rounded font-medium transition-colors ${
                    currency === 'PKR'
                      ? 'bg-stone-950 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  PKR (Rs)
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCartDrawerOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 p-3 bg-stone-950 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Review Bag ({cartTotalCount} items)</span>
            </button>
          </div>

          <div className="pt-1 text-center text-[11px] text-stone-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
            <span>Certified Authenticity · Insured Global Dispatch</span>
          </div>
        </div>
      )}
    </header>
  );
};
