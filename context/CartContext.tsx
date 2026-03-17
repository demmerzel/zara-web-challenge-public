"use client";
//----------------------------------------------------
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from "react";
import { CartItem } from "@/types/product";
//----------------------------------------------------
type CartContextType = {
  items: CartItem[];
  totalItems: number;
  totalValue: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, storage: string, color: string) => void;
  clearCart: () => void;
  increaseItemQuantity: (
    productId: string,
    storage: string,
    color: string
  ) => void;
  decreaseItemQuantity: (
    productId: string,
    storage: string,
    color: string
  ) => void;
};
//----------------------------------------------------
const CART_KEY = "cart";
const CartContext = createContext<CartContextType | undefined>(undefined);
//----------------------------------------------------
function readCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];

  const raw = localStorage.getItem(CART_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}
//----------------------------------------------------
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const hasHydratedRef = useRef(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      hasHydratedRef.current = true;
      setItems((currentItems) => {
        if (currentItems.length > 0) {
          return currentItems;
        }

        return readCartFromStorage();
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!hasHydratedRef.current) return;
    if (typeof window === "undefined") return;
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  function addItem(item: CartItem) {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (cartItem) =>
          cartItem.productId === item.productId &&
          cartItem.storage === item.storage &&
          cartItem.color === item.color
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + item.quantity,
        };
        return updated;
      }

      return [...prev, item];
    });
  }

  function removeItem(productId: string, storage: string, color: string) {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.storage === storage &&
            item.color === color
          )
      )
    );
  }

  function clearCart() {
    setItems([]);
  }

  function increaseItemQuantity(
    productId: string,
    storage: string,
    color: string
  ) {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.storage === storage &&
        item.color === color
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseItemQuantity(
    productId: string,
    storage: string,
    color: string
  ) {
    setItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId &&
          item.storage === storage &&
          item.color === color
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const totalValue = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [items]
  );

  const value: CartContextType = {
    items,
    totalItems,
    totalValue,
    addItem,
    removeItem,
    clearCart,
    increaseItemQuantity,
    decreaseItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
//----------------------------------------------------
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
