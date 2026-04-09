"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { zones } from "../lib/mockData";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  vendorId: string;
};

type AppContextType = {
  selectedBeachId: string | null;
  setSelectedBeachId: (id: string | null) => void;
  selectedZoneId: string | null;
  setSelectedZoneId: (id: string | null) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  deliveryFee: number;
  userName: string;
  setUserName: (name: string) => void;
  userPhone: string;
  setUserPhone: (phone: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [selectedBeachId, setSelectedBeachId] = useState<string | null>(null);
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [userName, setUserName] = useState<string>("Guest");
  const [userPhone, setUserPhone] = useState<string>("+91 9876543210");

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === item.id);
      if (existing) {
        return prev.map((x) =>
          x.id === item.id ? { ...x, quantity: x.quantity + item.quantity } : x
        );
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((x) =>
        x.id === id ? { ...x, quantity: Math.max(1, x.quantity + delta) } : x
      )
    );
  };

  const deliveryFee =
    zones.find((z) => z.id === selectedZoneId)?.fee || 0;

  return (
    <AppContext.Provider
      value={{
        selectedBeachId,
        setSelectedBeachId,
        selectedZoneId,
        setSelectedZoneId,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        deliveryFee,
        userName,
        setUserName,
        userPhone,
        setUserPhone,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
