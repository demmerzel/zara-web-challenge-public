//----------------------------------------------------
import {CartItem} from "@/types/product"
//----------------------------------------------------
const CART_KEY = "cart";
const CART_UPDATED_EVENT = "cart-updated";
//----------------------------------------------------
function notifyCartUpdated() {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
}
//----------------------------------------------------
export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  const raw = localStorage.getItem(CART_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  notifyCartUpdated();
}

export function getCartItemCount(): number {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function getCartUpdatedEventName() {
  return CART_UPDATED_EVENT;
}

export function addToCart(item: CartItem) {
  const cart = getCart();

  const existingIndex = cart.findIndex(
    (cartItem) =>
      cartItem.productId === item.productId &&
      cartItem.storage === item.storage &&
      cartItem.color === item.color
  );

  if (existingIndex >= 0) {
    cart[existingIndex].quantity += item.quantity;
  } else {
    cart.push(item);
  }

  saveCart(cart);
}

export function removeFromCart(
  productId: string,
  storage: string,
  color: string
) {
  const cart = getCart().filter(
    (item) =>
      !(
        item.productId === productId &&
        item.storage === storage &&
        item.color === color
      )
  );

  saveCart(cart);
}
