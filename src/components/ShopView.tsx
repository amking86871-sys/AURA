import React, { useState, useMemo, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown, X, Grid, LayoutList, Plus } from 'lucide-react';
import { Product, CategoryType } from '../types';

interface ShopViewProps {
  onQuickView: (product: Product, selectedColor?: string) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({ onQuickView }) => {
  const {
    products,
    categoryFilter,
    setCategoryFilter,
    subcategoryFilter,
    setSubcategoryFilter,
    globalSearchQuery,
    setGlobalSearchQuery,
    formatPrice,
    isOwnerMode,
    setIsAddProductModalOpen,
  } = useStore();

  const [searchQuery, setSearchQuery] = useState(globalSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(categoryFilter);
  const [priceMax, setPriceMax] = useState<number>(450);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories: CategoryType[] = [
    'All',
    'Cosmetics',
    "Women's Unstitched",
    "Women's Stitched",
    'Watches',
    'Leather Goods',
    'Audio Tech',
    'Fragrance',
    'Apparel',
    'Accessories',
  ];

  // Sync local filters when global filters change (e.g. from Header Search or HomeView)
  useEffect(() => {
    setSelectedCategory(categoryFilter);
  }, [categoryFilter]);

  useEffect(() => {
    setSearchQuery(globalSearchQuery);
  }, [globalSearchQuery]);

  const handleCategorySelect = (cat: CategoryType) => {
    setSelectedCategory(cat);
    setCategoryFilter(cat);
    setSubcategoryFilter('All');
  };

  const filteredAndSortedProducts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return products
      .filter((p) => {
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesSubcategory =
          subcategoryFilter === 'All' ||
          p.subcategory?.toLowerCase() === subcategoryFilter.toLowerCase() ||
          p.tags.some((t) => t.toLowerCase() === subcategoryFilter.toLowerCase());
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
          p.tags.some((t) => t.toLowerCase().includes(q));
        const matchesPrice = p.price <= priceMax;
        const matchesStock = inStockOnly ? p.stock > 0 : true;

        return matchesCategory && matchesSubcategory && matchesSearch && matchesPrice && matchesStock;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        // featured default
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, selectedCategory, subcategoryFilter, searchQuery, priceMax, inStockOnly, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setGlobalSearchQuery('');
    setSelectedCategory('All');
    setCategoryFilter('All');
    setSubcategoryFilter('All');
    setPriceMax(450);
    setInStockOnly(false);
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif text-stone-950">Storefront Catalogue</h1>
          <p className="text-xs text-stone-500 mt-1">
            Browse our complete collection with real-time stock allocation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Owner-Only Add Product Button */}
          {isOwnerMode && (
            <button
              onClick={() => setIsAddProductModalOpen(true)}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-300 hover:bg-amber-400 text-amber-950 flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Add Product</span>
            </button>
          )}

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="md:hidden px-3 py-2 text-xs font-semibold rounded-lg border border-stone-300 flex items-center gap-1.5 bg-white"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>

          {/* Grid vs List View Toggle */}
          <div className="flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-white shadow-2xs text-stone-950' : 'text-stone-500'
              }`}
              title="Grid Layout"
              aria-label="Grid layout"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list' ? 'bg-white shadow-2xs text-stone-950' : 'text-stone-500'
              }`}
              title="List Layout"
              aria-label="List layout"
            >
              <LayoutList className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs font-medium px-3 py-2 bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800 text-stone-800"
            >
              <option value="featured">Featured Curations</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        
        {/* FILTERS SIDEBAR (Desktop & Mobile Drawer) */}
        <aside
          className={`space-y-6 md:block ${
            mobileFiltersOpen
              ? 'block fixed inset-0 z-50 bg-white p-6 overflow-y-auto'
              : 'hidden'
          }`}
        >
          {mobileFiltersOpen && (
            <div className="flex items-center justify-between pb-4 border-b border-stone-200 md:hidden">
              <span className="font-semibold text-sm">Filter Catalogue</span>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 text-stone-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Search Box */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-2">Search Products</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Title, material, SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2 border border-stone-200 rounded-lg bg-white focus:outline-none focus:border-stone-800"
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-2">Category</label>
            <div className="space-y-1">
              {categories.map((cat) => {
                const count = cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`w-full text-left text-xs py-1.5 px-2.5 rounded-lg transition-colors flex items-center justify-between ${
                      isSelected
                        ? 'bg-stone-900 text-white font-medium'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-950'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="text-[11px] font-mono opacity-60">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-stone-900 mb-2">
              <span>Max Price</span>
              <span className="font-mono text-stone-700">{formatPrice(priceMax)}</span>
            </div>
            <input
              type="range"
              min="20"
              max="450"
              step="5"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-stone-900 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-1">
              <span>{formatPrice(20)}</span>
              <span>{formatPrice(450)}+</span>
            </div>
          </div>

          {/* In Stock Only Checkbox */}
          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded accent-stone-900 text-white w-4 h-4 cursor-pointer"
              />
              <span>In Stock Only ({products.filter((p) => p.stock > 0).length})</span>
            </label>
          </div>

          {/* Reset Filters */}
          <button
            onClick={resetFilters}
            className="w-full py-2 border border-stone-300 hover:border-stone-400 rounded-lg text-xs font-medium text-stone-700 transition-colors"
          >
            Reset Filters
          </button>

          {mobileFiltersOpen && (
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full py-2.5 bg-stone-900 text-white text-xs font-semibold rounded-lg mt-4"
            >
              Apply & View Results ({filteredAndSortedProducts.length})
            </button>
          )}
        </aside>

        {/* PRODUCTS RESULTS AREA */}
        <div className="md:col-span-3 space-y-6">
          {/* Status bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <div className="flex flex-wrap items-center gap-2">
              <span>
                Showing <strong className="text-stone-900 font-mono">{filteredAndSortedProducts.length}</strong> items in catalogue
              </span>
              {subcategoryFilter !== 'All' && (
                <button
                  onClick={() => setSubcategoryFilter('All')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-200 text-[11px] font-medium hover:bg-amber-200 transition-colors cursor-pointer"
                  title="Clear subcategory filter"
                >
                  <span>Subcategory: {subcategoryFilter}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
            {(selectedCategory !== 'All' || subcategoryFilter !== 'All' || searchQuery || inStockOnly || priceMax < 450) && (
              <span className="text-amber-800 font-medium">Filtered</span>
            )}
          </div>

          {filteredAndSortedProducts.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-xl border border-stone-200 p-8 space-y-3">
              <p className="text-sm font-semibold text-stone-800">No products match your criteria</p>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Try widening your price range, clearing your search query, or checking out all categories.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAndSortedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onQuickView(product)}
                  className="bg-white rounded-xl border border-stone-200 p-4 flex flex-col sm:flex-row items-center gap-6 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-28 h-28 object-cover rounded-lg bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 space-y-1">
                    <span className="text-[11px] font-mono uppercase text-stone-400">
                      {product.category} · SKU: {product.sku}
                    </span>
                    <h3 className="text-base font-semibold text-stone-900">{product.name}</h3>
                    <p className="text-xs text-stone-500 line-clamp-2">{product.description}</p>
                    <div className="flex items-center gap-4 pt-1 text-xs">
                      <span className="text-stone-900 font-semibold font-mono tabular-nums">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-amber-700 font-mono">★ {product.rating}</span>
                      <span className="text-stone-400 font-mono">
                        {product.stock > 0 ? `${product.stock} units available` : 'Out of stock'}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(product);
                    }}
                    className="px-4 py-2 bg-stone-950 text-white text-xs font-semibold rounded-lg shrink-0 whitespace-nowrap"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
