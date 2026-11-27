import React, { useState, useMemo, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { ArrowRight, Check, Shield, Truck, Award, Clock, Plus, ChevronRight, ChevronLeft, Quote } from 'lucide-react';
import { Product, CategoryType } from '../types';
import { DEPARTMENT_DIRECTORY } from '../data/mockData';

interface HomeViewProps {
  onQuickView: (product: Product, selectedColor?: string) => void;
}

type FeaturedTab = 'all' | 'beauty' | 'couture' | 'atelier';

export const HomeView: React.FC<HomeViewProps> = ({ onQuickView }) => {
  const {
    products,
    setCurrentPage,
    setCategoryFilter,
    setSubcategoryFilter,
    setGlobalSearchQuery,
    formatPrice,
    isOwnerMode,
    setIsAddProductModalOpen,
  } = useStore();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [featuredTab, setFeaturedTab] = useState<FeaturedTab>('all');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  const heroSlides = useMemo(
    () => [
      {
        image: '/src/assets/images/hero_store_banner_1795757381711.jpg',
        kicker: 'Atelier Autumn / Winter Edition',
        alt: 'AURA Flagship Atelier Collection',
      },
      {
        image: '/src/assets/images/product_luxury_watch_1795757381906.jpg',
        kicker: 'Swiss Horology · Mechanical Calibers',
        alt: 'AURA Swiss Chronograph Collection',
      },
      {
        image: '/src/assets/images/product_leather_bag_1795757381955.jpg',
        kicker: 'Tuscan Tannery · Full-Grain Luggage',
        alt: 'AURA Handcrafted Tuscan Leather Duffel',
      },
      {
        image: '/src/assets/images/cosmetic_eye_palette_1795761861945.jpg',
        kicker: 'Clean Beauty · Skincare & Makeup',
        alt: 'AURA Luxury Cosmetics Collection',
      },
      {
        image: '/src/assets/images/women_stitched_lehenga_1795761883338.jpg',
        kicker: "Women's Couture · Stitched & Unstitched",
        alt: "AURA Women's Couture Collection",
      },
    ],
    []
  );

  useEffect(() => {
    if (isHeroPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isHeroPaused, heroSlides.length]);

  const featuredProducts = useMemo(() => {
    let pool = products;
    if (featuredTab === 'beauty') {
      pool = products.filter((p) => p.category === 'Cosmetics' || p.category === 'Fragrance');
    } else if (featuredTab === 'couture') {
      pool = products.filter(
        (p) =>
          p.category === "Women's Unstitched" ||
          p.category === "Women's Stitched" ||
          p.category === 'Apparel'
      );
    } else if (featuredTab === 'atelier') {
      pool = products.filter(
        (p) =>
          p.category === 'Watches' ||
          p.category === 'Leather Goods' ||
          p.category === 'Audio Tech' ||
          p.category === 'Accessories'
      );
    } else {
      const flagged = products.filter((p) => p.isFeatured);
      pool = flagged.length >= 12 ? flagged : products;
    }
    return pool.slice(0, 12);
  }, [products, featuredTab]);

  const handleCategoryClick = (cat: CategoryType, sub: string = 'All') => {
    setGlobalSearchQuery('');
    setCategoryFilter(cat);
    setSubcategoryFilter(sub);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setNewsletterEmail('');
  };

  const departmentCards: {
    name: CategoryType;
    label: string;
    sub: string;
    image: string;
  }[] = [
    { name: 'Watches', label: 'Horology & Watches', sub: 'Swiss Mechanical', image: '/src/assets/images/product_luxury_watch_1795757381906.jpg' },
    { name: 'Leather Goods', label: 'Tuscan Leather', sub: 'Full-Grain Craft', image: '/src/assets/images/product_leather_bag_1795757381955.jpg' },
    { name: 'Audio Tech', label: 'Acoustics & Audio', sub: 'Lossless Studio', image: '/src/assets/images/product_headphones_1795757382273.jpg' },
    { name: 'Fragrance', label: 'Extrait de Parfum', sub: 'Niche Botanical', image: '/src/assets/images/product_perfume_1795757382867.jpg' },
    { name: 'Apparel', label: 'Apparel & Silk', sub: 'Como Silk & Knit', image: '/src/assets/images/product_silk_scarf_1795758265219.jpg' },
    { name: 'Accessories', label: 'Fine Accessories', sub: 'Titanium & Brass', image: '/src/assets/images/product_sunglasses_1795758264023.jpg' },
    { name: 'Cosmetics', label: 'Cosmetics & Skincare', sub: 'Clean Beauty Edit', image: '/src/assets/images/cosmetic_eye_palette_1795761861945.jpg' },
    { name: "Women's Unstitched", label: "Women's Unstitched", sub: 'Embroidered Lawn', image: '/src/assets/images/women_unstitched_3pc_1795761882122.jpg' },
    { name: "Women's Stitched", label: "Women's Stitched", sub: 'Ready Couture & Bridal', image: '/src/assets/images/women_stitched_kurta_1795761882752.jpg' },
  ];

  const spotlightCards: {
    id: string;
    badge: string;
    kicker: string;
    title: string;
    copy: string;
    price: number;
    image: string;
  }[] = [
    {
      id: 'prod-9',
      badge: 'Sabae Titanium',
      kicker: 'Fine Eyewear',
      title: 'Shosen Beta-Titanium Sunglasses',
      copy: 'Featherweight 18g handcrafted frame with polarized mineral glass lenses and anti-reflective coating.',
      price: 215,
      image: '/src/assets/images/product_sunglasses_1795758264023.jpg',
    },
    {
      id: 'prod-11',
      badge: '18K Solid Gold Nib',
      kicker: 'Atelier Stationery',
      title: 'Scribe Machined Brass Fountain Pen',
      copy: 'Precision bar-stock maritime brass barrel paired with an ebonite ink feed and piston converter.',
      price: 185,
      image: '/src/assets/images/product_fountain_pen_1795758264891.jpg',
    },
    {
      id: 'prod-10',
      badge: 'Lake Como Loomed',
      kicker: 'Italian Silk',
      title: 'Como Geometric Mulberry Silk Scarf',
      copy: 'Pure 16-momme twill silk printed with botanical reactive dyes and finished with hand-rolled edges.',
      price: 135,
      image: '/src/assets/images/product_silk_scarf_1795758265219.jpg',
    },
    {
      id: 'prod-20',
      badge: '12 Mineral Shades',
      kicker: 'Cosmetics Atelier',
      title: 'Aurora Rose-Gold 12-Shade Palette',
      copy: 'Silky pressed rose, bronze, and antique gold eye pigments crafted for seamless day-to-evening glamour.',
      price: 64,
      image: '/src/assets/images/cosmetic_eye_palette_1795761861945.jpg',
    },
    {
      id: 'prod-23',
      badge: 'Swiss Combed Lawn',
      kicker: "Women's Unstitched",
      title: 'Zardozi Sage 3-Piece Lawn Suit',
      copy: 'Botanical embroidered lawn shirt paired with woven zari organza dupatta and combed cotton trouser.',
      price: 85,
      image: '/src/assets/images/women_unstitched_3pc_1795761882122.jpg',
    },
    {
      id: 'prod-27',
      badge: 'Couture Velvet',
      kicker: "Women's Stitched",
      title: 'Noor-e-Jahan Bridal Lehenga Set',
      copy: 'Burgundy velvet bridal lehenga with hand-worked gold zardozi borders and scalloped tulle dupatta.',
      price: 340,
      image: '/src/assets/images/women_stitched_lehenga_1795761883338.jpg',
    },
  ];

  const collectorReviews = [
    {
      name: 'Zainab Qureshi',
      role: 'Bridal Wardrobe Client, Lahore',
      quote: 'Ordered the Noor-e-Jahan Lehenga and Zardozi Lawn 3-piece for a family wedding. Arrived pressed in garment bags within 36 hours—embroidery weight exceeded boutique expectations.',
      item: 'Verified Couture Order',
    },
    {
      name: 'Hamza Tariq',
      role: 'Managing Partner, Horizon Ventures',
      quote: 'Replaced my daily carry with the Heritage Duffel and Aethel Chronograph. Real-time stock reservation worked instantaneously and JazzCash authorization cleared in seconds.',
      item: 'Verified Horology & Leather Order',
    },
    {
      name: 'Dr. Sana Farooq',
      role: 'Dermatology Consultant, Islamabad',
      quote: 'The Rosewater Hydra-Barrier cream and Aurum Vitamin C serum deliver genuinely clean formulations without heavy fragrance fillers. Now a recurring household staple.',
      item: 'Verified Cosmetics Order',
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-20 pb-20">
      {/* 1. STOREFRONT HERO CAMPAIGN & UNIFIED GUARANTEE BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 space-y-5">
        <div
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
          className="relative rounded-2xl overflow-hidden bg-stone-950 min-h-[470px] md:min-h-[540px] flex items-end md:items-center"
        >
          {/* Auto-Rotating Crossfade Background Stack */}
          {heroSlides.map((slide, idx) => {
            const isCurrent = idx === activeSlide;
            return (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                aria-hidden={!isCurrent}
                className={`absolute inset-0 w-full h-full object-cover object-center brightness-90 transition-all duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              />
            );
          })}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 md:bg-gradient-to-r md:from-black/85 md:via-black/50 md:to-transparent z-10 pointer-events-none" />

          <div className="relative z-20 max-w-2xl p-7 sm:p-10 md:p-14 text-white space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
                alt="AURA Royal Emblem"
                className="w-8 h-8 rounded-full border border-stone-600 bg-stone-950 object-cover shrink-0"
              />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-amber-300 transition-opacity duration-300">
                {heroSlides[activeSlide].kicker}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif leading-[1.12] text-balance tracking-tight">
              Timeless Distinction, Engineered for Lifetimes.
            </h1>

            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed max-w-lg">
              Curated Swiss horology, Tuscan leather luggage, clean beauty & cosmetics, and artisanal women’s couture—delivered globally with insured express logistics.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => handleCategoryClick('All', 'All')}
                className="px-6 py-3 bg-white text-stone-950 text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-stone-100 transition-colors flex items-center gap-2 shadow-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleCategoryClick("Women's Stitched", 'All')}
                className="px-5 py-3 bg-stone-900/75 hover:bg-stone-900 text-stone-100 text-xs font-semibold uppercase tracking-wider rounded-xl border border-stone-600/80 transition-colors backdrop-blur-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Women’s Boutique
              </button>

              {isOwnerMode && (
                <button
                  onClick={() => setCurrentPage('inventory')}
                  className="px-5 py-3 bg-amber-300 hover:bg-amber-400 text-amber-950 text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inventory Portal
                </button>
              )}
            </div>
          </div>

          {/* Slide Controls & Progress Bars */}
          <div className="absolute bottom-5 right-5 sm:right-7 z-20 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {heroSlides.map((slide, idx) => (
                <button
                  key={`indicator-${slide.image}`}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-7 bg-amber-300'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                }
                aria-label="Previous background image"
                className="p-1.5 rounded-full bg-black/45 hover:bg-black/75 text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
                aria-label="Next background image"
                className="p-1.5 rounded-full bg-black/45 hover:bg-black/75 text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Architectural Guarantee Strip */}
        <div className="bg-white rounded-2xl border border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
          <button
            type="button"
            onClick={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="p-4 sm:p-5 flex items-center gap-3.5 text-left hover:bg-stone-50/80 transition-colors cursor-pointer first:rounded-t-2xl sm:first:rounded-l-2xl sm:first:rounded-tr-none"
          >
            <div className="w-9 h-9 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-semibold text-stone-950 block">Insured Express Courier</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">Complimentary over $150</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleCategoryClick('All', 'All')}
            className="p-4 sm:p-5 flex items-center gap-3.5 text-left hover:bg-stone-50/80 transition-colors cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-semibold text-stone-950 block">Multi-Gateway Checkout</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">Cards, PayPal, JazzCash & COD</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentPage('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="p-4 sm:p-5 flex items-center gap-3.5 text-left hover:bg-stone-50/80 transition-colors cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-semibold text-stone-950 block">Atelier Certified Goods</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">Verified provenance & serials</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="p-4 sm:p-5 flex items-center gap-3.5 text-left hover:bg-stone-50/80 transition-colors cursor-pointer last:rounded-b-2xl sm:last:rounded-r-2xl sm:last:rounded-bl-none"
          >
            <div className="w-9 h-9 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-semibold text-stone-950 block">30-Day Returns & Warranty</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">5-year caliber coverage</span>
            </div>
          </button>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS DIRECTORY (All 9 Departments + 3-Card Subcategory Explorer) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Complete 9-Department Cards Grid */}
        <div>
          <div className="flex items-baseline justify-between mb-6 border-b border-stone-200 pb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">
                9 Curated Store Departments
              </span>
              <h2 className="text-2xl font-serif text-stone-950 mt-1">Browse by Department</h2>
            </div>
            <button
              onClick={() => handleCategoryClick('All', 'All')}
              className="text-xs text-stone-700 hover:text-stone-950 font-medium inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {departmentCards.map((cat) => {
              const count = products.filter((p) => p.category === cat.name).length;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleCategoryClick(cat.name)}
                  className="group bg-white rounded-xl border border-stone-200 p-3 flex items-center gap-4 text-left hover:border-stone-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <div className="w-20 h-20 rounded-lg bg-stone-100 overflow-hidden shrink-0">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-mono text-stone-400 block truncate">
                      {cat.sub}
                    </span>
                    <h3 className="text-sm font-semibold text-stone-950 group-hover:text-amber-900 transition-colors truncate mt-0.5">
                      {cat.label}
                    </h3>
                    <span className="text-[11px] text-stone-500 font-mono block mt-1">
                      {count} items available
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-stone-950 group-hover:translate-x-0.5 transition-all shrink-0 mr-1" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Cosmetics & Women's Boutique 3-Card Subcategory Directory */}
        <div>
          <div className="flex items-baseline justify-between mb-6 border-b border-stone-200 pb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">
                Beauty & Couture Guild
              </span>
              <h2 className="text-2xl font-serif text-stone-950 mt-1">Cosmetics & Women’s Boutique</h2>
            </div>
            <button
              onClick={() => handleCategoryClick('Cosmetics')}
              className="text-xs text-stone-700 hover:text-stone-950 font-medium inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <span>Shop Beauty</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {DEPARTMENT_DIRECTORY.map((dept) => (
              <div
                key={dept.category}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(dept.category, 'All')}
                    className="w-full px-5 py-4 border-b border-stone-100 flex items-center justify-between hover:bg-stone-50 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-full overflow-hidden border border-stone-200 bg-stone-100 shrink-0">
                        <img
                          src={dept.coverImage}
                          alt={dept.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-stone-950 truncate">{dept.title}</h3>
                        <span className="text-[11px] text-stone-500 block">{dept.countLabel}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
                  </button>

                  <div className="p-5 grid grid-cols-3 sm:grid-cols-4 gap-x-3 gap-y-4">
                    {dept.subcategories.map((sub) => (
                      <button
                        key={`${dept.category}-${sub.name}`}
                        type="button"
                        onClick={() => handleCategoryClick(dept.category, sub.name)}
                        className="group flex flex-col items-center text-center cursor-pointer"
                      >
                        <div className="w-14 h-14 rounded-full overflow-hidden bg-stone-100 border border-stone-200 group-hover:border-stone-900 transition-colors p-0.5">
                          <img
                            src={sub.image}
                            alt={sub.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <span className="text-[11px] leading-tight text-stone-700 group-hover:text-stone-950 font-medium mt-1.5 line-clamp-2">
                          {sub.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {dept.category === "Women's Unstitched" && (
                  <div className="p-5 pt-2 mt-auto space-y-3">
                    <button
                      type="button"
                      onClick={() => handleCategoryClick("Women's Unstitched", '3 Piece Suits')}
                      className="group relative w-full h-40 rounded-xl overflow-hidden bg-stone-900 text-left cursor-pointer block"
                    >
                      <img
                        src="/src/assets/images/women_unstitched_3pc_1795761882122.jpg"
                        alt="3-Piece Festive Lawn Edit"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 text-white flex items-end justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 block">
                            Swiss Lawn & Zari
                          </span>
                          <span className="text-sm font-serif block mt-0.5">
                            3-Piece Festive Edit
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform shrink-0" />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCategoryClick("Women's Unstitched", '2 Piece Suits')}
                      className="group relative w-full h-36 rounded-xl overflow-hidden bg-stone-900 text-left cursor-pointer block"
                    >
                      <img
                        src="/src/assets/images/women_unstitched_2pc_1795761883045.jpg"
                        alt="2-Piece Summer Cambric"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 text-white flex items-end justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 block">
                            Botanical Resham
                          </span>
                          <span className="text-sm font-serif block mt-0.5">
                            2-Piece Summer Suits
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform shrink-0" />
                      </div>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED MASTERPIECES WITH INTERACTIVE DEPARTMENT TABS (12 Product Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-stone-200 pb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">
              Curator’s Selection
            </span>
            <h2 className="text-2xl font-serif text-stone-950 mt-1">Featured Collection</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200 overflow-x-auto max-w-full">
              {(
                [
                  { id: 'all', label: 'Curated' },
                  { id: 'atelier', label: 'Watches & Leather' },
                  { id: 'beauty', label: 'Cosmetics & Scent' },
                  { id: 'couture', label: 'Women’s Couture' },
                ] as { id: FeaturedTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFeaturedTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    featuredTab === tab.id
                      ? 'bg-white text-stone-950 shadow-2xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {isOwnerMode && (
              <button
                onClick={() => setIsAddProductModalOpen(true)}
                className="px-3 py-2 bg-amber-300 hover:bg-amber-400 text-amber-950 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Add Product</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => handleCategoryClick('All', 'All')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
          >
            <span>Explore Full Catalog ({products.length} Pieces)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 4. ATELIER STORY & VERIFIED CLIENT REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-stone-950 text-stone-100 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="p-8 sm:p-10 md:p-14 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] font-mono text-amber-300 uppercase tracking-[0.2em] block">
                The AURA Standard
              </span>
              <h2 className="text-2xl md:text-3xl font-serif leading-tight text-balance">
                Honoring centuries of artisanal discipline in every parcel we ship.
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-lg">
                Every creation in our flagship catalog undergoes batch provenance verification—from Swiss chronometer regulation and Tuscan vegetable-tanning baths to botanical skincare testing and hand-embroidered textiles.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-5 pt-6 border-t border-stone-800">
              <div>
                <span className="text-xl sm:text-2xl font-serif text-white font-semibold tabular-nums block">
                  48,000+
                </span>
                <span className="text-[11px] text-stone-400 mt-1 block">Insured Deliveries</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-serif text-white font-semibold tabular-nums block">
                  4.92 / 5
                </span>
                <span className="text-[11px] text-stone-400 mt-1 block">Verified Rating</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-serif text-white font-semibold tabular-nums block">
                  99.8%
                </span>
                <span className="text-[11px] text-stone-400 mt-1 block">On-Time SLA</span>
              </div>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-full bg-stone-900">
            <img
              src="/src/assets/images/product_leather_bag_1795757381955.jpg"
              alt="Artisanal Tuscan Craftsmanship"
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover object-center"
            />
          </div>
        </div>

        {/* 3 Attributable Collector Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {collectorReviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-xl border border-stone-200 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <Quote className="w-4 h-4 text-amber-700" />
                  <span className="font-mono text-[11px] text-stone-400">{review.item}</span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  "{review.quote}"
                </p>
              </div>
              <div className="pt-3 border-t border-stone-100">
                <div className="text-xs font-semibold text-stone-950">{review.name}</div>
                <div className="text-[11px] text-stone-500 mt-0.5">{review.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. COLLECTOR'S EDITORIAL HIGHLIGHTS (6 Cards across Departments) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-baseline justify-between mb-7 border-b border-stone-200 pb-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-stone-500">
              Signature Editions
            </span>
            <h2 className="text-2xl font-serif text-stone-950 mt-1">Collector’s Editorial Spotlights</h2>
          </div>
          <button
            onClick={() => handleCategoryClick('All', 'All')}
            className="text-xs text-stone-700 hover:text-stone-950 font-medium inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <span>Browse All Editions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {spotlightCards.map((meta) => {
            const p = products.find((x) => x.id === meta.id);
            const displayPrice = p ? p.price : meta.price;

            return (
              <div
                key={meta.id}
                onClick={() => p && onQuickView(p)}
                className="group cursor-pointer bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="aspect-4/3 bg-stone-100 overflow-hidden relative">
                  <img
                    src={p?.image || meta.image}
                    alt={p?.name || meta.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur-sm text-stone-100 text-[10px] font-mono px-2.5 py-1 rounded">
                    {meta.badge}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">
                      {meta.kicker}
                    </span>
                    <h3 className="text-base font-semibold text-stone-900 group-hover:text-amber-900 transition-colors mt-0.5">
                      {p?.name || meta.title}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1.5 leading-relaxed line-clamp-2">
                      {meta.copy}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-sm font-mono font-semibold text-stone-950 tabular-nums">
                      {formatPrice(displayPrice)}
                    </span>
                    <span className="text-xs font-semibold text-stone-700 group-hover:text-stone-950 inline-flex items-center gap-1">
                      <span>Inspect Piece</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. PRIVATE COLLECTOR DISPATCH */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-stone-200 p-8 sm:p-10 text-center space-y-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-400 block">
            Private Client List
          </span>
          <h3 className="text-2xl font-serif text-stone-950">Receive Private Catalogue Previews</h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
            Receive early access to numbered horology releases, fresh seasonal lawn & bridal edits, and small-batch extrait fragrances.
          </p>

          {isSubscribed ? (
            <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-700" />
              <span>Confirmed. You are enrolled in our private collector list.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row max-w-md mx-auto gap-2 pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 text-xs px-4 py-2.5 border border-stone-300 rounded-xl bg-stone-50 focus:bg-white focus:outline-none focus:border-stone-900"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold rounded-xl uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
