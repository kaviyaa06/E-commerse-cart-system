import { create } from "zustand";

export const useCartStore = create((set) => ({
  cart: [],
  total: 0,
  
  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((i) => i.id === item.id);
      const updatedCart = existing
        ? state.cart.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          )
        : [...state.cart, { ...item, qty: 1 }];

      const newTotal = updatedCart.reduce(
        (sum, i) => sum + i.price * i.qty,
        0
      );

      return { cart: updatedCart, total: newTotal };
    }),

  removeFromCart: (id) =>
    set((state) => {
      const updatedCart = state.cart.filter((i) => i.id !== id);
      const newTotal = updatedCart.reduce(
        (sum, i) => sum + i.price * i.qty,
        0
      );
      return { cart: updatedCart, total: newTotal };
    }),

  updateQty: (id, qty) =>
    set((state) => {
      const updatedCart = state.cart.map((i) =>
        i.id === id ? { ...i, qty } : i
      );
      const newTotal = updatedCart.reduce(
        (sum, i) => sum + i.price * i.qty,
        0
      );
      return { cart: updatedCart, total: newTotal };
    }),

  clearCart: () => set({ cart: [], total: 0 }),
}));
