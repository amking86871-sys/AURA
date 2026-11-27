import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Product,
  CartItem,
  Order,
  UserProfile,
  InventoryLogEntry,
  PageView,
  CategoryType,
  OrderStatus,
  ShippingAddress
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_USER,
  INITIAL_ORDERS,
  INITIAL_INVENTORY_LOGS
} from '../data/mockData';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface StoreContextType {
  // Navigation & View
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  categoryFilter: CategoryType;
  setCategoryFilter: (category: CategoryType) => void;
  subcategoryFilter: string;
  setSubcategoryFilter: (sub: string) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  
  // Products & Inventory
  products: Product[];
  inventoryLogs: InventoryLogEntry[];
  updateProductStock: (productId: string, delta: number, reason: string) => boolean;
  setProductStockDirect: (productId: string, newStock: number, reason: string) => void;
  addNewProduct: (product: Omit<Product, 'id'>) => void;
  updateProductPrice: (productId: string, newPrice: number) => void;
  restockAllLowProducts: (quantityToAdd?: number) => void;
  resetToDefaults: () => void;

  // Cart
  cart: CartItem[];
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => boolean;
  removeFromCart: (productId: string, color?: string, size?: string) => void;
  updateCartItemQuantity: (productId: string, quantity: number, color?: string, size?: string) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotal: number;
  
  // Promo / Coupon
  activeCoupon: string | null;
  couponDiscountAmount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders
  orders: Order[];
  placeOrder: (orderData: Omit<Order, 'id' | 'date' | 'trackingNumber'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  cancelOrder: (orderId: string) => void;

  // User Profile
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  addAddress: (address: Omit<ShippingAddress, 'isDefault'>) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;

  // Currency
  currency: 'USD' | 'PKR';
  setCurrency: (c: 'USD' | 'PKR') => void;
  formatPrice: (amountInUSD: number) => string;

  // Toast
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  dismissToast: (id: string) => void;

  // Owner PC Authorization (Only visible on authorized owner device)
  isOwnerMode: boolean;
  isOwnerAuthModalOpen: boolean;
  setIsOwnerAuthModalOpen: (open: boolean) => void;
  isAddProductModalOpen: boolean;
  setIsAddProductModalOpen: (open: boolean) => void;
  unlockOwnerMode: (pin: string) => boolean;
  lockOwnerMode: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  PRODUCTS: 'aura_store_products_v7',
  CART: 'aura_store_cart_v1',
  ORDERS: 'aura_store_orders_v1',
  WISHLIST: 'aura_store_wishlist_v1',
  USER: 'aura_store_user_v1',
  INVENTORY_LOGS: 'aura_store_logs_v1',
  CURRENCY: 'aura_store_currency_v1',
  OWNER_MODE: 'aura_owner_pc_authorized_v1',
};

const OWNER_PIN = '8687';

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryType>('All');
  const [subcategoryFilter, setSubcategoryFilter] = useState<string>('All');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Owner Mode (Device-specific: only shows Add Product & Owner controls on authorized PC)
  const [isOwnerMode, setIsOwnerMode] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const ownerParam = params.get('owner');
        if (ownerParam === OWNER_PIN) {
          localStorage.setItem(LOCAL_STORAGE_KEYS.OWNER_MODE, 'true');
          params.delete('owner');
          const newUrl =
            window.location.pathname +
            (params.toString() ? `?${params.toString()}` : '') +
            window.location.hash;
          window.history.replaceState({}, '', newUrl);
          return true;
        }
        return localStorage.getItem(LOCAL_STORAGE_KEYS.OWNER_MODE) === 'true';
      }
      return false;
    } catch {
      return false;
    }
  });
  const [isOwnerAuthModalOpen, setIsOwnerAuthModalOpen] = useState(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);

  // Products
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.PRODUCTS);
      if (saved) {
        const parsed: Product[] = JSON.parse(saved);
        if (parsed.length >= INITIAL_PRODUCTS.length) {
          return parsed;
        }
      }
      return INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : ['prod-1', 'prod-4'];
    } catch {
      return ['prod-1', 'prod-4'];
    }
  });

  // User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  });

  // Inventory Logs
  const [inventoryLogs, setInventoryLogs] = useState<InventoryLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.INVENTORY_LOGS);
      return saved ? JSON.parse(saved) : INITIAL_INVENTORY_LOGS;
    } catch {
      return INITIAL_INVENTORY_LOGS;
    }
  });

  // Currency
  const [currency, setCurrency] = useState<'USD' | 'PKR'>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CURRENCY);
      return saved === 'PKR' ? 'PKR' : 'USD';
    } catch {
      return 'USD';
    }
  });

  // Coupons
  const [activeCoupon, setActiveCoupon] = useState<string | null>(null);

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.INVENTORY_LOGS, JSON.stringify(inventoryLogs));
  }, [inventoryLogs]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENCY, currency);
  }, [currency]);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Currency Formatter
  const formatPrice = (amountInUSD: number): string => {
    if (currency === 'PKR') {
      const pkrRate = 280;
      const pkrAmount = Math.round(amountInUSD * pkrRate);
      return `Rs ${pkrAmount.toLocaleString()}`;
    }
    return `$${amountInUSD.toLocaleString(undefined, { minimumFractionDigits: amountInUSD % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
  };

  // Inventory Management Methods
  const updateProductStock = (productId: string, delta: number, reason: string): boolean => {
    let success = false;
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newStock = Math.max(0, p.stock + delta);
          success = true;

          // log inventory movement
          const newLog: InventoryLogEntry = {
            id: 'log-' + Date.now(),
            productId: p.id,
            productName: p.name,
            sku: p.sku,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
            change: delta,
            resultingStock: newStock,
            type: delta > 0 ? 'restock' : 'sale',
            notes: reason,
          };
          setInventoryLogs((logs) => [newLog, ...logs]);

          return { ...p, stock: newStock };
        }
        return p;
      })
    );
    return success;
  };

  const setProductStockDirect = (productId: string, newStock: number, reason: string) => {
    const cleanStock = Math.max(0, Math.floor(newStock));
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const delta = cleanStock - p.stock;
          const newLog: InventoryLogEntry = {
            id: 'log-' + Date.now(),
            productId: p.id,
            productName: p.name,
            sku: p.sku,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
            change: delta,
            resultingStock: cleanStock,
            type: 'adjustment',
            notes: reason || 'Manual stock adjustment in inventory portal',
          };
          setInventoryLogs((logs) => [newLog, ...logs]);
          return { ...p, stock: cleanStock };
        }
        return p;
      })
    );
    showToast(`Inventory updated for SKU`, 'info');
  };

  const addNewProduct = (productData: Omit<Product, 'id'>) => {
    const newId = 'prod-' + Date.now();
    const newProduct: Product = {
      ...productData,
      id: newId,
    };
    setProducts((prev) => [newProduct, ...prev]);

    // Log addition
    const newLog: InventoryLogEntry = {
      id: 'log-' + Date.now(),
      productId: newId,
      productName: newProduct.name,
      sku: newProduct.sku,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      change: newProduct.stock,
      resultingStock: newProduct.stock,
      type: 'restock',
      notes: 'Initial catalogue entry registered',
    };
    setInventoryLogs((logs) => [newLog, ...logs]);
    showToast(`Product "${newProduct.name}" added to catalog`, 'success');
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: Math.max(1, newPrice) } : p))
    );
    showToast('Product price adjusted', 'info');
  };

  const restockAllLowProducts = (quantityToAdd = 20) => {
    let restockedCount = 0;
    setProducts((prev) =>
      prev.map((p) => {
        if (p.stock <= p.lowStockThreshold) {
          restockedCount++;
          const newStock = p.stock + quantityToAdd;
          const newLog: InventoryLogEntry = {
            id: 'log-' + Date.now() + '-' + p.id,
            productId: p.id,
            productName: p.name,
            sku: p.sku,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
            change: quantityToAdd,
            resultingStock: newStock,
            type: 'restock',
            notes: `Batch restock action (+${quantityToAdd} units)`,
          };
          setInventoryLogs((logs) => [newLog, ...logs]);
          return { ...p, stock: newStock };
        }
        return p;
      })
    );
    showToast(`Restocked ${restockedCount} low-inventory items (+${quantityToAdd} units each)`, 'success');
  };

  const resetToDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setInventoryLogs(INITIAL_INVENTORY_LOGS);
    setUserProfile(INITIAL_USER);
    setCart([]);
    showToast('Store & inventory demo data restored to original state', 'info');
  };

  // Cart Operations
  const addToCart = (product: Product, quantity = 1, color?: string, size?: string): boolean => {
    // Current stock check
    const currentStock = products.find((p) => p.id === product.id)?.stock ?? product.stock;
    if (currentStock <= 0) {
      showToast(`"${product.name}" is currently out of stock.`, 'warning');
      return false;
    }

    let addedSuccessfully = true;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );

      if (existingIndex > -1) {
        const currentQty = prev[existingIndex].quantity;
        if (currentQty + quantity > currentStock) {
          showToast(`Maximum available stock reached (${currentStock} units).`, 'warning');
          addedSuccessfully = false;
          return prev;
        }
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: currentQty + quantity,
        };
        return updated;
      } else {
        if (quantity > currentStock) {
          showToast(`Only ${currentStock} units available. Added maximum to bag.`, 'warning');
          return [...prev, { product, quantity: currentStock, selectedColor: color, selectedSize: size }];
        }
        return [...prev, { product, quantity, selectedColor: color, selectedSize: size }];
      }
    });

    if (addedSuccessfully) {
      showToast(`Added ${quantity > 1 ? `${quantity}x ` : ''}"${product.name}" to bag`, 'success');
    }
    return addedSuccessfully;
  };

  const removeFromCart = (productId: string, color?: string, size?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
      )
    );
    showToast('Item removed from shopping bag', 'info');
  };

  const updateCartItemQuantity = (productId: string, quantity: number, color?: string, size?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }

    const currentStock = products.find((p) => p.id === productId)?.stock ?? 99;
    if (quantity > currentStock) {
      showToast(`Cannot exceed current stock level of ${currentStock} units.`, 'warning');
      quantity = currentStock;
    }

    setCart((prev) =>
      prev.map((item) => {
        if (
          item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
        ) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Coupon Logic
  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'WELCOME10') {
      setActiveCoupon('WELCOME10');
      showToast('10% Welcome discount applied!', 'success');
      return { success: true, message: '10% discount applied!' };
    }
    if (clean === 'AURA20') {
      setActiveCoupon('AURA20');
      showToast('20% Connoisseur discount applied!', 'success');
      return { success: true, message: '20% VIP discount applied!' };
    }
    if (clean === 'FREESHIP') {
      setActiveCoupon('FREESHIP');
      showToast('Complimentary shipping voucher applied!', 'success');
      return { success: true, message: 'Complimentary shipping applied!' };
    }
    showToast('Invalid or expired promotional code', 'error');
    return { success: false, message: 'Invalid or expired code. Try WELCOME10 or AURA20.' };
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    showToast('Promotional voucher removed', 'info');
  };

  let couponDiscountAmount = 0;
  if (activeCoupon === 'WELCOME10') {
    couponDiscountAmount = Number((cartSubtotal * 0.1).toFixed(2));
  } else if (activeCoupon === 'AURA20') {
    couponDiscountAmount = Number((cartSubtotal * 0.2).toFixed(2));
  }

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from saved wishlist', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to your private wishlist', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Orders & Inventory deduction
  const placeOrder = (orderData: Omit<Order, 'id' | 'date' | 'trackingNumber'>): Order => {
    const orderId = `AUR-${Math.floor(10000 + Math.random() * 90000)}`;
    const trackingPrefixes = ['TCS', 'DHL', 'FDX', 'LEO'];
    const randomPrefix = trackingPrefixes[Math.floor(Math.random() * trackingPrefixes.length)];
    const trackingNumber = `${randomPrefix}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      trackingNumber,
    };

    // 1. Decrement inventory for each item purchased and log inventory movement
    orderData.items.forEach((item) => {
      updateProductStock(
        item.product.id,
        -item.quantity,
        `Purchased in Order #${orderId} (${item.quantity} units)`
      );
    });

    // 2. Add to orders list
    setOrders((prev) => [newOrder, ...prev]);

    // 3. Clear shopping bag & coupon
    clearCart();
    setActiveCoupon(null);

    showToast(`Order #${orderId} confirmed! Inventory updated.`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: status } : o))
    );
    showToast(`Order #${orderId} status set to "${status}"`, 'info');
  };

  const cancelOrder = (orderId: string) => {
    const orderToCancel = orders.find((o) => o.id === orderId);
    if (!orderToCancel || orderToCancel.orderStatus === 'Cancelled') return;

    // Restock items
    orderToCancel.items.forEach((item) => {
      updateProductStock(
        item.product.id,
        item.quantity,
        `Restocked from Cancelled Order #${orderId}`
      );
    });

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: 'Cancelled' } : o))
    );
    showToast(`Order #${orderId} cancelled & items restored to inventory`, 'warning');
  };

  // User Profile
  const updateUserProfile = (profileUpdate: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...profileUpdate }));
    showToast('Profile information saved', 'success');
  };

  const addAddress = (address: Omit<ShippingAddress, 'isDefault'>) => {
    const newAddr = {
      ...address,
      id: 'addr-' + Date.now(),
      isDefault: userProfile.addresses.length === 0,
    };
    setUserProfile((prev) => ({
      ...prev,
      addresses: [...prev.addresses, newAddr],
    }));
    showToast('New shipping address saved', 'success');
  };

  const removeAddress = (addressId: string) => {
    setUserProfile((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.id !== addressId),
    }));
    showToast('Address removed', 'info');
  };

  const setDefaultAddress = (addressId: string) => {
    setUserProfile((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({
        ...a,
        isDefault: a.id === addressId,
      })),
    }));
    showToast('Default delivery destination updated', 'info');
  };

  const unlockOwnerMode = (pin: string): boolean => {
    if (pin.trim() === OWNER_PIN) {
      setIsOwnerMode(true);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEYS.OWNER_MODE, 'true');
      } catch {
        // ignore storage errors
      }
      setIsOwnerAuthModalOpen(false);
      showToast('Owner PC unlocked — Add Product & Store Controls enabled', 'success');
      return true;
    }
    showToast('Incorrect Owner PIN', 'error');
    return false;
  };

  const lockOwnerMode = () => {
    setIsOwnerMode(false);
    setIsAddProductModalOpen(false);
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.OWNER_MODE);
    } catch {
      // ignore storage errors
    }
    if (currentPage === 'inventory') {
      setCurrentPage('home');
    }
    showToast('Owner Mode locked — Storefront switched to customer view', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedProductId,
        setSelectedProductId,
        categoryFilter,
        setCategoryFilter,
        subcategoryFilter,
        setSubcategoryFilter,
        globalSearchQuery,
        setGlobalSearchQuery,
        products,
        inventoryLogs,
        updateProductStock,
        setProductStockDirect,
        addNewProduct,
        updateProductPrice,
        restockAllLowProducts,
        resetToDefaults,
        cart,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        clearCart,
        cartTotalCount,
        cartSubtotal,
        activeCoupon,
        couponDiscountAmount,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        placeOrder,
        updateOrderStatus,
        cancelOrder,
        userProfile,
        updateUserProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
        currency,
        setCurrency,
        formatPrice,
        toasts,
        showToast,
        dismissToast,
        isOwnerMode,
        isOwnerAuthModalOpen,
        setIsOwnerAuthModalOpen,
        isAddProductModalOpen,
        setIsAddProductModalOpen,
        unlockOwnerMode,
        lockOwnerMode,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
