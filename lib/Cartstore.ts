// store/cart-store.ts
import { Product } from "@/components/Products";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  product: Product;
  amount: number;
}

interface CartState {
  cartItems: CartItem[];
}

interface CartStore extends CartState {
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  updateAmount: (id: number, amount: number) => void;

  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cartItems: [],

      addToCart: (item) => {
        const index = get().cartItems.findIndex(
          (i) => i.product.id === item.product.id
        );

        if (index !== -1) {
          return set((state) => ({
            cartItems: state.cartItems.map((i, idx) =>
              idx === index ? { ...i, amount: i.amount + item.amount } : i
            ),
          }));
        }

        set((state) => ({
          cartItems: [...state.cartItems, item],
        }));
      },

      removeFromCart: (id) =>
        set((state) => ({
          cartItems: state.cartItems.filter((i) => i.product.id !== id),
        })),

      clearCart: () =>
        set(() => ({
          cartItems: [],
        })),

      updateAmount: (id, amount) =>
        set((state) => ({
          cartItems: state.cartItems.map((i) =>
            i.product.id === id ? { ...i, amount } : i
          ),
        })),

      // SELECTORS
      totalItems: () =>
        get().cartItems.reduce((sum, item) => sum + item.amount, 0),

      totalPrice: () =>
        get().cartItems.reduce(
          (sum, item) =>
            sum +
            item.amount *
              item.product.price *
              (1 - item.product.discountPercentage / 100),
          0
        ),
    }),
    {
      name: "cart-storage",
    }
  )
);
