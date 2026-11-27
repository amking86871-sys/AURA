/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { CartView } from './components/CartView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { InventoryView } from './components/InventoryView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { ProfileView } from './components/ProfileView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OwnerAuthModal, AddProductModal } from './components/OwnerModals';
import { ToastContainer } from './components/Toast';
import { Product } from './types';

const StoreAppContent: React.FC = () => {
  const { currentPage, selectedProductId, setSelectedProductId, products, isOwnerMode } = useStore();
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [modalColor, setModalColor] = useState<string | undefined>(undefined);

  // If a selectedProductId is active in store, find the corresponding product
  const activeProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) || null
    : modalProduct;

  const handleOpenQuickView = (product: Product, selectedColor?: string) => {
    setModalProduct(product);
    setModalColor(selectedColor);
  };

  const handleCloseModal = () => {
    setModalProduct(null);
    setModalColor(undefined);
    setSelectedProductId(null);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-stone-50 text-stone-900 selection:bg-stone-900 selection:text-white">
      {/* Top Header Navigation */}
      <Header />

      {/* Main View Router */}
      <main className="flex-1">
        {currentPage === 'home' && <HomeView onQuickView={handleOpenQuickView} />}
        {currentPage === 'shop' && <ShopView onQuickView={handleOpenQuickView} />}
        {currentPage === 'cart' && <CartView />}
        {currentPage === 'checkout' && <CheckoutView />}
        {currentPage === 'inventory' &&
          (isOwnerMode ? <InventoryView /> : <HomeView onQuickView={handleOpenQuickView} />)}
        {currentPage === 'about' && <AboutView />}
        {currentPage === 'contact' && <ContactView />}
        {currentPage === 'profile' && <ProfileView />}
      </main>

      {/* Cart Slide-Over Drawer */}
      <CartDrawer />

      {/* Product Detail Modal */}
      {activeProduct && (
        <ProductDetailModal
          product={activeProduct}
          initialColor={modalColor}
          onClose={handleCloseModal}
        />
      )}

      {/* Owner-Only Modals */}
      <OwnerAuthModal />
      <AddProductModal />

      {/* Floating Notifications */}
      <ToastContainer />

      {/* Site Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StoreAppContent />
    </StoreProvider>
  );
}
