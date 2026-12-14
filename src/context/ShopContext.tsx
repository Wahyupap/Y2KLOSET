import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Product, products } from '../data';

export type CurrencyCode = 'USD' | 'IDR';
export type NavTab = 'home' | 'explore' | 'mix-match' | 'cart' | 'profile';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface SavedOutfit {
  id: string;
  top: Product;
  bottom: Product;
  accessory: Product;
  shoes?: Product;
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: CartItem[];
  totalUsd: number;
  status: 'Confirmed' | 'Shipped';
}

interface ShopContextValue {
  cart: CartItem[];
  wishlist: Product[];
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  currency: CurrencyCode;
  toggleCurrency: () => void;
  formatPrice: (usdAmount: number) => string;
  addToCart: (product: Product, size?: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  followedCreators: string[];
  toggleFollowCreator: (creatorId: string, creatorName: string) => void;
  registeredEvents: string[];
  registerEvent: (eventId: string, eventTitle: string) => void;
  savedOutfits: SavedOutfit[];
  saveOutfit: (outfit: Omit<SavedOutfit, 'id' | 'createdAt'>) => void;
  orders: OrderRecord[];
  placeOrder: () => OrderRecord;
  userProfile: {
    name: string;
    handle: string;
    followers: string;
  };
  setUserName: (name: string) => void;
  toast: string | null;
  showToast: (message: string) => void;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [cart, setCart] = useState<CartItem[]>([
    { product: products[0], size: 'S', quantity: 1 },
  ]);
  const [wishlist, setWishlist] = useState<Product[]>([products[1], products[3]]);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [followedCreators, setFollowedCreators] = useState<string[]>(['cr-1']);
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  const [savedOutfits, setSavedOutfits] = useState<SavedOutfit[]>([
    {
      id: 'outfit-initial',
      top: products[0],
      bottom: products[1],
      accessory: products[3],
      shoes: products[4],
      createdAt: 'Today',
    },
  ]);
  const [orders, setOrders] = useState<OrderRecord[]>([
    {
      id: 'Y2K-1042',
      date: 'Dec 10, 2026',
      items: [{ product: products[2], size: 'M', quantity: 1 }],
      totalUsd: 68,
      status: 'Shipped',
    },
  ]);
  const [userName, setUserNameState] = useState('dinny');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const path = location.pathname;
    if (path.startsWith('/home')) setActiveTab('home');
    else if (path.startsWith('/explore')) setActiveTab('explore');
    else if (path.startsWith('/mix-match')) setActiveTab('mix-match');
    else if (path.startsWith('/cart')) setActiveTab('cart');
    else if (path.startsWith('/profile')) setActiveTab('profile');
  }, [location.pathname]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) => {
      const next = prev === 'USD' ? 'IDR' : 'USD';
      showToast(`Currency switched to ${next}`);
      return next;
    });
  }, [showToast]);

  const formatPrice = useCallback(
    (usdAmount: number) => {
      if (currency === 'USD') {
        return `$${usdAmount.toFixed(0)}`;
      }
      const idr = Math.round(usdAmount * 2350 / 1000) * 1000;
      return `Rp ${idr.toLocaleString('id-ID')}`;
    },
    [currency]
  );

  const addToCart = useCallback(
    (product: Product, size?: string, quantity = 1) => {
      const chosenSize = size || product.sizes[0] || 'M';
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.id === product.id && item.size === chosenSize
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { product, size: chosenSize, quantity }];
      });
      showToast(`Added ${product.name} (${chosenSize}) to bag`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((p) => p.id !== product.id);
        }
        showToast(`Saved ${product.name} to wishlist`);
        return [product, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.some((p) => p.id === productId),
    [wishlist]
  );

  const toggleFollowCreator = useCallback(
    (creatorId: string, creatorName: string) => {
      setFollowedCreators((prev) => {
        if (prev.includes(creatorId)) {
          showToast(`Unfollowed ${creatorName}`);
          return prev.filter((id) => id !== creatorId);
        }
        showToast(`Following ${creatorName}`);
        return [...prev, creatorId];
      });
    },
    [showToast]
  );

  const registerEvent = useCallback(
    (eventId: string, eventTitle: string) => {
      setRegisteredEvents((prev) => {
        if (prev.includes(eventId)) return prev;
        showToast(`Spot reserved for ${eventTitle}`);
        return [...prev, eventId];
      });
    },
    [showToast]
  );

  const saveOutfit = useCallback(
    (outfit: Omit<SavedOutfit, 'id' | 'createdAt'>) => {
      const entry: SavedOutfit = {
        ...outfit,
        id: `outfit-${Date.now()}`,
        createdAt: 'Just now',
      };
      setSavedOutfits((prev) => [entry, ...prev]);
      showToast('Look saved to your profile');
    },
    [showToast]
  );

  const placeOrder = useCallback(() => {
    const newOrder: OrderRecord = {
      id: `Y2K-${Math.floor(1100 + Math.random() * 8800)}`,
      date: 'Dec 14, 2026',
      items: [...cart],
      totalUsd: cartSubtotal,
      status: 'Confirmed',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  }, [cart, cartSubtotal]);

  const setUserName = useCallback((name: string) => {
    const clean = name.trim();
    if (clean) setUserNameState(clean);
  }, []);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        activeTab,
        setActiveTab,
        currency,
        toggleCurrency,
        formatPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        toggleWishlist,
        isWishlisted,
        followedCreators,
        toggleFollowCreator,
        registeredEvents,
        registerEvent,
        savedOutfits,
        saveOutfit,
        orders,
        placeOrder,
        userProfile: {
          name: userName,
          handle: `@${userName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'dinny'}y2k`,
          followers: '8.5k',
        },
        setUserName,
        toast,
        showToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = (): ShopContextValue => {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return ctx;
};
