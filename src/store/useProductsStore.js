import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useProductsStore = create(
    persist(
        (set) => ({
            products: [],
            categories: [
                { id: 1, name: 'أجهزة إلكترونية' },
                { id: 2, name: 'إكسسوارات' },
            ],
            lowStockThreshold: 3,
            setLowStockThreshold: (threshold) => set({ lowStockThreshold: threshold }),

            addCategory: (name) => set((state) => ({
                categories: [...state.categories, { id: Date.now(), name }]
            })),
            updateCategory: (id, name) => set((state) => ({
                categories: state.categories.map((c) => (c.id === id ? { ...c, name } : c))
            })),
            deleteCategory: (id) => set((state) => ({
                categories: state.categories.filter((c) => c.id !== id)
            })),

            addProduct: (productData) => {
                const newProduct = {
                    id: `product-${Date.now()}`,
                    createdAt: new Date().toISOString(),
                    ...productData,
                };
                set((state) => ({ products: [newProduct, ...state.products] }));
                return newProduct;
            },

            updateProduct: (id, updatedData) => {
                set((state) => ({
                    products: state.products.map((p) => (p.id === id ? { ...p, ...updatedData } : p)),
                }));
            },

            deleteProduct: (id) => {
                set((state) => ({
                    products: state.products.filter((p) => p.id !== id),
                }));
            },
        }),
        {
            name: 'products-storage-v1',
        }
    )
);

export default useProductsStore;
