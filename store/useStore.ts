import { create } from 'zustand';

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
}

interface Store {
  id: string;
  name: string;
  address: string;
  products: Product[];
}

interface AppState {
  stores: Store[];
  selectedStoreId: string | null;
  addStore: (name: string, address: string) => void;
  addProduct: (storeId: string, product: Omit<Product, 'id'>) => void;
  setSelectedStore: (id: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  stores: [],
  selectedStoreId: null,
  addStore: (name, address) => set((state) => ({
    stores: [...state.stores, { id: Date.now().toString(), name, address, products: [] }]
  })),
  addProduct: (storeId, product) => set((state) => ({
    stores: state.stores.map(s => s.id === storeId 
      ? { ...s, products: [...s.products, { ...product, id: Date.now().toString() }] } 
      : s)
  })),
  setSelectedStore: (id) => set({ selectedStoreId: id }),
}));