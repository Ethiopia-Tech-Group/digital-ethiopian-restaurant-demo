import { create } from "zustand"
import { persist } from "zustand/middleware"

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image?: string
  description?: string
}

interface OrderStore {
  items: OrderItem[]
  addItem: (item: OrderItem) => void
  removeItem: (id: number) => void
  clearCart: () => void
  getItemQuantity: (id: number) => number
  getTotalPrice: () => number
  getTotalItems: () => number
  updateQuantity: (id: number, quantity: number) => void
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id)
          if (existingItem) {
            return {
              items: state.items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)),
            }
          }
          return { items: [...state.items, { ...item, quantity: 1 }] }
        }),
      removeItem: (id) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === id)
          if (existingItem && existingItem.quantity > 1) {
            return {
              items: state.items.map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i)),
            }
          }
          return { items: state.items.filter((i) => i.id !== id) }
        }),
      clearCart: () => set({ items: [] }),
      getItemQuantity: (id) => {
        const item = get().items.find((i) => i.id === id)
        return item ? item.quantity : 0
      },
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.id !== id) }
          }
          return {
            items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
          }
        }),
    }),
    {
      name: "order-storage",
    },
  ),
)
