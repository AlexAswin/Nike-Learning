import { createContext, useState, useEffect } from 'react';

type CartItem = {
    cartId: string;
    name: string;
    category: string;
    price: number;
    imgUrl: string;
    selectedSize: string;
    quantity: number;
  };
  
  type CartContextType = {
    cartItems: CartItem[];
    addToCart: (product: any, size: string) => void;
  };

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem('cartItems');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product, size) {
    const { name, category, price, imgUrl } = product;
    const cartId = `${name}-${size}`;

    setCartItems(prev => {
      const existing = prev.find(item => item.cartId === cartId);

      if (existing) {
        return prev.map(item =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        { cartId, name, category, price, imgUrl, selectedSize: size, quantity: 1 }
      ];
    });
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}