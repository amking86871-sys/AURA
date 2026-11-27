import React from 'react';
import { useStore } from '../context/StoreContext';
import { Shield, Sparkles, Feather, Globe, ArrowRight } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { setCurrentPage } = useStore();

  return (
    <div className="space-y-20 pb-20">
      
      {/* Hero Banner */}
      <section className="relative max-w-7xl mx-auto px-6 pt-10">
        <div className="relative rounded-2xl overflow-hidden bg-stone-900 min-h-[440px] flex items-center p-8 md:p-16">
          <img
            src="/src/assets/images/hero_store_banner_1795757381711.jpg"
            alt="Atelier Heritage"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover brightness-60"
          />
          <div className="relative z-10 max-w-2xl text-white space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/Regal_AURA_Crown_Emblem_e34791db.png"
                alt="AURA Emblem"
                className="w-10 h-10 rounded-full border border-stone-600 bg-stone-950 shadow-md object-cover shrink-0"
              />
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300">
                The Heritage of AURA
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif leading-tight">
              Crafted with Uncompromising Intention.
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-lg">
              Born from a refusal to accept mass production and ephemeral trends, AURA bridges traditional manual guilds with modern transparent retail.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters of Craft */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl border border-stone-200 space-y-3">
            <span className="text-xs font-mono font-semibold text-stone-400">01. PHILOSOPHY</span>
            <h3 className="text-lg font-serif text-stone-900">Slow Retail & Permanence</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              We design objects destined to be inherited, not replaced. From horological movements to full-grain leather, every material is chosen for how gracefully it weathers across decades.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-stone-200 space-y-3">
            <span className="text-xs font-mono font-semibold text-stone-400">02. PROVENANCE</span>
            <h3 className="text-lg font-serif text-stone-900">Artisanal Guild Alliances</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              We eliminate intermediaries by dealing directly with family-owned tanneries in Tuscany, independent watchmakers in the Swiss Jura mountains, and master perfumers in Grasse.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-stone-200 space-y-3">
            <span className="text-xs font-mono font-semibold text-stone-400">03. INTEGRITY</span>
            <h3 className="text-lg font-serif text-stone-900">Transparent Commerce</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Real-time inventory accuracy, honest pricing without arbitrary luxury markups, and end-to-end encrypted multi-gateway payment channels.
            </p>
          </div>
        </div>
      </section>

      {/* Proof Metrics Strip */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-stone-100 rounded-2xl p-8 md:p-12 border border-stone-200">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500">Quantitative Benchmark</span>
            <h2 className="text-2xl font-serif text-stone-950 mt-1">Measured by Precision, Not Slogans</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="text-3xl font-serif text-stone-950 font-bold tabular-nums">100%</span>
              <span className="text-xs text-stone-600 mt-1 block">Full-Grain Italian Cowhide</span>
            </div>
            <div>
              <span className="text-3xl font-serif text-stone-950 font-bold tabular-nums">28,800</span>
              <span className="text-xs text-stone-600 mt-1 block">Vibrations/Hour Mechanical Caliber</span>
            </div>
            <div>
              <span className="text-3xl font-serif text-stone-950 font-bold tabular-nums">24%</span>
              <span className="text-xs text-stone-600 mt-1 block">Pure Extrait Perfume Concentration</span>
            </div>
            <div>
              <span className="text-3xl font-serif text-stone-950 font-bold tabular-nums">30-Day</span>
              <span className="text-xs text-stone-600 mt-1 block">Complimentary Global Returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Curator */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
              Founder & Master Curator
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-stone-950">
              "We measure quality by what remains after everything unnecessary is stripped away."
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              Founded in 2022 by horologist and industrial designer Tariq Vance, AURA began as an intimate private salon catering to collectors seeking heirloom watches and bench-made leather travel accoutrements. Today, our international ateliers serve over forty countries while upholding the intimacy of a local craftsman's workshop.
            </p>
            <div className="pt-2">
              <span className="font-serif italic text-sm text-stone-900 block">Tariq Vance</span>
              <span className="text-[11px] font-mono text-stone-400">Creative Director & Founder, AURA Atelier</span>
            </div>
          </div>

          <div className="aspect-4/3 rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
            <img
              src="/src/assets/images/product_luxury_watch_1795757381906.jpg"
              alt="Horology Benchmark"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-4">
        <h2 className="text-2xl font-serif text-stone-950">Experience the Collection Firsthand</h2>
        <p className="text-xs text-stone-500 max-w-md mx-auto">
          Every piece is accompanied by a serialized atelier certificate and complimentary insured courier dispatch.
        </p>
        <div className="pt-2">
          <button
            onClick={() => {
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-3 bg-stone-950 text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-stone-800 transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Explore the Shop</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
