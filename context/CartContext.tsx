import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, Coffee } from '../constants/types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (coffee: Coffee, size: string, price: number) => void;
  removeFromCart: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, delta: number) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (coffee: Coffee, size: string, price: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === coffee.id && i.selectedSize === size);
      if (existing) {
        return prev.map((i) =>
          i.id === coffee.id && i.selectedSize === size
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [...prev, { ...coffee, selectedSize: size, selectedPrice: price, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.selectedSize === size)));
  };

  const updateQuantity = (id: string, size: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((i) =>
          i.id === id && i.selectedSize === size
            ? { ...i, quantity: i.quantity + delta }
            : i,
        )
        .filter((i) => i.quantity > 0);
    });
  };

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce((sum, i) => sum + i.selectedPrice * i.quantity, 0);
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
};



export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};