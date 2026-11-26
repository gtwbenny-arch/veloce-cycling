import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { isConvexConfigured } from '../lib/convex';
import { getSessionId } from '../lib/session';
import { CartItem } from '../types';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  couponCode: string;
  appliedDiscountPct: number;
  appliedDiscountFixed: number;
  couponError: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  subtotal: number;
  discountAmount: number;
  shippingAmount: number;
  total: number;
  totalQuantity: number;
  freeShippingThreshold: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'veloce_cart_items_v2';
const FREE_SHIPPING_THRESHOLD = 500;
const STANDARD_SHIPPING_FEE = 45;

interface RemoteCart {
  items: CartItem[];
  couponCode: string;
  appliedDiscountPct: number;
  appliedDiscountFixed: number;
}

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const sessionId = getSessionId();
  const remoteCart = useQuery(
    api.cart.get,
    isConvexConfigured ? { sessionId } : 'skip'
  ) as RemoteCart | null | undefined;
  const saveCart = useMutation(api.cart.save);
  const [hydrated, setHydrated] = useState(!isConvexConfigured);

  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);
  const [couponCode, setCouponCode] = useState<string>('');
  const [appliedDiscountPct, setAppliedDiscountPct] = useState<number>(0);
  const [appliedDiscountFixed, setAppliedDiscountFixed] = useState<number>(0);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Hydrate once from Convex. The localStorage copy covers the first render
  // and acts as an offline cache when no deployment is configured.
  useEffect(() => {
    if (!isConvexConfigured || hydrated || remoteCart === undefined) return;

    if (remoteCart && Array.isArray(remoteCart.items)) {
      setItems(remoteCart.items);
      setCouponCode(remoteCart.couponCode ?? '');
      setAppliedDiscountPct(remoteCart.appliedDiscountPct ?? 0);
      setAppliedDiscountFixed(remoteCart.appliedDiscountFixed ?? 0);
    }
    setHydrated(true);
  }, [remoteCart, hydrated]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to sync cart with localStorage', e);
    }

    if (!isConvexConfigured || !hydrated) return;
    const timeout = window.setTimeout(() => {
      saveCart({
        sessionId,
        items,
        couponCode,
        appliedDiscountPct,
        appliedDiscountFixed,
      }).catch((error) => console.error('Failed to sync cart with Convex', error));
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [items, couponCode, appliedDiscountPct, appliedDiscountFixed, hydrated, sessionId, saveCart]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = (newItem: Omit<CartItem, 'id'>) => {
    setItems((prevItems) => {
      // If it's a standard product with exact same variant, increment quantity
      const existingIndex = prevItems.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.variantDescription === newItem.variantDescription &&
          !item.isCustomBuild
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + newItem.quantity,
        };
        return updated;
      }

      // Otherwise generate unique entry id
      const uniqueId = `${newItem.productId}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
      return [...prevItems, { ...newItem, id: uniqueId }];
    });

    setIsOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setAppliedDiscountPct(0);
    setAppliedDiscountFixed(0);
    setCouponError(null);
  };

  const applyCoupon = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    setCouponError(null);

    if (clean === 'VELOCE10') {
      setCouponCode(clean);
      setAppliedDiscountPct(10);
      setAppliedDiscountFixed(0);
      return true;
    } else if (clean === 'AERO2026') {
      setCouponCode(clean);
      setAppliedDiscountFixed(150);
      setAppliedDiscountPct(0);
      return true;
    } else if (clean === 'FREESHIP') {
      setCouponCode(clean);
      setAppliedDiscountPct(0);
      setAppliedDiscountFixed(STANDARD_SHIPPING_FEE);
      return true;
    } else {
      setCouponError('Invalid promo code. Try "VELOCE10" for 10% off or "AERO2026".');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setAppliedDiscountPct(0);
    setAppliedDiscountFixed(0);
    setCouponError(null);
  };

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedDiscountPct > 0) {
    discountAmount = (subtotal * appliedDiscountPct) / 100;
  } else if (appliedDiscountFixed > 0) {
    discountAmount = Math.min(subtotal, appliedDiscountFixed);
  }

  const shippingAmount =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD || couponCode === 'FREESHIP'
      ? 0
      : STANDARD_SHIPPING_FEE;

  const total = Math.max(0, subtotal - discountAmount + shippingAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        couponCode,
        appliedDiscountPct,
        appliedDiscountFixed,
        couponError,
        applyCoupon,
        removeCoupon,
        subtotal,
        discountAmount,
        shippingAmount,
        total,
        totalQuantity,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
