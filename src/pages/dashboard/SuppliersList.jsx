import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import {
    PlusIcon,
    XMarkIcon,
    BuildingStorefrontIcon,
    PhoneIcon,
    MapPinIcon,
    UserIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import useSuppliersStore from '../../store/useSuppliersStore';

const emptyForm = {
    name: '',
    company: '',
    address: '',
    phone: '',
    representative: '',
};

const SuppliersList = () => {
    const { t } = useTranslation();
    const { suppliers, addSupplier, deleteSupplier } = useSuppliersStore();

    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [toast, setToast] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 2500);
    };

    const openAdd = () => {
        setForm(emptyForm);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setForm(emptyForm);
    };

    const handleSave = () => {
        if (
            !form.name.trim()
            || !form.company.trim()
            || !form.address.trim()
            || !form.phone.trim()
            || !form.representative.trim()
        ) {
            return;
        }

        addSupplier({
            name: form.name.trim(),
            company: form.company.trim(),
            address: form.address.trim(),
            phone: form.phone.trim(),
            representative: form.representative.trim(),
        });
        closeModal();
        showToast(t('supplier_added'));
    };

    const handleDelete = (id) => {
        deleteSupplier(id);
        setConfirmDeleteId(null);
        showToast(t('supplier_deleted'), 'error');
    };

    return (
        <div className="p-4 sm:p-8 min-h-screen relative">
            {toast && (
                <div
                    className={clsx(
                        'fixed top-20 rtl:left-6 ltr:right-6 z-50 px-5 py-3 rounded-xl font-bold shadow-lg text-white text-sm transition-all duration-300',
                        toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600',
                    )}
                >
                    {toast.msg}
                </div>
            )}

            <div className="flex items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-black text-black dark:text-white">
                        {t('suppliers_management')}
                    </h1>
                    <p className="text-sm text-black dark:text-white mt-1">
                        {suppliers.length} {t('suppliers')}
                    </p>
                </div>

                <button
                    onClick={openAdd}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg hover:shadow-cyan-500/30 transition-all duration-200 active:scale-95"
                >
                    <PlusIcon className="w-5 h-5" />
                    {t('add_new_supplier')}
                </button>
            </div>

            {suppliers.length === 0 ? (
                <div className="bg-white dark:bg-[#0d1117] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm min-h-[360px] flex items-center justify-center text-center p-8">
                    <div>
                        <div className="w-20 h-20 rounded-full bg-cyan-50 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/30 flex items-center justify-center mx-auto mb-5">
                            <BuildingStorefrontIcon className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <h2 className="text-xl font-black text-black dark:text-white mb-2">
                            {t('no_suppliers')}
                        </h2>
                        <p className="text-sm text-black dark:text-white max-w-md">
                            {t('suppliers_empty_hint')}
                        </p>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
                    {suppliers.map((supplier) => (
                        <div
                            key={supplier.id}
                            className="bg-white dark:bg-[#0d1117] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm p-6 relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/60 to-transparent dark:from-cyan-950/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="flex items-start justify-between gap-3 mb-5">
                                    <div>
                                        <h2 className="text-lg font-black text-black dark:text-white">
                                            {supplier.name}
                                        </h2>
                                        <p className="text-sm font-bold text-cyan-600 dark:text-cyan-400 mt-1">
                                            {supplier.company}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setConfirmDeleteId(supplier.id)}
                                        className="p-2 rounded-xl text-black hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                        title={t('delete_supplier')}
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-start gap-3 text-sm text-black dark:text-white">
                                        <MapPinIcon className="w-5 h-5 mt-0.5 text-black dark:text-black shrink-0" />
                                        <span>{supplier.address}</span>
                                    </div>

                                    <div className="flex items-center gap-3 text-sm text-black dark:text-white">
                                        <PhoneIcon className="w-5 h-5 text-black dark:text-black shrink-0" />
                                        <span dir="ltr" className="font-mono">{supplier.phone}</span>
                                    </div>

                                    <div className="flex items-center gap-3 text-sm text-black dark:text-white">
                                        <UserIcon className="w-5 h-5 text-black dark:text-black shrink-0" />
                                        <span>{supplier.representative}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#0d1117] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 w-full max-w-2xl">
                        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/5">
                            <h2 className="text-lg font-black text-black dark:text-white">
                                {t('add_new_supplier')}
                            </h2>
                            <button
                                onClick={closeModal}
                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-black transition-colors"
                            >
                                <XMarkIcon className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[70vh] overflow-y-auto">
                            <div>
                                <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                    {t('supplier_name')}
                                </label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all"
                                    placeholder={t('supplier_name')}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                    {t('supplier_company')}
                                </label>
                                <input
                                    type="text"
                                    value={form.company}
                                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all"
                                    placeholder={t('supplier_company')}
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                    {t('supplier_address')}
                                </label>
                                <input
                                    type="text"
                                    value={form.address}
                                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all"
                                    placeholder={t('supplier_address')}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                    {t('supplier_phone')}
                                </label>
                                <input
                                    type="tel"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all font-mono"
                                    placeholder="01xxxxxxxxx"
                                    dir="ltr"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-black dark:text-white mb-2">
                                    {t('supplier_representative')}
                                </label>
                                <input
                                    type="text"
                                    value={form.representative}
                                    onChange={(e) => setForm({ ...form, representative: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all"
                                    placeholder={t('supplier_representative')}
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-6 border-t border-gray-100 dark:border-white/5">
                            <button
                                onClick={closeModal}
                                className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-white/10 text-black dark:text-white font-bold text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                            >
                                {t('cancel')}
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={
                                    !form.name.trim()
                                    || !form.company.trim()
                                    || !form.address.trim()
                                    || !form.phone.trim()
                                    || !form.representative.trim()
                                }
                                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                            >
                                {t('save_supplier')}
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
                            {t('delete_supplier')}
                        </h3>
                        <p className="text-sm text-black dark:text-white mb-6">
                            {t('confirm_delete_supplier')}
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
                                {t('delete_supplier')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SuppliersList;
