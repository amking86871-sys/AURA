import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Mail, Phone, MapPin, Clock, MessageSquare, ChevronDown, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ContactView: React.FC = () => {
  const { showToast } = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Product Inquiry & Horology Specs');
  const [orderRef, setOrderRef] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ Accordion State
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Which online payment gateways do you accept?',
      a: 'We support 256-bit SSL encrypted Credit/Debit cards (Visa, Mastercard, American Express via Stripe), PayPal Express, JazzCash, EasyPaisa, Direct IBAN Wire Transfer, and Cash on Delivery (COD) across Pakistan.'
    },
    {
      q: 'How does real-time inventory management work in the store?',
      a: 'Our inventory engine operates in real-time. The moment an order is confirmed at checkout, the product stock is automatically decremented across warehouse shelves and logged in our audit history. If an item stock reaches zero, it automatically prevents over-ordering.'
    },
    {
      q: 'What is your shipping and insured delivery timeframe?',
      a: 'Express Priority Courier delivers within 1-2 business days with SMS & real-time tracking. Standard Insured Ground takes 3-5 business days. All orders above $150 qualify for complimentary delivery.'
    },
    {
      q: 'How can I track my placed order?',
      a: 'Visit the "User Profile & Orders" section from the top navigation bar. You will find your real-time shipment progress timeline, tracking number, itemized tax invoice, and direct re-order options.'
    },
    {
      q: 'What is your guarantee and return policy?',
      a: 'We offer an unconditional 30-day return policy. Every shipment arrives with a pre-printed prepaid courier return label. Timepieces include a 5-year international movement warranty.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) return;

    setIsSubmitted(true);
    showToast('Inquiry received. A concierge will respond within 4 business hours.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Header */}
      <div className="max-w-2xl border-b border-stone-200 pb-6">
        <span className="text-xs font-mono uppercase tracking-widest text-stone-500">Concierge Desk</span>
        <h1 className="text-2xl md:text-3xl font-serif text-stone-950 mt-1">Contact Our Ateliers</h1>
        <p className="text-xs text-stone-500 mt-2 leading-relaxed">
          Whether inquiring about private horology bespoke commissions, order delivery status, or wholesale inventory, our concierge team is at your disposal.
        </p>
      </div>

      {/* Main 2-Column: Form + Contact Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Contact Form Left 2 Columns */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 md:p-10 shadow-xs">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif text-stone-900">Inquiry Dispatched Successfully</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
                Thank you, <strong className="text-stone-900">{fullName}</strong>. Your ticket has been logged with reference <span className="font-mono text-stone-800">#TK-{Math.floor(10000 + Math.random() * 90000)}</span>. A dedicated concierge will email you at <strong className="text-stone-900">{email}</strong>.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setMessage('');
                }}
                className="mt-4 px-5 py-2.5 bg-stone-950 text-white text-xs font-semibold rounded-xl hover:bg-stone-800 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-stone-700 mb-1.5">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmed Malik"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="ahmed@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-stone-700 mb-1.5">Contact Phone</label>
                  <input
                    type="tel"
                    placeholder="+92 300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1.5">Order Reference # (If Applicable)</label>
                  <input
                    type="text"
                    placeholder="e.g. #AUR-89412"
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900 font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1.5">Subject / Department</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg bg-white focus:outline-none focus:border-stone-900"
                >
                  <option value="Product Inquiry & Horology Specs">Product Inquiry & Horology Specs</option>
                  <option value="Order Tracking & Courier Delivery">Order Tracking & Courier Delivery</option>
                  <option value="Payment Gateway & Invoicing Support">Payment Gateway & Invoicing Support</option>
                  <option value="Artisanal Leather Customization">Artisanal Leather Customization</option>
                  <option value="Returns & Warranty Claim">Returns & Warranty Claim</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1.5">Your Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can our concierge assist your collection today?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-900"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-stone-950 hover:bg-stone-800 text-white font-semibold uppercase tracking-wider rounded-xl transition-all shadow-sm cursor-pointer"
              >
                Transmit Inquiry to Concierge
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Your privacy is protected. Average response SLA: under 4 business hours.</span>
              </div>
            </form>
          )}
        </div>

        {/* Right Info Column: Showrooms & Direct Contacts */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-stone-950 uppercase tracking-wider">
              Flagship Ateliers
            </h3>

            <div className="space-y-4 text-xs divide-y divide-stone-100">
              <div className="pt-2 first:pt-0 space-y-1">
                <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-stone-600" />
                  <span>Lahore Flagship Boutique</span>
                </div>
                <p className="text-stone-500 pl-5">
                  Villa 42-C, Sector 5, Gulberg III, Lahore, Pakistan
                </p>
                <p className="text-stone-400 pl-5 font-mono text-[11px]">
                  Mon–Sat: 11:00 AM – 9:00 PM PKT
                </p>
              </div>

              <div className="pt-3 space-y-1">
                <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-stone-600" />
                  <span>Karachi Private Salon</span>
                </div>
                <p className="text-stone-500 pl-5">
                  Clifton Block 4, Ocean Promenade, Karachi, Pakistan
                </p>
                <p className="text-stone-400 pl-5 font-mono text-[11px]">
                  Mon–Sat: 12:00 PM – 10:00 PM PKT
                </p>
              </div>

              <div className="pt-3 space-y-1">
                <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-stone-600" />
                  <span>Islamabad Horology Lounge</span>
                </div>
                <p className="text-stone-500 pl-5">
                  F-7 Markaz, Jinnah Super, Islamabad, Pakistan
                </p>
                <p className="text-stone-400 pl-5 font-mono text-[11px]">
                  Mon–Sun: 11:00 AM – 8:00 PM PKT
                </p>
              </div>
            </div>
          </div>

          <div className="bg-stone-100 rounded-2xl border border-stone-200 p-6 space-y-3 text-xs">
            <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
              Direct Digital Channels
            </h4>
            <div className="flex items-center gap-2.5 text-stone-700">
              <Mail className="w-4 h-4 text-stone-500" />
              <span>concierge@aura-retail.com</span>
            </div>
            <div className="flex items-center gap-2.5 text-stone-700">
              <Phone className="w-4 h-4 text-stone-500" />
              <span className="font-mono">+92 (042) 3578-9410 / +92 300 8472910</span>
            </div>
            <div className="flex items-center gap-2.5 text-stone-700">
              <Clock className="w-4 h-4 text-stone-500" />
              <span>24/7 Priority WhatsApp & Courier Dispatch</span>
            </div>
          </div>
        </div>

      </div>

      {/* Interactive FAQ Accordion */}
      <div className="border-t border-stone-200 pt-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-stone-500">Self Service Knowledge</span>
          <h2 className="text-2xl font-serif text-stone-950 mt-1">Frequently Answered Questions</h2>
        </div>

        <div className="max-w-3xl mx-auto divide-y divide-stone-200 bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
          {faqs.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div key={idx} className="py-4 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setExpandedFaq(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-4 text-sm font-semibold text-stone-900 hover:text-amber-900 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-stone-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs text-stone-600 leading-relaxed pr-6 animate-in fade-in">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
