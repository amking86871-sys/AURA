import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Boxes,
  Plus,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Search,
  RefreshCw,
  PackageCheck,
  Edit2,
  SlidersHorizontal,
  History,
  RotateCcw
} from 'lucide-react';
import { Product, CategoryType, OrderStatus } from '../types';

export const InventoryView: React.FC = () => {
  const {
    products,
    updateProductStock,
    setProductStockDirect,
    addNewProduct,
    updateProductPrice,
    restockAllLowProducts,
    resetToDefaults,
    inventoryLogs,
    orders,
    updateOrderStatus,
    formatPrice,
    setCurrentPage,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'logs'>('inventory');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryType | 'All'>('All');
  const [stockStatusFilter, setStockStatusFilter] = useState<'all' | 'low' | 'out' | 'in'>('all');

  // Add Product Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdTagline, setNewProdTagline] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<CategoryType>('Watches');
  const [newProdPrice, setNewProdPrice] = useState<number>(195);
  const [newProdStock, setNewProdStock] = useState<number>(10);
  const [newProdSku, setNewProdSku] = useState('');
  const [newProdDescription, setNewProdDescription] = useState('');
  const [newProdImage, setNewProdImage] = useState('/src/assets/images/product_luxury_watch_1795757381906.jpg');

  // Edit Stock Inline Modal
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editStockValue, setEditStockValue] = useState<number>(0);
  const [editPriceValue, setEditPriceValue] = useState<number>(0);
  const [editReason, setEditReason] = useState('Manual warehouse count verification');

  // KPI Calculations
  const totalProducts = products.length;
  const totalUnits = products.reduce((acc, p) => acc + p.stock, 0);
  const totalValuation = products.reduce((acc, p) => acc + p.price * p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const totalRevenue = orders.reduce((acc, o) => acc + (o.paymentStatus === 'Paid' ? o.total : 0), 0);

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    const matchesStock =
      stockStatusFilter === 'all'
        ? true
        : stockStatusFilter === 'low'
        ? p.stock > 0 && p.stock <= p.lowStockThreshold
        : stockStatusFilter === 'out'
        ? p.stock === 0
        : p.stock > p.lowStockThreshold;

    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setEditStockValue(p.stock);
    setEditPriceValue(p.price);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setProductStockDirect(editingProduct.id, editStockValue, editReason);
    if (editPriceValue !== editingProduct.price) {
      updateProductPrice(editingProduct.id, editPriceValue);
    }
    setEditingProduct(null);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdSku) return;

    addNewProduct({
      name: newProdName,
      tagline: newProdTagline || 'Handcrafted luxury design.',
      description: newProdDescription || 'Precision craftsmanship manufactured with elite grade materials.',
      price: newProdPrice,
      category: newProdCategory,
      stock: newProdStock,
      sku: newProdSku.toUpperCase(),
      rating: 5.0,
      reviewsCount: 1,
      image: newProdImage,
      features: ['Atelier verified authentic', 'Full factory warranty'],
      tags: ['New Arrival'],
      lowStockThreshold: 5,
    });

    setIsAddModalOpen(false);
    setNewProdName('');
    setNewProdTagline('');
    setNewProdSku('');
    setNewProdDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-500 mb-1">
            <Boxes className="w-3.5 h-3.5 text-stone-800" />
            <span>Merchant Control Center</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-serif text-stone-950">
            Real-Time Inventory & Order Management
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Track stock levels, execute replenishment, audit transactions, and fulfill customer orders.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => restockAllLowProducts(20)}
            className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
            title="Batch restock 20 units to all low stock items"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restock Low Items (+20)</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-stone-950 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New SKU</span>
          </button>

          <button
            onClick={resetToDefaults}
            className="p-2 border border-stone-200 rounded-lg text-stone-500 hover:text-stone-900 bg-white"
            title="Reset store demo data"
            aria-label="Reset demo data"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs">
          <span className="text-xs text-stone-500 block">Total Active SKUs</span>
          <span className="text-xl font-mono font-bold text-stone-950 mt-1 block tabular-nums">
            {totalProducts}
          </span>
          <span className="text-[11px] text-stone-400 mt-1 block">9 product categories</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs">
          <span className="text-xs text-stone-500 block">Total Units In Stock</span>
          <span className="text-xl font-mono font-bold text-stone-950 mt-1 block tabular-nums">
            {totalUnits}
          </span>
          <span className="text-[11px] text-stone-400 mt-1 block">Across warehouse shelves</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs">
          <span className="text-xs text-stone-500 block">Inventory Valuation</span>
          <span className="text-xl font-mono font-bold text-stone-950 mt-1 block tabular-nums">
            {formatPrice(totalValuation)}
          </span>
          <span className="text-[11px] text-stone-400 mt-1 block">Total retail asset worth</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs">
          <span className="text-xs text-amber-800 block flex items-center gap-1 font-medium">
            <AlertTriangle className="w-3.5 h-3.5" /> Low Stock Alerts
          </span>
          <span className="text-xl font-mono font-bold text-amber-900 mt-1 block tabular-nums">
            {lowStockCount} items
          </span>
          <span className="text-[11px] text-stone-400 mt-1 block">≤ 5 units remaining</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs">
          <span className="text-xs text-stone-500 block flex items-center gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> Settled Revenue
          </span>
          <span className="text-xl font-mono font-bold text-emerald-900 mt-1 block tabular-nums">
            {formatPrice(totalRevenue)}
          </span>
          <span className="text-[11px] text-stone-400 mt-1 block">{orders.length} orders placed</span>
        </div>
      </div>

      {/* Navigation Tabs for Inventory Management */}
      <div className="flex items-center gap-2 p-1 bg-stone-100 rounded-lg mb-6 w-fit">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
            activeTab === 'inventory'
              ? 'bg-white text-stone-900 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Product Catalog & Stock ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
            activeTab === 'orders'
              ? 'bg-white text-stone-900 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Merchant Order Fulfillment ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
            activeTab === 'logs'
              ? 'bg-white text-stone-900 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Stock Movement Log ({inventoryLogs.length})
        </button>
      </div>

      {/* TAB 1: PRODUCT INVENTORY TABLE */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search SKU or Product title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-9 pr-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as any)}
                className="text-xs px-3 py-2 border border-stone-200 rounded-lg bg-stone-50 text-stone-700"
              >
                <option value="All">All Categories</option>
                <option value="Cosmetics">Cosmetics</option>
                <option value="Women's Unstitched">Women's Unstitched</option>
                <option value="Women's Stitched">Women's Stitched</option>
                <option value="Watches">Watches</option>
                <option value="Leather Goods">Leather Goods</option>
                <option value="Audio Tech">Audio Tech</option>
                <option value="Fragrance">Fragrance</option>
                <option value="Apparel">Apparel</option>
                <option value="Accessories">Fine Accessories</option>
              </select>

              <select
                value={stockStatusFilter}
                onChange={(e) => setStockStatusFilter(e.target.value as any)}
                className="text-xs px-3 py-2 border border-stone-200 rounded-lg bg-stone-50 text-stone-700"
              >
                <option value="all">All Stock Statuses</option>
                <option value="in">In Stock (&gt;5)</option>
                <option value="low">Low Stock (≤5)</option>
                <option value="out">Out of Stock (0)</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-stone-200 overflow-x-auto shadow-2xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 font-semibold uppercase tracking-wider border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4">SKU & Product</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Retail Price</th>
                  <th className="py-3 px-4 text-center">Available Stock</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Inventory Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-stone-400">
                      No inventory records match the current filters.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((p) => {
                    const isOut = p.stock === 0;
                    const isLow = p.stock > 0 && p.stock <= p.lowStockThreshold;

                    return (
                      <tr key={p.id} className="hover:bg-stone-50/60 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 object-cover rounded bg-stone-100 border border-stone-200 shrink-0"
                            />
                            <div>
                              <div className="font-semibold text-stone-900">{p.name}</div>
                              <div className="font-mono text-[11px] text-stone-400">{p.sku}</div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-4 text-stone-600 font-medium">{p.category}</td>

                        <td className="py-3 px-4 font-mono font-semibold text-stone-900 tabular-nums">
                          {formatPrice(p.price)}
                        </td>

                        <td className="py-3 px-4 text-center">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => updateProductStock(p.id, -1, 'Manual reduction')}
                              disabled={p.stock <= 0}
                              className="w-6 h-6 rounded bg-stone-100 hover:bg-stone-200 text-stone-700 disabled:opacity-30 text-xs font-bold transition-colors"
                              title="Decrease stock by 1"
                            >
                              -
                            </button>
                            <span className="w-8 font-mono font-bold text-stone-950 text-sm tabular-nums">
                              {p.stock}
                            </span>
                            <button
                              onClick={() => updateProductStock(p.id, +1, 'Manual addition')}
                              className="w-6 h-6 rounded bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors"
                              title="Increase stock by 1"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        <td className="py-3 px-4">
                          {isOut ? (
                            <span className="text-rose-700 font-semibold flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> Out of stock
                            </span>
                          ) : isLow ? (
                            <span className="text-amber-700 font-semibold flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5" /> Low ({p.stock} left)
                            </span>
                          ) : (
                            <span className="text-emerald-700 font-medium flex items-center gap-1">
                              <CheckCircle className="w-3.5 h-3.5" /> Healthy
                            </span>
                          )}
                        </td>

                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => updateProductStock(p.id, 10, 'Quick Restock (+10 units)')}
                            className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded text-[11px] font-medium transition-colors"
                            title="Add 10 units immediately"
                          >
                            +10 Restock
                          </button>
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="px-2.5 py-1 border border-stone-200 hover:border-stone-400 text-stone-700 rounded text-[11px] font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3" /> Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: MERCHANT ORDER FULFILLMENT */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs">
          <div className="p-4 border-b border-stone-100 bg-stone-50 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Customer Orders Awaiting Fulfillment ({orders.length})
            </h3>
            <span className="text-[11px] text-stone-500">
              Status changes immediately sync to customer order tracking profile.
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 font-semibold uppercase tracking-wider border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4">Order ID & Date</th>
                  <th className="py-3 px-4">Customer & City</th>
                  <th className="py-3 px-4">Items</th>
                  <th className="py-3 px-4">Payment Method</th>
                  <th className="py-3 px-4">Total Amount</th>
                  <th className="py-3 px-4">Fulfillment Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-bold text-stone-900">#{o.id}</div>
                      <div className="text-[11px] text-stone-400">{o.date}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-stone-900">{o.shippingAddress.fullName}</div>
                      <div className="text-[11px] text-stone-500">{o.shippingAddress.city}, {o.shippingAddress.country}</div>
                    </td>

                    <td className="py-3.5 px-4 text-stone-700">
                      {o.items.map((i, idx) => (
                        <div key={idx} className="line-clamp-1">
                          {i.quantity}x {i.product.name}
                        </div>
                      ))}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="capitalize font-mono font-medium text-stone-800">
                        {o.paymentMethod}
                      </span>
                      <div className="text-[10px] text-stone-400">{o.paymentStatus}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-semibold text-stone-900 tabular-nums">
                      {formatPrice(o.total)}
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={o.orderStatus}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                        className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold focus:outline-none ${
                          o.orderStatus === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : o.orderStatus === 'Cancelled'
                            ? 'bg-rose-50 text-rose-800 border-rose-200'
                            : o.orderStatus === 'Shipped' || o.orderStatus === 'Out for Delivery'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-stone-100 text-stone-800 border-stone-300'
                        }`}
                      >
                        <option value="Placed">Placed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT MOVEMENT LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs">
          <div className="p-4 border-b border-stone-100 bg-stone-50">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Audit Movement Log ({inventoryLogs.length} Events)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 font-semibold uppercase tracking-wider border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">SKU / Product</th>
                  <th className="py-3 px-4">Event Type</th>
                  <th className="py-3 px-4 text-center">Unit Delta</th>
                  <th className="py-3 px-4 text-center">Resulting Stock</th>
                  <th className="py-3 px-4">Audit Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-mono text-[11px]">
                {inventoryLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-stone-50/50">
                    <td className="py-2.5 px-4 text-stone-500">{log.timestamp}</td>
                    <td className="py-2.5 px-4 font-sans font-medium text-stone-900">
                      {log.sku} · {log.productName}
                    </td>
                    <td className="py-2.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-sans font-semibold uppercase ${
                        log.type === 'restock'
                          ? 'bg-emerald-50 text-emerald-800'
                          : log.type === 'sale'
                          ? 'bg-blue-50 text-blue-800'
                          : 'bg-stone-100 text-stone-700'
                      }`}>
                        {log.type}
                      </span>
                    </td>
                    <td className={`py-2.5 px-4 text-center font-bold ${log.change > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {log.change > 0 ? `+${log.change}` : log.change}
                    </td>
                    <td className="py-2.5 px-4 text-center font-semibold text-stone-900">
                      {log.resultingStock}
                    </td>
                    <td className="py-2.5 px-4 font-sans text-stone-500">
                      {log.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL: ADD NEW PRODUCT SKU */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-200">
            <h3 className="text-base font-semibold text-stone-950 mb-4 pb-2 border-b border-stone-100">
              Add New Product to Inventory Catalog
            </h3>
            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Monaco Chronograph Titanium"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg bg-white"
                  >
                    <option value="Cosmetics">Cosmetics</option>
                    <option value="Women's Unstitched">Women's Unstitched</option>
                    <option value="Women's Stitched">Women's Stitched</option>
                    <option value="Watches">Watches</option>
                    <option value="Leather Goods">Leather Goods</option>
                    <option value="Audio Tech">Audio Tech</option>
                    <option value="Fragrance">Fragrance</option>
                    <option value="Apparel">Apparel</option>
                    <option value="Accessories">Fine Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">SKU Code</label>
                  <input
                    type="text"
                    required
                    placeholder="WTC-MNC-09"
                    value={newProdSku}
                    onChange={(e) => setNewProdSku(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg font-mono uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Retail Price (USD)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Initial Stock Units</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Tagline</label>
                <input
                  type="text"
                  placeholder="One line essence..."
                  value={newProdTagline}
                  onChange={(e) => setNewProdTagline(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Detailed craftsmanship and specifications..."
                  value={newProdDescription}
                  onChange={(e) => setNewProdDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Product Image Asset</label>
                <select
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg bg-white"
                >
                  <option value="/src/assets/images/product_luxury_watch_1795757381906.jpg">Luxury Chronograph Watch</option>
                  <option value="/src/assets/images/product_leather_bag_1795757381955.jpg">Tuscan Leather Duffel</option>
                  <option value="/src/assets/images/product_headphones_1795757382273.jpg">Studio ANC Headphones</option>
                  <option value="/src/assets/images/product_perfume_1795757382867.jpg">Avaline Extrait de Parfum</option>
                  <option value="/src/assets/images/product_sunglasses_1795758264023.jpg">Japanese Titanium Sunglasses</option>
                  <option value="/src/assets/images/product_silk_scarf_1795758265219.jpg">Como Mulberry Silk Scarf</option>
                  <option value="/src/assets/images/product_fountain_pen_1795758264891.jpg">Scribe Machined Brass Pen</option>
                  <option value="/src/assets/images/hero_store_banner_1795757381711.jpg">Atelier Knit Collection</option>
                  <option value="/src/assets/images/cosmetic_skincare_cream_1795761859852.jpg">Cosmetics — Rose Velvet Skin Cream</option>
                  <option value="/src/assets/images/cosmetic_eye_palette_1795761861945.jpg">Cosmetics — Rose-Gold Eye Palette</option>
                  <option value="/src/assets/images/women_unstitched_3pc_1795761882122.jpg">Women's Unstitched — 3-Piece Lawn Suit</option>
                  <option value="/src/assets/images/women_stitched_kurta_1795761882752.jpg">Women's Stitched — Embroidered Silk Kurta</option>
                  <option value="/src/assets/images/women_stitched_lehenga_1795761883338.jpg">Women's Stitched — Zardozi Bridal Lehenga</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800 font-semibold"
                >
                  Save & Insert into Inventory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT STOCK & PRICE INLINE */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <h3 className="text-base font-semibold text-stone-950 mb-1">
              Adjust Inventory: {editingProduct.name}
            </h3>
            <p className="text-xs text-stone-400 font-mono mb-4">SKU: {editingProduct.sku}</p>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Stock Count</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={editStockValue}
                    onChange={(e) => setEditStockValue(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg font-mono text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Retail Price ($)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={editPriceValue}
                    onChange={(e) => setEditPriceValue(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg font-mono text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Reason for Audit Adjustment</label>
                <input
                  type="text"
                  required
                  value={editReason}
                  onChange={(e) => setEditReason(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800 font-semibold"
                >
                  Save Stock Adjustment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
