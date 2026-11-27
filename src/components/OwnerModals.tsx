import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Plus, Upload, Palette, Trash2, Check } from 'lucide-react';
import { CategoryType } from '../types';

const PRESET_IMAGES = [
  { label: 'Luxury Watch', url: '/src/assets/images/product_luxury_watch_1795757381906.jpg' },
  { label: 'Leather Duffel', url: '/src/assets/images/product_leather_bag_1795757381955.jpg' },
  { label: 'Studio Headphones', url: '/src/assets/images/product_headphones_1795757382273.jpg' },
  { label: 'Amber Perfume', url: '/src/assets/images/product_perfume_1795757382867.jpg' },
  { label: 'Italian Loafers', url: '/src/assets/images/product_leather_loafers_1795759571312.jpg' },
  { label: 'Walnut Speaker', url: '/src/assets/images/product_walnut_speaker_1795759570992.jpg' },
  { label: 'Rose Skin Cream', url: '/src/assets/images/cosmetic_skincare_cream_1795761859852.jpg' },
  { label: 'Elixir Hair Serum', url: '/src/assets/images/cosmetic_serum_oil_1795761861204.jpg' },
  { label: 'Velvet Matte Lipstick', url: '/src/assets/images/cosmetic_lipsticks_1795761862107.jpg' },
  { label: 'Rose-Gold Eye Palette', url: '/src/assets/images/cosmetic_eye_palette_1795761861945.jpg' },
  { label: '3-Piece Unstitched Suit', url: '/src/assets/images/women_unstitched_3pc_1795761882122.jpg' },
  { label: 'Embroidered Stitched Kurta', url: '/src/assets/images/women_stitched_kurta_1795761882752.jpg' },
  { label: 'Bridal Lehenga Set', url: '/src/assets/images/women_stitched_lehenga_1795761883338.jpg' },
];

export const OwnerAuthModal: React.FC = () => {
  const { isOwnerAuthModalOpen, setIsOwnerAuthModalOpen, unlockOwnerMode } = useStore();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (!isOwnerAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = unlockOwnerMode(pin);
    if (ok) {
      setPin('');
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm"
      onClick={() => setIsOwnerAuthModalOpen(false)}
    >
      <div
        className="w-full max-w-sm bg-white rounded-2xl border border-stone-200 shadow-2xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
              alt="AURA Emblem"
              className="w-10 h-10 rounded-full object-cover border border-stone-800 bg-stone-950 shrink-0"
            />
            <div>
              <h3 className="text-base font-serif text-stone-950">Store Owner Access</h3>
              <p className="text-[11px] text-stone-500">Authorize this PC only</p>
            </div>
          </div>
          <button
            onClick={() => setIsOwnerAuthModalOpen(false)}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-900 hover:bg-stone-100"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              Enter Owner Security PIN
            </label>
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError(false);
              }}
              placeholder="••••"
              className={`w-full px-3.5 py-2.5 text-sm font-mono tracking-widest rounded-lg border bg-stone-50 focus:outline-none ${
                error
                  ? 'border-rose-500 focus:border-rose-600'
                  : 'border-stone-300 focus:border-stone-950'
              }`}
            />
            {error && (
              <p className="text-[11px] text-rose-600 mt-1.5">
                Invalid PIN. Only the store owner can unlock Add Product controls.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
          >
            Unlock on This PC
          </button>
        </form>
      </div>
    </div>
  );
};

export const AddProductModal: React.FC = () => {
  const {
    isOwnerMode,
    isAddProductModalOpen,
    setIsAddProductModalOpen,
    addNewProduct,
    setCurrentPage,
  } = useStore();

  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<CategoryType>('Watches');
  const [price, setPrice] = useState<number>(195);
  const [originalPrice, setOriginalPrice] = useState<string>('');
  const [stock, setStock] = useState<number>(12);
  const [sku, setSku] = useState('');
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [isFeatured, setIsFeatured] = useState(true);
  const [colors, setColors] = useState<{ name: string; hex: string; image?: string }[]>([
    { name: 'Caramel Tan', hex: '#9a3412' },
    { name: 'Obsidian Black', hex: '#18181b' },
  ]);
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#1e3a8a');
  const [newColorImage, setNewColorImage] = useState<string>('');

  if (!isOwnerMode || !isAddProductModalOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleColorImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewColorImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddColor = () => {
    if (!newColorName.trim()) return;
    setColors((prev) => [
      ...prev,
      {
        name: newColorName.trim(),
        hex: newColorHex,
        image: newColorImage || undefined,
      },
    ]);
    setNewColorName('');
    setNewColorImage('');
  };

  const handleRemoveColor = (idx: number) => {
    setColors((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const generatedSku =
      sku.trim().toUpperCase() ||
      `AURA-${category.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    const parsedOrig = Number(originalPrice);

    const normalizedColors = colors.map((c, idx) => ({
      ...c,
      image: c.image || (idx === 0 ? image : undefined),
    }));

    addNewProduct({
      name: name.trim(),
      tagline: tagline.trim() || 'Artisanal luxury edition crafted for daily distinction.',
      description:
        description.trim() ||
        'Exclusive boutique piece produced with verified materials and strict quality inspection.',
      price: Number(price) || 99,
      originalPrice: parsedOrig > price ? parsedOrig : undefined,
      category,
      stock: Math.max(0, Number(stock) || 0),
      sku: generatedSku,
      rating: 5.0,
      reviewsCount: 1,
      image,
      features: ['Atelier verified authentic', 'Insured courier dispatch', 'Full warranty'],
      tags: ['New Arrival', isFeatured ? 'Featured' : 'Limited'],
      isFeatured,
      colors: normalizedColors.length > 0 ? normalizedColors : undefined,
      lowStockThreshold: 5,
    });

    setIsAddProductModalOpen(false);
    setName('');
    setTagline('');
    setDescription('');
    setSku('');
    setOriginalPrice('');
    setCurrentPage('shop');
  };

  const categories: CategoryType[] = [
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/70 backdrop-blur-sm overflow-y-auto"
      onClick={() => setIsAddProductModalOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-stone-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-stone-950 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
              alt="AURA Emblem"
              className="w-9 h-9 rounded-full object-cover border border-stone-700 bg-black shrink-0"
            />
            <div>
              <h3 className="text-base font-serif">Add New Product</h3>
              <p className="text-[11px] text-stone-400">Owner-only storefront publishing</p>
            </div>
          </div>
          <button
            onClick={() => setIsAddProductModalOpen(false)}
            className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleCreate} className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Royal Gold Chronograph"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-stone-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryType)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-stone-950"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                Price (USD) *
              </label>
              <input
                type="number"
                min={1}
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-stone-300 focus:outline-none focus:border-stone-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                Compare Price
              </label>
              <input
                type="number"
                min={0}
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="Optional"
                className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-stone-300 focus:outline-none focus:border-stone-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                Stock Units *
              </label>
              <input
                type="number"
                min={0}
                required
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-stone-300 focus:outline-none focus:border-stone-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                SKU Code
              </label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="Auto"
                className="w-full px-3 py-2 text-xs font-mono uppercase rounded-lg border border-stone-300 focus:outline-none focus:border-stone-950"
              />
            </div>
          </div>

          {/* Image Upload & Preset Picker */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-stone-800">
              Main Product Image (Upload from PC or Pick Preset)
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <img
                src={image}
                alt="Preview"
                className="w-20 h-16 rounded-lg object-cover border border-stone-200 bg-stone-100 shrink-0"
              />
              <div className="flex-1 w-full space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium rounded-lg cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Photo from PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <select
                    value={PRESET_IMAGES.some((p) => p.url === image) ? image : ''}
                    onChange={(e) => e.target.value && setImage(e.target.value)}
                    className="px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 bg-white text-stone-700"
                  >
                    <option value="">Or select gallery image...</option>
                    {PRESET_IMAGES.map((p) => (
                      <option key={p.url} value={p.url}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  value={image.startsWith('data:') ? 'Custom uploaded image ready' : image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Or paste image URL..."
                  className="w-full px-3 py-1.5 text-[11px] font-mono rounded-lg border border-stone-200 bg-stone-50 text-stone-600"
                />
              </div>
            </div>
          </div>

          {/* Color Variants Builder */}
          <div className="space-y-2 p-3.5 rounded-xl bg-stone-50 border border-stone-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-800 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-amber-700" />
                Product Color Swatches & Variant Images
              </span>
              <span className="text-[11px] text-stone-500">{colors.length} colors</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {colors.map((c, idx) => (
                <span
                  key={`${c.name}-${idx}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-stone-200 text-xs text-stone-800"
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                  {c.image && (
                    <img
                      src={c.image}
                      alt={c.name}
                      className="w-4 h-4 rounded object-cover border border-stone-200"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveColor(idx)}
                    className="text-stone-400 hover:text-rose-600"
                    aria-label="Remove color"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <input
                type="color"
                value={newColorHex}
                onChange={(e) => setNewColorHex(e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border border-stone-300 bg-white p-0.5"
              />
              <input
                type="text"
                value={newColorName}
                onChange={(e) => setNewColorName(e.target.value)}
                placeholder="Color name (e.g. Emerald Green)"
                className="flex-1 min-w-[140px] px-3 py-1.5 text-xs rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-stone-950"
              />
              <label className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white hover:bg-stone-100 border border-stone-300 text-stone-700 text-xs font-medium rounded-lg cursor-pointer transition-colors">
                <Upload className="w-3 h-3" />
                <span>{newColorImage ? 'Img Ready' : 'Color Img'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleColorImageUpload}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={handleAddColor}
                className="px-3 py-1.5 bg-stone-800 hover:bg-stone-950 text-white text-xs font-medium rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Tagline & Description */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                Short Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="Handcrafted precision with Italian calfskin strap."
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-stone-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-800 mb-1">
                Full Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe materials, dimensions, and craftsmanship..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-stone-950"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded border-stone-300 text-stone-950 focus:ring-stone-950"
              />
              <span>Feature on Home Page</span>
            </label>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsAddProductModalOpen(false)}
              className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Publish Product</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
