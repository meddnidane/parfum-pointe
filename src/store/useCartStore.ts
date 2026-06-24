import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string | number;
  productId: string | number;
  name: string;
  brand: string;
  price: number;
  image: string;
  quantity: number;
  capacity?: string;
  stock: number;
}

interface CartState {
  items: CartItem[];
  coupon: { code: string; discount: number } | null;
  addItem: (item: Omit<CartItem, 'id' | 'quantity'>, quantity?: number) => void;
  removeItem: (id: string | number) => void;
  updateQuantity: (id: string | number, quantity: number) => void;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getShippingCost: () => number;
  getTotal: () => number;
  syncWithServer: () => Promise<void>;
}

const FREE_SHIPPING_THRESHOLD = 500;
const STANDARD_SHIPPING_COST = 40;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,

      addItem: (newItem, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(i => i.productId === newItem.productId);
          
          if (existingItem) {
            const newQuantity = Math.min(existingItem.quantity + quantity, existingItem.stock);
            return {
              items: state.items.map(i => 
                i.productId === newItem.productId 
                  ? { ...i, quantity: newQuantity } 
                  : i
              )
            };
          }

          return {
            items: [...state.items, { ...newItem, id: Date.now().toString(), quantity: Math.min(quantity, newItem.stock) }]
          };
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter(i => i.id !== id)
        }));
      },

      updateQuantity: (id, quantity) => {
        set((state) => ({
          items: state.items.map(i => {
            if (i.id === id) {
              return { ...i, quantity: Math.min(Math.max(1, quantity), i.stock) };
            }
            return i;
          })
        }));
      },

      applyCoupon: async (code: string) => {
        try {
          // Simulation API call
          // const response = await axios.post('/api/v1/cart/apply-coupon', { code });
          // MOCK:
          if (code.toUpperCase() === 'WELCOME10') {
            set({ coupon: { code: 'WELCOME10', discount: 0.10 } }); // 10%
            return true;
          }
          return false;
        } catch (error) {
          return false;
        }
      },

      removeCoupon: () => set({ coupon: null }),
      
      clearCart: () => set({ items: [], coupon: null }),

      getSubtotal: () => {
        const { items } = get();
        return items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      getShippingCost: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
      },

      getTotal: () => {
        const { getSubtotal, getShippingCost, coupon } = get();
        const subtotal = getSubtotal();
        const shipping = getShippingCost();
        
        let discountAmount = 0;
        if (coupon) {
           // Si discount < 1, c'est un pourcentage, sinon c'est un montant fixe
           discountAmount = coupon.discount < 1 ? subtotal * coupon.discount : coupon.discount;
        }

        return Math.max(0, subtotal - discountAmount) + shipping;
      },

      // Future method to sync cart with backend when user logs in
      syncWithServer: async () => {
        const { items } = get();
        if (items.length === 0) return;
        
        try {
          // POST /api/v1/cart/sync { items }
          console.log('Syncing cart with server...', items);
        } catch (error) {
          console.error('Failed to sync cart', error);
        }
      }
    }),
    {
      name: 'parfume-pointe-cart', // key in local storage
    }
  )
);
