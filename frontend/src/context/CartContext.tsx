import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, Product } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedVariants?: { [key: string]: string }) => void;
  removeFromCart: (productId: string, selectedVariants?: { [key: string]: string }) => void;
  updateQuantity: (productId: string, quantity: number, selectedVariants?: { [key: string]: string }) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  promoCode: string;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickOrderProduct: { product: Product; quantity: number; selectedVariants: { [key: string]: string } } | null;
  setQuickOrderProduct: (data: { product: Product; quantity: number; selectedVariants: { [key: string]: string } } | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('rj_cart');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quickOrderProduct, setQuickOrderProduct] = useState<{
    product: Product;
    quantity: number;
    selectedVariants: { [key: string]: string };
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('rj_cart', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const areVariantsEqual = (
    v1: { [key: string]: string } = {},
    v2: { [key: string]: string } = {}
  ) => {
    const keys1 = Object.keys(v1);
    const keys2 = Object.keys(v2);
    if (keys1.length !== keys2.length) return false;
    return keys1.every((key) => v1[key] === v2[key]);
  };

  const addToCart = (
    product: Product,
    quantity: number = 1,
    selectedVariants: { [key: string]: string } = {}
  ) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && areVariantsEqual(item.selectedVariants, selectedVariants)
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }

      return [...prev, { product, quantity, selectedVariants }];
    });
  };

  const removeFromCart = (
    productId: string,
    selectedVariants: { [key: string]: string } = {}
  ) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && areVariantsEqual(item.selectedVariants, selectedVariants))
      )
    );
  };

  const updateQuantity = (
    productId: string,
    quantity: number,
    selectedVariants: { [key: string]: string } = {}
  ) => {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && areVariantsEqual(item.selectedVariants, selectedVariants)) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const applyPromoCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'LOVE10' || clean === 'ROMEO10' || clean === 'JULIET10') {
      setPromoCode(clean);
      setDiscountPercent(10);
      return { success: true, message: 'Romantic 10% discount applied!' };
    }
    if (clean === 'FOREVER20') {
      setPromoCode(clean);
      setDiscountPercent(20);
      return { success: true, message: 'VIP Lover 20% discount applied!' };
    }
    return { success: false, message: 'Invalid voucher code. Try LOVE10 or FOREVER20' };
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 15000 || subtotal === 0 ? 0 : 500; // Free delivery over LKR 15,000
  const discount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discount + deliveryFee);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        deliveryFee,
        discount,
        total,
        promoCode,
        applyPromoCode,
        isCartOpen,
        setIsCartOpen,
        quickOrderProduct,
        setQuickOrderProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
