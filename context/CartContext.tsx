import React, { createContext, useState, useCallback, useMemo } from 'react';

export const CartContext = createContext<any>(null);

export function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = useCallback((product: any) => {
    setCart((prev) => [...prev, product]);
  }, []);

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.preco, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, total }}>
      {children}
    </CartContext.Provider>
  );
}
