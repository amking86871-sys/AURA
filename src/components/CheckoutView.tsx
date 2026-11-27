import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  CreditCard,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Smartphone,
  Banknote,
  Building,
  Printer,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { PaymentMethodType, ShippingAddress, Order } from '../types';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    couponDiscountAmount,
    formatPrice,
    placeOrder,
    userProfile,
    setCurrentPage,
    isOwnerMode,
  } = useStore();

  // If cart is empty and no confirmed order yet, redirect to shop
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Steps: 1 = Shipping, 2 = Payment Gateway, 3 = Confirmation
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Shipping Form State
  const defaultAddr = userProfile.addresses.find((a) => a.isDefault) || userProfile.addresses[0];
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: defaultAddr?.fullName || userProfile.name,
    email: defaultAddr?.email || userProfile.email,
    phone: defaultAddr?.phone || userProfile.phone,
    addressLine1: defaultAddr?.addressLine1 || '',
    addressLine2: defaultAddr?.addressLine2 || '',
    city: defaultAddr?.city || 'Lahore',
    state: defaultAddr?.state || 'Punjab',
    postalCode: defaultAddr?.postalCode || '54000',
    country: defaultAddr?.country || 'Pakistan',
  });

  const [shippingMethod, setShippingMethod] = useState({
    id: 'express',
    name: 'Express Priority Courier',
    price: cartSubtotal >= 150 ? 0 : 15,
    estimatedDays: '1-2 Business Days',
  });

  // Payment Gateway State
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethodType>('card');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [processingStatusText, setProcessingStatusText] = useState('');

  // Card Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(userProfile.name);
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Mobile Wallet State (JazzCash / EasyPaisa)
  const [walletPhone, setWalletPhone] = useState(userProfile.phone);
  const [walletPin, setWalletPin] = useState('');

  // Bank wire state
  const [bankRefNumber, setBankRefNumber] = useState('');

  // Calculations
  const shippingFee = shippingMethod.price;
  const taxableSubtotal = Math.max(0, cartSubtotal - couponDiscountAmount);
  const estimatedTax = Number((taxableSubtotal * 0.05).toFixed(2));
  const finalOrderTotal = Number((taxableSubtotal + shippingFee + estimatedTax).toFixed(2));

  // Card Brand Detection
  const getCardBrand = (number: string) => {
    const clean = number.replace(/\s+/g, '');
    if (clean.startsWith('4')) return 'Visa';
    if (/^(5[1-5]|2[2-7])/.test(clean)) return 'Mastercard';
    if (/^3[47]/.test(clean)) return 'Amex';
    return 'Credit/Debit';
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      setCardExpiry(`${raw.slice(0, 2)}/${raw.slice(2, 4)}`);
    } else {
      setCardExpiry(raw);
    }
  };

  const autofillDemoTestCard = () => {
    setCardNumber('4242 4242 4242 4242');
    setCardHolder(userProfile.name || 'Ahmed Malik');
    setCardExpiry('12/28');
    setCardCvv('382');
  };

  // Payment Execution & Order Submission
  const handleAuthorizeAndPlaceOrder = () => {
    setIsProcessingPayment(true);

    if (selectedPaymentMethod === 'card') {
      setProcessingStatusText('Connecting to 256-bit Payment Gateway...');
      setTimeout(() => {
        setProcessingStatusText('Running 3D Secure fraud check & tokenization...');
      }, 700);
      setTimeout(() => {
        setProcessingStatusText('Payment authorized successfully by bank!');
      }, 1500);
    } else if (selectedPaymentMethod === 'jazzcash' || selectedPaymentMethod === 'easypaisa') {
      setProcessingStatusText(`Sending instant push authorization to ${walletPhone}...`);
      setTimeout(() => {
        setProcessingStatusText('Wallet account verified and debited.');
      }, 1200);
    } else if (selectedPaymentMethod === 'paypal') {
      setProcessingStatusText('Capturing verified PayPal Express token...');
      setTimeout(() => {
        setProcessingStatusText('PayPal transaction approved.');
      }, 1200);
    } else {
      setProcessingStatusText('Creating confirmed order manifest...');
    }

    setTimeout(() => {
      // Create order in store
      const order = placeOrder({
        items: cart,
        shippingAddress,
        shippingMethod,
        subtotal: cartSubtotal,
        discount: couponDiscountAmount,
        shippingCost: shippingFee,
        tax: estimatedTax,
        total: finalOrderTotal,
        paymentMethod: selectedPaymentMethod,
        paymentStatus: selectedPaymentMethod === 'cod' ? 'Pending Cash on Delivery' : 'Paid',
        orderStatus: 'Placed',
        estimatedDelivery: 'November 30, 2026',
      });

      setConfirmedOrder(order);
      setIsProcessingPayment(false);
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1900);
  };

  // Step 3: Order Confirmation Screen
  if (step === 3 && confirmedOrder) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xl overflow-hidden p-8 md:p-12 text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-xs font-mono uppercase tracking-widest text-emerald-800 font-semibold">
            Payment & Order Confirmed
          </span>

          <h1 className="text-2xl md:text-3xl font-serif text-stone-950 mt-2">
            Thank you for your order, {confirmedOrder.shippingAddress.fullName.split(' ')[0]}
          </h1>

          <p className="text-xs text-stone-500 mt-2 max-w-md mx-auto">
            Order <strong className="text-stone-900 font-mono">#{confirmedOrder.id}</strong> has been received and dispatched to our fulfillment team. Inventory has been updated automatically.
          </p>

          {/* Tracking Card */}
          <div className="my-8 p-6 bg-stone-50 rounded-xl border border-stone-200 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
              <div>
                <span className="text-xs text-stone-400">Tracking Reference</span>
                <div className="text-sm font-mono font-semibold text-stone-900">
                  {confirmedOrder.trackingNumber}
                </div>
              </div>
              <div>
                <span className="text-xs text-stone-400">Estimated Delivery</span>
                <div className="text-sm font-semibold text-stone-900">
                  {confirmedOrder.estimatedDelivery}
                </div>
              </div>
              <div>
                <span className="text-xs text-stone-400">Payment Method</span>
                <div className="text-sm font-semibold text-stone-900 capitalize">
                  {confirmedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : `${confirmedOrder.paymentMethod.toUpperCase()} (Authorized)`}
                </div>
              </div>
            </div>

            {/* Visual Shipment Timeline */}
            <div className="pt-6">
              <div className="text-xs font-medium text-stone-600 mb-4">Shipment Progress</div>
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-stone-900 text-white flex items-center justify-center text-[10px] font-bold">1</div>
                  <span className="mt-2 font-semibold text-stone-900">Order Placed</span>
                  <span className="text-[10px] text-stone-400">Today</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-stone-200 text-stone-600 flex items-center justify-center text-[10px]">2</div>
                  <span className="mt-2 text-stone-600">Processing</span>
                  <span className="text-[10px] text-stone-400">Atelier QA</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-stone-200 text-stone-600 flex items-center justify-center text-[10px]">3</div>
                  <span className="mt-2 text-stone-600">Dispatched</span>
                  <span className="text-[10px] text-stone-400">Courier Hub</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-stone-200 text-stone-600 flex items-center justify-center text-[10px]">4</div>
                  <span className="mt-2 text-stone-600">Delivered</span>
                  <span className="text-[10px] text-stone-400">Handover</span>
                </div>
              </div>
            </div>
          </div>

          {/* Itemized Receipt Breakdown */}
          <div className="text-left bg-white border border-stone-200 rounded-xl p-6 mb-8">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900 mb-4">
              Itemized Manifest
            </h3>
            <div className="divide-y divide-stone-100">
              {confirmedOrder.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover rounded bg-stone-100 border border-stone-200"
                    />
                    <div>
                      <div className="font-semibold text-stone-900">{item.product.name}</div>
                      <div className="text-stone-400 text-[11px]">
                        Qty: {item.quantity} {item.selectedSize ? `· Size: ${item.selectedSize}` : ''}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-medium text-stone-900">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-stone-200 space-y-1.5 text-xs text-right">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatPrice(confirmedOrder.subtotal)}</span>
              </div>
              {confirmedOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promotional Discount</span>
                  <span className="font-mono tabular-nums">-{formatPrice(confirmedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-500">
                <span>Shipping ({confirmedOrder.shippingMethod.name})</span>
                <span className="font-mono tabular-nums">
                  {confirmedOrder.shippingCost === 0 ? 'Free' : formatPrice(confirmedOrder.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Sales Tax</span>
                <span className="font-mono tabular-nums">{formatPrice(confirmedOrder.tax)}</span>
              </div>
              <div className="flex justify-between font-semibold text-sm text-stone-950 pt-2 border-t border-stone-100">
                <span>Total Amount Paid</span>
                <span className="text-base font-mono tabular-nums">{formatPrice(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          {/* Action Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors flex items-center gap-2"
            >
              <Printer className="w-3.5 h-3.5" /> Print Tax Receipt
            </button>
            <button
              onClick={() => setCurrentPage('profile')}
              className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
            >
              Track in Profile & Orders
            </button>
            {isOwnerMode && (
              <button
                onClick={() => setCurrentPage('inventory')}
                className="px-5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold hover:bg-amber-100 transition-colors"
              >
                Inspect in Inventory Portal →
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // If cart is empty and not on step 3
  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <h2 className="text-xl font-serif text-stone-900 mb-2">No Items to Checkout</h2>
        <p className="text-xs text-stone-500 mb-6">Your shopping bag is empty. Please select products to continue.</p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="px-5 py-2.5 bg-stone-950 text-white text-xs font-semibold rounded-lg"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Checkout Breadcrumb Header */}
      <div className="mb-8 border-b border-stone-200 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif text-stone-950">Express Checkout</h1>
          <div className="flex items-center gap-2 text-xs text-stone-500 mt-1">
            <span className={step >= 1 ? 'text-stone-900 font-semibold' : ''}>1. Shipping Address</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className={step >= 2 ? 'text-stone-900 font-semibold' : ''}>2. Payment Gateway</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className={step === 3 ? 'text-stone-900 font-semibold' : ''}>3. Manifest Confirmation</span>
          </div>
        </div>

        <button
          onClick={() => setCurrentPage('cart')}
          className="text-xs text-stone-600 hover:text-stone-950 flex items-center gap-1 font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Bag
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Step 1 & 2 Left Columns */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* STEP 1: Shipping Destination */}
          <div className={`bg-white rounded-xl border border-stone-200 p-6 md:p-8 transition-opacity ${step !== 1 ? 'opacity-80' : ''}`}>
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs font-bold">
                  1
                </div>
                <h2 className="text-base font-semibold text-stone-950">Shipping Destination</h2>
              </div>
              {step > 1 && (
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900 underline"
                >
                  Edit
                </button>
              )}
            </div>

            {step === 1 ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(2);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.fullName}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Email (For tracking & invoice)</label>
                    <input
                      type="email"
                      required
                      value={shippingAddress.email}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, email: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Mobile Phone (Courier contact)</label>
                    <input
                      type="tel"
                      required
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Country / Region</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.country}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="House/Villa #, Street, Sector / Area"
                    value={shippingAddress.addressLine1}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, addressLine1: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">State / Province</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Postal / Zip Code</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.postalCode}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-800"
                    />
                  </div>
                </div>

                {/* Shipping Method Selection */}
                <div className="pt-4 border-t border-stone-100">
                  <label className="block text-xs font-semibold text-stone-900 mb-2">Courier Dispatch Speed</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setShippingMethod({
                        id: 'express',
                        name: 'Express Priority Courier',
                        price: cartSubtotal >= 150 ? 0 : 15,
                        estimatedDays: '1-2 Business Days'
                      })}
                      className={`p-3 rounded-lg border text-left flex items-start justify-between transition-colors ${
                        shippingMethod.id === 'express'
                          ? 'border-stone-900 bg-stone-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold text-stone-900">Express Priority Courier</div>
                        <div className="text-[11px] text-stone-500 mt-0.5">1-2 Days with GPS live tracking</div>
                      </div>
                      <span className="text-xs font-mono font-semibold text-stone-900">
                        {cartSubtotal >= 150 ? 'Free' : formatPrice(15)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingMethod({
                        id: 'standard',
                        name: 'Standard Insured Ground',
                        price: 0,
                        estimatedDays: '3-5 Business Days'
                      })}
                      className={`p-3 rounded-lg border text-left flex items-start justify-between transition-colors ${
                        shippingMethod.id === 'standard'
                          ? 'border-stone-900 bg-stone-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold text-stone-900">Standard Insured Ground</div>
                        <div className="text-[11px] text-stone-500 mt-0.5">3-5 Days tracked dispatch</div>
                      </div>
                      <span className="text-xs font-mono font-semibold text-stone-900">
                        Free
                      </span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 py-3 bg-stone-900 text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-stone-800 transition-colors"
                >
                  Proceed to Online Payment Gateway →
                </button>
              </form>
            ) : (
              <div className="text-xs text-stone-600 flex justify-between items-center">
                <div>
                  <div className="font-semibold text-stone-900">{shippingAddress.fullName} · {shippingAddress.phone}</div>
                  <div>{shippingAddress.addressLine1}, {shippingAddress.city}, {shippingAddress.country}</div>
                  <div className="text-stone-400 mt-0.5">{shippingMethod.name} ({shippingMethod.estimatedDays})</div>
                </div>
              </div>
            )}
          </div>

          {/* STEP 2: Online Payment Gateway Integration */}
          <div className={`bg-white rounded-xl border border-stone-200 p-6 md:p-8 ${step !== 2 ? 'opacity-60' : ''}`}>
            <div className="flex items-center gap-2.5 pb-4 border-b border-stone-100 mb-6">
              <div className="w-7 h-7 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <h2 className="text-base font-semibold text-stone-950">Online Payment Gateway Integration</h2>
                <p className="text-xs text-stone-500">Select your preferred payment method & authorize securely.</p>
              </div>
            </div>

            {step === 2 && (
              <div className="space-y-6">
                {/* Gateway Tab Selectors (Responsive Grid) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod('card')}
                    className={`p-3 rounded-lg border text-center transition-all flex flex-col items-center gap-1.5 ${
                      selectedPaymentMethod === 'card'
                        ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span className="text-[11px] font-medium leading-none">Credit/Debit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod('jazzcash')}
                    className={`p-3 rounded-lg border text-center transition-all flex flex-col items-center gap-1.5 ${
                      selectedPaymentMethod === 'jazzcash'
                        ? 'border-rose-900 bg-rose-950 text-white shadow-sm'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-rose-500" />
                    <span className="text-[11px] font-medium leading-none">JazzCash</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod('easypaisa')}
                    className={`p-3 rounded-lg border text-center transition-all flex flex-col items-center gap-1.5 ${
                      selectedPaymentMethod === 'easypaisa'
                        ? 'border-emerald-900 bg-emerald-950 text-white shadow-sm'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-emerald-400" />
                    <span className="text-[11px] font-medium leading-none">EasyPaisa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod('paypal')}
                    className={`p-3 rounded-lg border text-center transition-all flex flex-col items-center gap-1.5 ${
                      selectedPaymentMethod === 'paypal'
                        ? 'border-blue-900 bg-blue-950 text-white shadow-sm'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                    <span className="text-[11px] font-medium leading-none">PayPal</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod('cod')}
                    className={`col-span-2 sm:col-span-1 p-3 rounded-lg border text-center transition-all flex flex-col items-center gap-1.5 ${
                      selectedPaymentMethod === 'cod'
                        ? 'border-amber-900 bg-amber-950 text-white shadow-sm'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-amber-400" />
                    <span className="text-[11px] font-medium leading-none">Cash on Del.</span>
                  </button>
                </div>

                {/* Gateway Detail Panels */}

                {/* 1. Credit / Debit Card (Stripe-like) */}
                {selectedPaymentMethod === 'card' && (
                  <div className="p-5 bg-stone-50 rounded-xl border border-stone-200 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-semibold text-stone-900">
                          Stripe 256-Bit SSL Gateway ({getCardBrand(cardNumber)})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={autofillDemoTestCard}
                        className="text-[11px] font-mono text-stone-600 bg-white border border-stone-300 px-2.5 py-1 rounded hover:bg-stone-100 transition-colors"
                      >
                        ⚡ Use Demo Test Card
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="4242 4242 4242 4242"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          className="w-full text-xs font-mono px-3.5 py-2.5 border border-stone-200 rounded-lg bg-white focus:outline-none focus:border-stone-800"
                        />
                        <span className="absolute right-3 top-2.5 text-[10px] font-mono uppercase text-stone-400">
                          {getCardBrand(cardNumber)}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Cardholder Name</label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 border border-stone-200 rounded-lg bg-white focus:outline-none focus:border-stone-800"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={handleCardExpiryChange}
                          className="w-full text-xs font-mono px-3.5 py-2.5 border border-stone-200 rounded-lg bg-white focus:outline-none focus:border-stone-800"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">Security CVC</label>
                        <input
                          type="password"
                          placeholder="123"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.slice(0, 4))}
                          className="w-full text-xs font-mono px-3.5 py-2.5 border border-stone-200 rounded-lg bg-white focus:outline-none focus:border-stone-800"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. JazzCash Integration */}
                {selectedPaymentMethod === 'jazzcash' && (
                  <div className="p-5 bg-rose-50/60 rounded-xl border border-rose-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-rose-700" />
                        <span className="text-xs font-semibold text-rose-950">JazzCash Mobile Wallet Gateway</span>
                      </div>
                      <span className="text-[10px] font-mono text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                        Instant Direct Debit
                      </span>
                    </div>
                    <p className="text-xs text-rose-900/80 leading-relaxed">
                      Enter your registered JazzCash mobile account number. A secure authorization prompt will appear on your phone screen to approve the transaction.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">JazzCash Account Number</label>
                        <input
                          type="tel"
                          value={walletPhone}
                          onChange={(e) => setWalletPhone(e.target.value)}
                          placeholder="0300 1234567"
                          className="w-full text-xs font-mono px-3 py-2 border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-rose-700"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">CNIC Last 6 Digits (Optional)</label>
                        <input
                          type="password"
                          maxLength={6}
                          placeholder="••••••"
                          value={walletPin}
                          onChange={(e) => setWalletPin(e.target.value)}
                          className="w-full text-xs font-mono px-3 py-2 border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-rose-700"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. EasyPaisa Integration */}
                {selectedPaymentMethod === 'easypaisa' && (
                  <div className="p-5 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-emerald-700" />
                        <span className="text-xs font-semibold text-emerald-950">EasyPaisa Mobile Account Gateway</span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        Telenor Microfinance
                      </span>
                    </div>
                    <p className="text-xs text-emerald-900/80 leading-relaxed">
                      Instant direct checkout with your EasyPaisa wallet. You will receive an approval notification in the EasyPaisa mobile application.
                    </p>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">EasyPaisa Mobile Number</label>
                      <input
                        type="tel"
                        value={walletPhone}
                        onChange={(e) => setWalletPhone(e.target.value)}
                        placeholder="0345 1234567"
                        className="w-full max-w-sm text-xs font-mono px-3 py-2 border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-emerald-700"
                      />
                    </div>
                  </div>
                )}

                {/* 4. PayPal Integration */}
                {selectedPaymentMethod === 'paypal' && (
                  <div className="p-5 bg-blue-50/60 rounded-xl border border-blue-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-950">PayPal Express Checkout</span>
                      <span className="text-[10px] font-mono text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                        Global Buyer Protection
                      </span>
                    </div>
                    <p className="text-xs text-blue-900/80 leading-relaxed">
                      Click the authorization button below to authenticate with PayPal. Your account will be charged {formatPrice(finalOrderTotal)}.
                    </p>
                  </div>
                )}

                {/* 5. Cash on Delivery (COD) */}
                {selectedPaymentMethod === 'cod' && (
                  <div className="p-5 bg-amber-50/70 rounded-xl border border-amber-200 space-y-2">
                    <div className="flex items-center gap-2">
                      <Banknote className="w-4 h-4 text-amber-700" />
                      <span className="text-xs font-semibold text-amber-950">Cash on Delivery (Pay upon Receipt)</span>
                    </div>
                    <p className="text-xs text-amber-900/80 leading-relaxed">
                      Please have the exact cash amount of <strong className="font-mono text-amber-950">{formatPrice(finalOrderTotal)}</strong> ready when the courier arrives. An SMS confirmation will be sent to your phone prior to dispatch.
                    </p>
                  </div>
                )}

                {/* Processing Overlay Modal */}
                {isProcessingPayment && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-xs">
                    <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl space-y-4">
                      <Loader2 className="w-10 h-10 text-stone-900 animate-spin mx-auto" />
                      <h4 className="text-sm font-semibold text-stone-900">Authorizing Transaction</h4>
                      <p className="text-xs text-stone-500 font-mono animate-pulse">
                        {processingStatusText}
                      </p>
                      <div className="pt-2 text-[10px] text-stone-400">
                        Please do not refresh or navigate back.
                      </div>
                    </div>
                  </div>
                )}

                {/* Primary Authorization Button */}
                <button
                  type="button"
                  onClick={handleAuthorizeAndPlaceOrder}
                  disabled={isProcessingPayment}
                  className="w-full py-3.5 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-emerald-400" />
                  <span>Authorize & Pay {formatPrice(finalOrderTotal)}</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-stone-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Your payment details are encrypted using tokenized 256-bit TLS protocol.</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Right Column */}
        <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-5 sticky top-24">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <h2 className="text-base font-semibold text-stone-950">In Your Order</h2>
            <span className="text-xs font-mono text-stone-500">({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
          </div>

          {/* Mini items list */}
          <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-stone-100">
            {cart.map((item, idx) => (
              <div key={idx} className="pt-2 first:pt-0 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-cover rounded bg-stone-100 border border-stone-200 shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold text-stone-900 line-clamp-1">{item.product.name}</h4>
                    <span className="text-stone-400 text-[11px]">
                      Qty {item.quantity} {item.selectedSize ? `· ${item.selectedSize}` : ''}
                    </span>
                  </div>
                </div>
                <span className="font-mono font-medium text-stone-900 tabular-nums">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <div className="space-y-2 pt-4 border-t border-stone-100 text-xs">
            <div className="flex justify-between text-stone-500">
              <span>Items Subtotal</span>
              <span className="font-mono tabular-nums text-stone-900">{formatPrice(cartSubtotal)}</span>
            </div>
            {couponDiscountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Voucher Discount</span>
                <span className="font-mono tabular-nums">-{formatPrice(couponDiscountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-500">
              <span>Courier Delivery</span>
              <span className="font-mono tabular-nums text-stone-900">
                {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Estimated Sales Tax (5%)</span>
              <span className="font-mono tabular-nums text-stone-900">{formatPrice(estimatedTax)}</span>
            </div>
            <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline text-sm font-semibold text-stone-950">
              <span>Total Amount</span>
              <span className="text-xl font-mono tabular-nums">{formatPrice(finalOrderTotal)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
