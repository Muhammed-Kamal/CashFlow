import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const usePurchasesStore = create(
    persist(
        (set) => ({
            purchaseInvoices: [],
            nextInvoiceNumber: 1,

            addPurchaseInvoice: (invoiceData) => {
                const timestamp = Date.now();
                let createdInvoice = null;

                set((state) => {
                    const invoiceNumber = state.nextInvoiceNumber;
                    const newInvoice = {
                        id: `purchase-invoice-${timestamp}`,
                        invoiceNumber,
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        ...invoiceData,
                    };

                    createdInvoice = newInvoice;

                    return {
                        purchaseInvoices: [newInvoice, ...state.purchaseInvoices],
                        nextInvoiceNumber: invoiceNumber + 1,
                    };
                });

                return createdInvoice;
            },

            updatePurchaseInvoice: (id, invoiceData) => {
                let updatedInvoice = null;

                set((state) => ({
                    purchaseInvoices: state.purchaseInvoices.map((invoice) => {
                        if (invoice.id !== id) {
                            return invoice;
                        }

                        updatedInvoice = {
                            ...invoice,
                            ...invoiceData,
                            updatedAt: new Date().toISOString(),
                        };

                        return updatedInvoice;
                    }),
                }));

                return updatedInvoice;
            },

            deletePurchaseInvoice: (id) => {
                set((state) => ({
                    purchaseInvoices: state.purchaseInvoices.filter((invoice) => invoice.id !== id),
                }));
            },
        }),
        {
            name: 'purchase-invoices-storage-v1',
            onRehydrateStorage: () => (state) => {
                if (!state) return;

                const chronologicalInvoices = [...(state.purchaseInvoices || [])].reverse();
                let foundNonNumericInvoiceNumber = false;

                chronologicalInvoices.forEach((invoice, index) => {
                    const numericInvoiceNumber = Number(invoice.invoiceNumber);

                    if (!Number.isFinite(numericInvoiceNumber) || numericInvoiceNumber <= 0) {
                        foundNonNumericInvoiceNumber = true;
                    }

                    invoice.invoiceNumber = index + 1;
                });

                if (foundNonNumericInvoiceNumber) {
                    state.purchaseInvoices = chronologicalInvoices.reverse();
                }

                const maxInvoiceNumber = (state.purchaseInvoices || []).reduce((max, invoice) => (
                    Math.max(max, Number(invoice.invoiceNumber) || 0)
                ), 0);

                state.nextInvoiceNumber = Math.max(
                    Number(state.nextInvoiceNumber) || 1,
                    maxInvoiceNumber + 1,
                );
            },
        },
    ),
);

export default usePurchasesStore;
