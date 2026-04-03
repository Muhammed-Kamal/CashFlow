import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import {
    PlusIcon,
    XMarkIcon,
    TrashIcon,
    PencilSquareIcon,
    ClipboardDocumentListIcon,
    CubeIcon,
    ListBulletIcon,
    HashtagIcon,
    Squares2X2Icon,
    BuildingStorefrontIcon,
} from '@heroicons/react/24/outline';
import usePurchasesStore from '../../store/usePurchasesStore';
import { getBranches, getBranchById, getBranchLabel, getBranchShortLabel, getDefaultBranchId } from '../../utils/branches';

const getTodayDate = () => new Date().toISOString().split('T')[0];
const formatInvoiceDate = (dateValue) => {
    if (!dateValue) return '-';

    const [year, month, day] = dateValue.split('-');
    if (!year || !month || !day) return dateValue;

    return `${day}/${month}/${year}`;
};

const createEmptyItem = () => ({
    id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    productNumber: '',
    productCode: '',
    productName: '',
    category: '',
    quantity: '',
    branchId: getDefaultBranchId() || '1',
});

const createEditableItem = (item) => ({
    id: item.id || `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    productNumber: item.productNumber || '',
    productCode: item.productCode || '',
    productName: item.productName || '',
    category: item.category || '',
    quantity: String(item.quantity || ''),
    branchId: item.branchId || getDefaultBranchId() || '1',
});

const PurchasesList = () => {
    const { t } = useTranslation();
    const {
        purchaseInvoices,
        addPurchaseInvoice,
        updatePurchaseInvoice,
        deletePurchaseInvoice,
    } = usePurchasesStore();
    const branches = getBranches();

    const [showModal, setShowModal] = useState(false);
    const [items, setItems] = useState([createEmptyItem()]);
    const [invoiceDate, setInvoiceDate] = useState(getTodayDate());
    const [toast, setToast] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [editingInvoiceId, setEditingInvoiceId] = useState(null);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 2500);
    };

    const openAdd = () => {
        setEditingInvoiceId(null);
        setItems([createEmptyItem()]);
        setInvoiceDate(getTodayDate());
        setShowModal(true);
    };

    const openEdit = (invoice) => {
        setEditingInvoiceId(invoice.id);
        setItems(invoice.items.map((item) => createEditableItem(item)));
        setInvoiceDate(invoice.invoiceDate || getTodayDate());
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingInvoiceId(null);
        setItems([createEmptyItem()]);
        setInvoiceDate(getTodayDate());
    };

    const updateItem = (id, field, value) => {
        setItems((currentItems) => currentItems.map((item) => (
            item.id === id ? { ...item, [field]: value } : item
        )));
    };

    const addItemRow = () => {
        setItems((currentItems) => [...currentItems, createEmptyItem()]);
    };

    const removeItemRow = (id) => {
        setItems((currentItems) => (
            currentItems.length === 1
                ? currentItems
                : currentItems.filter((item) => item.id !== id)
        ));
    };

    const isInvoiceValid = items.every((item) => (
        item.productNumber.trim()
        && item.productCode.trim()
        && item.productName.trim()
        && item.category.trim()
        && String(item.quantity).trim()
        && Number(item.quantity) > 0
        && item.branchId
    )) && Boolean(invoiceDate);

    const handleSave = () => {
        if (!isInvoiceValid) {
            showToast(t('purchase_invoice_incomplete'), 'error');
            return;
        }

        const normalizedItems = items.map((item) => ({
            productNumber: item.productNumber.trim(),
            productCode: item.productCode.trim(),
            productName: item.productName.trim(),
            category: item.category.trim(),
            quantity: Number(item.quantity),
            branchId: item.branchId,
        }));

        const savedInvoice = editingInvoiceId
            ? updatePurchaseInvoice(editingInvoiceId, { items: normalizedItems, invoiceDate })
            : addPurchaseInvoice({ items: normalizedItems, invoiceDate });

        if (!savedInvoice) {
            showToast(t('purchase_invoice_save_failed'), 'error');
            return;
        }

        showToast(
            editingInvoiceId ? t('purchase_invoice_updated') : t('purchase_invoice_added'),
            'success',
        );
        closeModal();
    };

    const handleDelete = (id) => {
        deletePurchaseInvoice(id);
        setConfirmDeleteId(null);
        showToast(t('purchase_invoice_deleted'), 'error');
    };

    return (
        <div className="p-4 sm:p-8 min-h-screen relative">
            {toast && (
                <div
                    className={clsx(
                        'fixed bottom-10 left-6 rtl:left-6 rtl:right-auto z-50 px-5 py-3 rounded-xl font-bold shadow-lg text-white text-sm transition-all duration-300',
                        toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600',
                    )}
                    style={{ zIndex: 120 }}
                >
                    {toast.msg}
                </div>
            )}

            <div className="flex items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-black text-black dark:text-white">
                        {t('purchases_management')}
                    </h1>
                    <p className="text-sm text-black dark:text-white mt-1">
                        {purchaseInvoices.length} {t('purchase_invoices')}
                    </p>
                </div>

                <button
                    onClick={openAdd}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg hover:shadow-cyan-500/30 transition-all duration-200 active:scale-95"
                >
                    <PlusIcon className="w-5 h-5" />
                    {t('add_purchase_invoice')}
                </button>
            </div>

            {purchaseInvoices.length === 0 ? (
                <div className="bg-white dark:bg-[#0d1117] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm min-h-[360px] flex items-center justify-center text-center p-8">
                    <div>
                        <div className="w-20 h-20 rounded-full bg-cyan-50 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/30 flex items-center justify-center mx-auto mb-5">
                            <ClipboardDocumentListIcon className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <h2 className="text-xl font-black text-black dark:text-white mb-2">
                            {t('no_purchase_invoices')}
                        </h2>
                        <p className="text-sm text-black dark:text-white max-w-md">
                            {t('purchases_empty_hint')}
                        </p>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col gap-5">
                    {purchaseInvoices.map((invoice) => (
                        <div
                            key={invoice.id}
                            className="bg-white dark:bg-[#0d1117] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/60 to-transparent dark:from-cyan-950/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="flex items-start justify-between gap-3 p-6 mb-5 bg-gradient-to-r from-blue-600/90 via-cyan-600/85 to-indigo-600/90 text-white border-b border-white/10">
                                    <div>
                                        <h2 className="text-lg font-black text-white">
                                            {t('purchase_invoice_number')}: {invoice.invoiceNumber}
                                        </h2>
                                        <p className="text-sm font-bold text-cyan-100 mt-1">
                                            {t('products_count')}: {invoice.items.length}
                                        </p>
                                        <p className="text-sm font-bold text-blue-100 mt-1">
                                            {t('purchase_invoice_date')}: {formatInvoiceDate(invoice.invoiceDate)}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => openEdit(invoice)}
                                            className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                                            title={t('edit_purchase_invoice')}
                                        >
                                            <PencilSquareIcon className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => setConfirmDeleteId(invoice.id)}
                                            className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                                            title={t('delete_purchase_invoice')}
                                        >
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-3 p-6 pt-0">
                                    {invoice.items.map((item, index) => {
                                        const branch = getBranchById(item.branchId);

                                        return (
                                            <div
                                                key={`${invoice.id}-${item.productCode}-${index}`}
                                                className="rounded-2xl border border-gray-100 dark:border-white/5 bg-gray-50/70 dark:bg-white/[0.03] p-4"
                                            >
                                                <div className="flex items-center justify-between gap-3 mb-3">
                                                    <div className="flex items-center gap-2 text-base font-black text-black dark:text-white">
                                                        <CubeIcon className="w-4 h-4 text-cyan-500" />
                                                        <span>{item.productName}</span>
                                                    </div>
                                                    <span className="px-2.5 py-1 rounded-full text-sm font-bold bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-400">
                                                        {item.category}
                                                    </span>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-base">
                                                    <div className="text-black dark:text-white">
                                                        <span className="font-bold">{t('product_number')}:</span> {item.productNumber || '-'}
                                                    </div>
                                                    <div className="text-black dark:text-white">
                                                        <span className="font-bold">{t('product_code')}:</span> {item.productCode || '-'}
                                                    </div>
                                                    <div className="text-black dark:text-white">
                                                        <span className="font-bold">{t('quantity')}:</span> {item.quantity}
                                                    </div>
                                                    <div className="text-black dark:text-white">
                                                        <span className="font-bold">{t('branch')}:</span> {getBranchShortLabel(branch, t)}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#0d1117] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 w-full max-w-6xl">
                        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/5">
                            <h2 className="text-lg font-black text-black dark:text-white">
                                {editingInvoiceId ? t('edit_purchase_invoice') : t('add_purchase_invoice')}
                            </h2>
                            <button
                                onClick={closeModal}
                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-black transition-colors"
                            >
                                <XMarkIcon className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                        {t('purchase_invoice_date')}
                                    </label>
                                    <input
                                        type="date"
                                        value={invoiceDate}
                                        onChange={(e) => setInvoiceDate(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all font-mono"
                                        dir="ltr"
                                    />
                                </div>
                            </div>

                            {items.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="rounded-3xl border border-gray-100 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.03] p-5 space-y-4"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <h3 className="text-sm font-black text-black dark:text-white">
                                            {t('invoice_item')} {index + 1}
                                        </h3>

                                        {items.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeItemRow(item.id)}
                                                className="p-2 rounded-xl text-black hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                            >
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                                {t('product_number')}
                                            </label>
                                            <div className="relative">
                                                <ListBulletIcon className="w-5 h-5 text-black absolute left-3 top-1/2 -translate-y-1/2" />
                                                <input
                                                    type="text"
                                                    value={item.productNumber}
                                                    onChange={(e) => updateItem(item.id, 'productNumber', e.target.value)}
                                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all font-mono"
                                                    placeholder="1"
                                                    dir="ltr"
                                                />
                                            </div>
                                        </div>

                                        <div className="md:col-span-3">
                                            <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                                {t('product_name')}
                                            </label>
                                            <div className="relative">
                                                <CubeIcon className="w-5 h-5 text-black absolute left-3 top-1/2 -translate-y-1/2" />
                                                <input
                                                    type="text"
                                                    value={item.productName}
                                                    onChange={(e) => updateItem(item.id, 'productName', e.target.value)}
                                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all"
                                                    placeholder={t('product_name')}
                                                />
                                            </div>
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                                {t('product_code')}
                                            </label>
                                            <div className="relative">
                                                <HashtagIcon className="w-5 h-5 text-black absolute left-3 top-1/2 -translate-y-1/2" />
                                                <input
                                                    type="text"
                                                    value={item.productCode}
                                                    onChange={(e) => updateItem(item.id, 'productCode', e.target.value)}
                                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all font-mono"
                                                    placeholder="P-1001"
                                                    dir="ltr"
                                                />
                                            </div>
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                                {t('category')}
                                            </label>
                                            <div className="relative">
                                                <Squares2X2Icon className="w-5 h-5 text-black absolute left-3 top-1/2 -translate-y-1/2" />
                                                <input
                                                    type="text"
                                                    value={item.category}
                                                    onChange={(e) => updateItem(item.id, 'category', e.target.value)}
                                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all"
                                                    placeholder={t('category')}
                                                />
                                            </div>
                                        </div>

                                        <div className="md:col-span-1">
                                            <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                                {t('quantity')}
                                            </label>
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all font-mono"
                                                placeholder="1"
                                                dir="ltr"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                                {t('branch')}
                                            </label>
                                            <div className="relative">
                                                <BuildingStorefrontIcon className="w-5 h-5 text-black dark:text-white absolute left-3 top-1/2 -translate-y-1/2" />
                                                <select
                                                    value={item.branchId}
                                                    onChange={(e) => updateItem(item.id, 'branchId', e.target.value)}
                                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all appearance-none"
                                                >
                                                    {branches.map((branch, branchIndex) => (
                                                        <option key={branch.id} value={String(branch.id)}>
                                                            {getBranchLabel(branch, t, branchIndex)}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={addItemRow}
                                className="flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                            >
                                <PlusIcon className="w-4 h-4" />
                                {t('add_invoice_item')}
                            </button>
                        </div>

                        <div className="flex items-center gap-3 p-6 border-t border-gray-100 dark:border-white/5">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-white/10 text-black dark:text-white font-bold text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                            >
                                {t('cancel')}
                            </button>
                            <button
                                type="button"
                                onClick={handleSave}
                                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg transition-all active:scale-95"
                            >
                                {t('save_purchase_invoice')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {confirmDeleteId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#0d1117] rounded-2xl p-6 shadow-2xl border border-gray-100 dark:border-white/10 max-w-sm w-full text-center">
                        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
                            <TrashIcon className="w-7 h-7 text-red-500" />
                        </div>
                        <h3 className="text-lg font-black text-black dark:text-white mb-2">
                            {t('delete_purchase_invoice')}
                        </h3>
                        <p className="text-sm text-black dark:text-white mb-6">
                            {t('confirm_delete_purchase_invoice')}
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmDeleteId(null)}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-black dark:text-white font-bold text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                            >
                                {t('cancel')}
                            </button>
                            <button
                                onClick={() => handleDelete(confirmDeleteId)}
                                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition-colors active:scale-95"
                            >
                                {t('delete_purchase_invoice')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PurchasesList;
