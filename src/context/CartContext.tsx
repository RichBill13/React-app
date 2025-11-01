// src/context/CartContext.tsx

import React, { createContext, useState, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
// Import types from App.tsx since that's where they are defined
import type { Product, CartItem } from '../App'; 

// --- 1. Define the Context's Shape (The Contract) ---

interface CartContextType {
  cartItems: CartItem[];
  cartTotal: number;
  handleAddToCart: (productToAdd: Product) => void;
  handleDecreaseQuantity: (productId: string) => void;
  handleRemoveFromCart: (productId: string) => void;
}

// Create the Context with a default (null) value
const CartContext = createContext<CartContextType | null>(null);

// --- 2. Custom Hook for Easy Access ---

// This hook simplifies accessing the context in any component
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// --- 3. The Context Provider Component (The State Holder) ---

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Cart Functions (Copied directly from App.tsx)

  const handleAddToCart = (productToAdd: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === productToAdd.id);

      if (existingItem) {
        return prevItems.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        const newCartItem: CartItem = { 
            ...productToAdd, 
            quantity: 1 
        };
        return [...prevItems, newCartItem];
      }
    });
  };

  const handleDecreaseQuantity = (productId: string) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === productId);

      if (existingItem && existingItem.quantity > 1) {
        return prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else if (existingItem && existingItem.quantity === 1) {
        return prevItems.filter(item => item.id !== productId);
      }
      return prevItems;
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };
  
  // Calculate total every time cartItems changes (memoized)
  const cartTotal = useMemo(() => 
    cartItems.reduce((total, item) => total + (item.price * item.quantity), 0),
    [cartItems]
  );

  // The context value provides the data and functions
  const contextValue: CartContextType = {
    cartItems,
    cartTotal,
    handleAddToCart,
    handleDecreaseQuantity,
    handleRemoveFromCart,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

// Export the context for direct access if needed
export { CartContext };