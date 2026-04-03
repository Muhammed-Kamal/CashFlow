import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useSuppliersStore = create(
    persist(
        (set) => ({
            suppliers: [
                {
                    id: 'supplier-1',
                    name: 'محمد علي',
                    company: 'الشركة العربية للتجارة',
                    phone: '01012345678',
                    email: 'mohamed@arab-trade.com',
                    category: 'إلكترونيات',
                    status: 'active',
                    balance: 15000,
                    createdAt: new Date().toISOString(),
                },
                {
                    id: 'supplier-2',
                    name: 'أحمد محمود',
                    company: 'الأمل للاستيراد والتصدير',
                    phone: '01123456789',
                    email: 'info@alamal-export.com',
                    category: 'إكسسوارات',
                    status: 'active',
                    balance: 0,
                    createdAt: new Date().toISOString(),
                }
            ],

            addSupplier: (supplierData) => {
                const newSupplier = {
                    id: `supplier-${Date.now()}`,
                    createdAt: new Date().toISOString(),
                    ...supplierData,
                };

                set((state) => ({ suppliers: [newSupplier, ...state.suppliers] }));
                return newSupplier;
            },

            deleteSupplier: (id) => {
                set((state) => ({
                    suppliers: state.suppliers.filter((supplier) => supplier.id !== id),
                }));
            },
        }),
        {
            name: 'suppliers-storage-v2',
        },
    ),
);

export default useSuppliersStore;
