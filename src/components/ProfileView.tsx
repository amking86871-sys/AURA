import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  User,
  Package,
  MapPin,
  Heart,
  Settings,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Truck,
  RotateCcw,
  Printer,
  ChevronRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { ShippingAddress, Order } from '../types';

export const ProfileView: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    addAddress,
    removeAddress,
    setDefaultAddress,
    orders,
    cancelOrder,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    formatPrice,
    setCurrentPage,
    setSelectedProductId,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'wishlist' | 'settings'>('orders');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // Edit Profile Info Modal/Form
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [nameInput, setNameInput] = useState(userProfile.name);
  const [emailInput, setEmailInput] = useState(userProfile.email);
  const [phoneInput, setPhoneInput] = useState(userProfile.phone);

  // Add Address Modal/Form
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddrFullName, setNewAddrFullName] = useState(userProfile.name);
  const [newAddrPhone, setNewAddrPhone] = useState(userProfile.phone);
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('Lahore');
  const [newAddrState, setNewAddrState] = useState('Punjab');
  const [newAddrPostal, setNewAddrPostal] = useState('54000');
  const [newAddrCountry, setNewAddrCountry] = useState('Pakistan');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: nameInput,
      email: emailInput,
      phone: phoneInput,
    });
    setIsEditingInfo(false);
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrStreet || !newAddrCity) return;

    addAddress({
      fullName: newAddrFullName,
      email: userProfile.email,
      phone: newAddrPhone,
      addressLine1: newAddrStreet,
      city: newAddrCity,
      state: newAddrState,
      postalCode: newAddrPostal,
      country: newAddrCountry,
    });

    setIsAddingAddress(false);
    setNewAddrStreet('');
  };

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      
      {/* Profile Header Hero Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
        <div className="flex items-center gap-5">
          <div className="relative w-16 h-16 shrink-0">
            <img
              src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
              alt="AURA Member Emblem"
              className="w-16 h-16 rounded-full object-cover border-2 border-stone-900 bg-stone-950 shadow-sm"
            />
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-amber-300 text-stone-950 text-[11px] font-serif font-bold flex items-center justify-center border border-white shadow-xs">
              {userProfile.name.charAt(0)}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-serif text-stone-950">{userProfile.name}</h1>
              <span className="text-[11px] font-mono uppercase bg-stone-100 text-stone-700 px-2 py-0.5 rounded">
                {userProfile.memberTier}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mt-1">
              <span>{userProfile.email}</span>
              <span>·</span>
              <span className="font-mono">{userProfile.phone}</span>
              <span>·</span>
              <span>Member since {userProfile.joinedDate}</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsEditingInfo(true)}
          className="px-4 py-2 border border-stone-300 rounded-lg text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
        >
          Edit Profile Information
        </button>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-lg w-fit max-w-full overflow-x-auto">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-white text-stone-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>Orders & Tracking ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'addresses'
              ? 'bg-white text-stone-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Saved Addresses ({userProfile.addresses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'wishlist'
              ? 'bg-white text-stone-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Wishlist ({wishlist.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-white text-stone-950 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Preferences</span>
        </button>
      </div>

      {/* TAB 1: ORDER HISTORY & REAL-TIME TRACKING */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-xl border border-stone-200 p-8 space-y-3">
              <Package className="w-10 h-10 text-stone-400 mx-auto" />
              <h3 className="text-base font-semibold text-stone-900">No Past Orders Found</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Once you complete checkout with any online payment gateway, your orders and tracking records will appear here.
              </p>
              <button
                onClick={() => setCurrentPage('shop')}
                className="mt-2 px-5 py-2.5 bg-stone-950 text-white text-xs font-semibold rounded-xl"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const isDelivered = order.orderStatus === 'Delivered';
                const isCancelled = order.orderStatus === 'Cancelled';
                const canCancel = order.orderStatus === 'Placed' || order.orderStatus === 'Processing';

                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs hover:border-stone-300 transition-colors"
                  >
                    {/* Order Top Bar */}
                    <div className="p-4 sm:p-5 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                      <div className="flex flex-wrap items-center gap-4">
                        <div>
                          <span className="text-stone-400 block text-[11px]">Order Reference</span>
                          <span className="font-mono font-bold text-stone-900">#{order.id}</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block text-[11px]">Date Placed</span>
                          <span className="font-mono text-stone-800">{order.date}</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block text-[11px]">Total Paid</span>
                          <span className="font-mono font-bold text-stone-900 tabular-nums">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                        <div>
                          <span className="text-stone-400 block text-[11px]">Payment</span>
                          <span className="capitalize text-stone-800 font-medium">
                            {order.paymentMethod} ({order.paymentStatus})
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-1 rounded text-xs font-semibold uppercase font-mono ${
                          isDelivered
                            ? 'bg-emerald-100 text-emerald-800'
                            : isCancelled
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-stone-900 text-white'
                        }`}>
                          {order.orderStatus}
                        </span>

                        <button
                          onClick={() => setSelectedOrderDetails(order)}
                          className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs font-semibold text-stone-800 hover:bg-stone-100 transition-colors"
                        >
                          Inspect Tracking Details
                        </button>
                      </div>
                    </div>

                    {/* Order Items Preview */}
                    <div className="p-5 divide-y divide-stone-100">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 object-cover rounded bg-stone-100 border border-stone-200 shrink-0"
                            />
                            <div>
                              <h4 className="font-semibold text-stone-900">{item.product.name}</h4>
                              <div className="text-stone-500 text-[11px] mt-0.5">
                                Qty: {item.quantity} {item.selectedSize ? `· ${item.selectedSize}` : ''} {item.selectedColor ? `· ${item.selectedColor}` : ''}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="font-mono font-semibold text-stone-900 tabular-nums">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => {
                                addToCart(item.product, 1, item.selectedColor, item.selectedSize);
                              }}
                              className="px-2.5 py-1 text-[11px] text-stone-700 hover:text-stone-950 font-medium border border-stone-200 rounded hover:bg-stone-50 transition-colors"
                            >
                              Buy Again
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Quick Tracking Status strip */}
                    <div className="px-5 py-3 bg-stone-50/50 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
                      <div className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-stone-600" />
                        <span>Courier: <strong className="font-mono text-stone-800">{order.trackingNumber}</strong></span>
                        <span>· Est. Handover: <strong className="text-stone-800">{order.estimatedDelivery}</strong></span>
                      </div>

                      {canCancel && (
                        <button
                          onClick={() => cancelOrder(order.id)}
                          className="text-[11px] text-rose-600 hover:text-rose-800 font-medium underline"
                        >
                          Cancel Order & Restock Items
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ADDRESS BOOK */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-950">
              Delivery Destinations
            </h3>
            <button
              onClick={() => setIsAddingAddress(true)}
              className="px-3.5 py-2 bg-stone-950 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-stone-800 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Address</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userProfile.addresses.map((addr) => (
              <div
                key={addr.id}
                className={`bg-white rounded-xl border p-5 space-y-3 relative transition-all ${
                  addr.isDefault ? 'border-stone-900 ring-1 ring-stone-900 shadow-2xs' : 'border-stone-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs text-stone-900">{addr.fullName}</span>
                    {addr.isDefault && (
                      <span className="bg-stone-900 text-white text-[10px] font-mono px-2 py-0.5 rounded">
                        Default
                      </span>
                    )}
                  </div>
                  {userProfile.addresses.length > 1 && (
                    <button
                      onClick={() => removeAddress(addr.id)}
                      className="text-stone-400 hover:text-rose-600 p-1"
                      title="Delete Address"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="text-xs text-stone-600 leading-relaxed">
                  <div>{addr.addressLine1}</div>
                  {addr.addressLine2 && <div>{addr.addressLine2}</div>}
                  <div>{addr.city}, {addr.state} {addr.postalCode}</div>
                  <div className="font-mono text-stone-400 mt-1">{addr.country} · {addr.phone}</div>
                </div>

                {!addr.isDefault && (
                  <button
                    onClick={() => setDefaultAddress(addr.id)}
                    className="text-xs font-semibold text-stone-700 hover:text-stone-950 underline pt-1"
                  >
                    Set as default delivery address
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SAVED WISHLIST */}
      {activeTab === 'wishlist' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-950">
              Private Curated Wishlist ({wishlistProducts.length})
            </h3>
            {wishlistProducts.length > 0 && (
              <button
                onClick={() => {
                  wishlistProducts.forEach((p) => {
                    if (p.stock > 0) addToCart(p, 1);
                  });
                }}
                className="px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-stone-800 transition-colors"
              >
                Add All In-Stock Items to Bag
              </button>
            )}
          </div>

          {wishlistProducts.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-xl border border-stone-200 p-8 space-y-3">
              <Heart className="w-10 h-10 text-stone-300 mx-auto" />
              <h4 className="text-sm font-semibold text-stone-900">Your Wishlist is Empty</h4>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Save pieces as you browse to track their inventory status and reserve your selection.
              </p>
              <button
                onClick={() => setCurrentPage('shop')}
                className="px-4 py-2 bg-stone-950 text-white text-xs font-semibold rounded-lg"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistProducts.map((p) => (
                <div key={p.id} className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col justify-between">
                  <div className="aspect-4/3 bg-stone-100 overflow-hidden relative">
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-stone-800 hover:text-rose-600 shadow-sm"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-4 space-y-2">
                    <span className="text-[10px] font-mono uppercase text-stone-400">{p.category}</span>
                    <h4 className="text-xs font-semibold text-stone-900 line-clamp-1">{p.name}</h4>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-stone-900 tabular-nums">{formatPrice(p.price)}</span>
                      <span className="text-stone-400 font-mono text-[11px]">{p.stock > 0 ? `${p.stock} in stock` : 'Sold out'}</span>
                    </div>
                    <button
                      onClick={() => addToCart(p, 1)}
                      disabled={p.stock <= 0}
                      className="w-full mt-2 py-2 bg-stone-950 hover:bg-stone-800 disabled:bg-stone-200 text-white disabled:text-stone-400 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      {p.stock > 0 ? 'Add to Bag' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PREFERENCES & SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-xl border border-stone-200 p-6 md:p-8 max-w-2xl space-y-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-950 pb-2 border-b border-stone-100">
            Communication & Notification Preferences
          </h3>

          <div className="space-y-4 text-xs">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={userProfile.notifications.orderUpdates}
                className="mt-0.5 rounded accent-stone-900"
              />
              <div>
                <span className="font-semibold text-stone-900 block">Real-Time SMS & Courier Updates</span>
                <span className="text-stone-500">Receive dispatch and delivery progress text alerts on your phone.</span>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={userProfile.notifications.inventoryAlerts}
                className="mt-0.5 rounded accent-stone-900"
              />
              <div>
                <span className="font-semibold text-stone-900 block">Restock & Low Inventory Notifications</span>
                <span className="text-stone-500">Alerts when items in your saved wishlist are restocked by the atelier.</span>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={userProfile.notifications.promotionalOffers}
                className="mt-0.5 rounded accent-stone-900"
              />
              <div>
                <span className="font-semibold text-stone-900 block">Private Salon Invitations & Vouchers</span>
                <span className="text-stone-500">Early access keys for VIP seasonal sales and horology auctions.</span>
              </div>
            </label>
          </div>
        </div>
      )}

      {/* MODAL: ORDER DETAILS & LIVE SHIPMENT TRACKER */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <div>
                <span className="text-xs font-mono text-stone-400">Order Manifest</span>
                <h3 className="text-lg font-serif text-stone-950">#{selectedOrderDetails.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="text-stone-400 hover:text-stone-900 text-xs font-semibold px-2 py-1 rounded"
              >
                Close ✕
              </button>
            </div>

            {/* Shipment Status Visual Tracker */}
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-stone-500 font-medium">Shipment Progress</span>
                <span className="font-mono text-stone-900 font-semibold">{selectedOrderDetails.orderStatus}</span>
              </div>

              {/* Progress Steps */}
              <div className="grid grid-cols-4 gap-2 text-center text-[11px] pt-2">
                {['Placed', 'Processing', 'Shipped', 'Delivered'].map((st, idx) => {
                  const statuses = ['Placed', 'Processing', 'Shipped', 'Delivered'];
                  const currentIdx = statuses.indexOf(selectedOrderDetails.orderStatus);
                  const isPassed = currentIdx >= idx;

                  return (
                    <div key={st} className="flex flex-col items-center">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        isPassed ? 'bg-stone-900 text-white' : 'bg-stone-200 text-stone-500'
                      }`}>
                        {idx + 1}
                      </div>
                      <span className={`mt-1 font-medium ${isPassed ? 'text-stone-900' : 'text-stone-400'}`}>
                        {st}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-[11px] text-stone-500 flex justify-between border-t border-stone-200">
                <span>Courier Tracking: <strong className="font-mono text-stone-900">{selectedOrderDetails.trackingNumber}</strong></span>
                <span>Est. Handover: <strong className="text-stone-900">{selectedOrderDetails.estimatedDelivery}</strong></span>
              </div>
            </div>

            {/* Items */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900 mb-3">
                Purchased Items
              </h4>
              <div className="divide-y divide-stone-100 text-xs">
                {selectedOrderDetails.items.map((i, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={i.product.image}
                        alt={i.product.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-cover rounded bg-stone-100"
                      />
                      <div>
                        <div className="font-semibold text-stone-900">{i.product.name}</div>
                        <div className="text-stone-400 text-[11px]">Qty: {i.quantity}</div>
                      </div>
                    </div>
                    <span className="font-mono font-medium text-stone-900">
                      {formatPrice(i.product.price * i.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="pt-3 border-t border-stone-200 space-y-1 text-xs">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatPrice(selectedOrderDetails.subtotal)}</span>
              </div>
              {selectedOrderDetails.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span className="font-mono tabular-nums">-{formatPrice(selectedOrderDetails.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-500">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {selectedOrderDetails.shippingCost === 0 ? 'Complimentary' : formatPrice(selectedOrderDetails.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-stone-950 pt-2 border-t border-stone-100 text-sm">
                <span>Total Settled</span>
                <span className="font-mono tabular-nums">{formatPrice(selectedOrderDetails.total)}</span>
              </div>
            </div>

            {/* Print and Close buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 border border-stone-300 text-xs font-medium rounded-lg hover:bg-stone-50 flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print Invoice
              </button>
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-stone-800"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EDIT PROFILE INFO */}
      {isEditingInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <h3 className="text-base font-semibold text-stone-950 mb-4 pb-2 border-b border-stone-100">
              Update Profile Information
            </h3>
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsEditingInfo(false)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800 font-semibold"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD SHIPPING ADDRESS */}
      {isAddingAddress && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <h3 className="text-base font-semibold text-stone-950 mb-4 pb-2 border-b border-stone-100">
              Add New Shipping Destination
            </h3>
            <form onSubmit={handleCreateAddress} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Recipient Name</label>
                <input
                  type="text"
                  required
                  value={newAddrFullName}
                  onChange={(e) => setNewAddrFullName(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Mobile Phone</label>
                <input
                  type="tel"
                  required
                  value={newAddrPhone}
                  onChange={(e) => setNewAddrPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="Plot/House #, Street, Block"
                  value={newAddrStreet}
                  onChange={(e) => setNewAddrStreet(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={newAddrCity}
                    onChange={(e) => setNewAddrCity(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">State / Province</label>
                  <input
                    type="text"
                    required
                    value={newAddrState}
                    onChange={(e) => setNewAddrState(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={newAddrPostal}
                    onChange={(e) => setNewAddrPostal(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Country</label>
                  <input
                    type="text"
                    required
                    value={newAddrCountry}
                    onChange={(e) => setNewAddrCountry(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(false)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800 font-semibold"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
