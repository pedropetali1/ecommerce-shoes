import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@prisma/client';

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, action: 'increase' | 'decrease') => void;
  clearCart: () => void;
  
  // Computados (Getters)
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const items = get().items;
        const existingItem = items.find((item) => item.id === product.id);

        if (existingItem) {
          // Se já existe, apenas aumenta a quantidade
          set({
            items: items.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          // Se não existe, adiciona com quantidade 1
          // Convertemos o Decimal do Prisma para number/string para evitar erro de serialização
          set({ items: [...items, { ...product, quantity: 1 }] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.id !== productId) });
      },

      updateQuantity: (productId, action) => {
        const items = get().items;
        set({
          items: items.map((item) => {
            if (item.id === productId) {
              const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
              // Não permite quantidade menor que 1 (use removeItem para isso)
              return { ...item, quantity: Math.max(1, newQuantity) };
            }
            return item;
          }),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          return total + (Number(item.price) * item.quantity);
        }, 0);
      },
    }),
    {
      name: 'cart-storage', // Nome da chave no localStorage
    }
  )
);