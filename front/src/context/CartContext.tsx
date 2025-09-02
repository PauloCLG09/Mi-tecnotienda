"use client";

import { createContext, useContext, useEffect, useState, ReactNode, Key } from "react";
import { IProduct } from "@/app/types";

type CartItem = {
  id: Key | null | undefined;
  image: any;
  name: string | undefined;
  description: ReactNode;
  price: any;
  product: IProduct;
  quantity: number;
};

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: IProduct) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cartItems");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

const addToCart = (product: IProduct) => {
  setCartItems((prev) => {
    const existingItem = prev.find(item => item.product.id === product.id);

    if (existingItem) {
      return prev.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      const newItem: CartItem = {
        id: product.id,
        image: product.image,
        name: product.name,
        description: product.description,
        price: product.price,
        product,
        quantity: 1,
      };
      return [...prev, newItem];
    }
  });
};


  const removeFromCart = (productId: number) => {
    setCartItems((prev) =>
      prev
        .map(item =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro del CartProvider");
  }
  return context;
}
