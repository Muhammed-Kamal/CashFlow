import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useProductsStore from '../../store/useProductsStore';
import useSuppliersStore from '../../store/useSuppliersStore';
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    CubeIcon,
    PhotoIcon,
    TagIcon,
    CurrencyDollarIcon,
    InformationCircleIcon,
    CheckCircleIcon,
    CalendarDaysIcon,
    XMarkIcon,
    MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { getBranches, getBranchLabel, getDefaultBranchId } from '../../utils/branches';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';

const emptyForm = {
    name: '',
    category: '',
    code: '',
    purchasePrice: '',
    sellingPrice: '',
    stockByBranch: {},
    supplierId: '',
    purchaseDate: '',
    image: '',
    status: 'available',
    currency: 'EGP',
    details: ''
};

const ProductsList = () => {
    const { t, i18n } = useTranslation();
    const { products, addProduct, updateProduct, deleteProduct, categories, addCategory, updateCategory, deleteCategory } = useProductsStore();
    const { suppliers } = useSuppliersStore();

    const [showModal, setShowModal] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [catForm, setCatForm] = useState({ id: null, name: '' });
    const [editingProduct, setEditingProduct] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [toast, setToast] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const availableBranches = getBranches();

    const [filters, setFilters] = useState({
        search: '',
        category: '',
        supplierId: '',
        status: ''
    });

    const filteredProducts = products.filter(p => {
        const matchSearch = (p.name || '').toLowerCase().includes((filters.search || '').toLowerCase()) || (p.code || '').toLowerCase().includes((filters.search || '').toLowerCase());
        const matchCat = filters.category ? p.category === filters.category : true;
        const matchSup = filters.supplierId ? String(p.supplierId) === String(filters.supplierId) : true;
        const matchStatus = filters.status ? p.status === filters.status : true;
        return matchSearch && matchCat && matchSup && matchStatus;
    });

    const fileInputRef = useRef(null);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 2500);
    };

    const openAdd = () => {
        setEditingProduct(null);
        setForm({ ...emptyForm });
        setShowModal(true);
    };

    const openEdit = (product) => {
        setEditingProduct(product);
        setForm({
            name: product.name || '',
            category: product.category || '',
            code: product.code || '',
            stockByBranch: product.stockByBranch || (product.stock !== undefined ? { [product.branchId || getDefaultBranchId() || '1']: product.stock } : {}),
            purchasePrice: product.purchasePrice !== undefined ? String(product.purchasePrice) : '',
            sellingPrice: product.sellingPrice !== undefined ? String(product.sellingPrice) : '',
            supplierId: product.supplierId || '',
            purchaseDate: product.purchaseDate || '',
            image: product.image || '',
            status: product.status || 'available',
            currency: product.currency || 'EGP',
            details: product.details || ''
        });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingProduct(null);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setForm((prev) => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setForm((prev) => ({ ...prev, image: '' }));
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleNumericInput = (field, val) => {
        if (field === 'stock') {
            const safeNum = val.replace(/[^0-9٠-٩]/g, '');
            setForm((prev) => ({ ...prev, [field]: safeNum }));
        } else {
            // Normalize any typical decimal separator to a dot
            let normalized = val.replace(/[،,٫٬]/g, '.');
            // Allow only digits and dot
            normalized = normalized.replace(/[^0-9٠-٩.]/g, '');
            // Restrict to a single dot
            const safeNum = normalized.replace(/(\..*)\./g, '$1');
            setForm((prev) => ({ ...prev, [field]: safeNum }));
        }
    };

    const toEnglishNumber = (val) => {
        if (!val) return 0;
        let str = String(val).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
        str = str.replace(/[،,]/g, '.');
        return Number(str) || 0;
    };

    const handleSave = () => {
        const totalStock = Object.values(form.stockByBranch).reduce((acc, val) => acc + (toEnglishNumber(val) || 0), 0);

        if (!form.name.trim() || !form.category.trim() || !form.code.trim() || !form.purchasePrice || !form.sellingPrice || !form.supplierId) {
            showToast(t('purchase_invoice_incomplete') || 'Please completely fill all required fields.', 'error');
            return;
        }

        if (totalStock <= 0) {
            showToast('الرجاء إضافة كمية لفرع واحد على الأقل', 'error');
            return;
        }

        const productData = {
            ...form,
            stock: totalStock,
            purchasePrice: toEnglishNumber(form.purchasePrice),
            sellingPrice: toEnglishNumber(form.sellingPrice),
            currency: form.currency,
        };

        if (editingProduct) {
            updateProduct(editingProduct.id, productData);
            showToast(t('product_updated') || t('product_saved'));
        } else {
            addProduct(productData);
            showToast(t('product_saved'));
        }
        closeModal();
    };

    const handleDelete = (id) => {
        deleteProduct(id);
        setConfirmDeleteId(null);
        showToast(t('product_deleted'), 'error');
    };

    const handleSaveCategory = () => {
        if (!catForm.name.trim()) return;
        if (catForm.id) {
            updateCategory(catForm.id, catForm.name);
            showToast(t('category_updated', 'تم تحديث القسم'));
        } else {
            addCategory(catForm.name);
            showToast(t('category_added', 'تم إضافة القسم'));
        }
        setCatForm({ id: null, name: '' });
    };

    const handleDeleteCategory = (id) => {
        deleteCategory(id);
        showToast(t('category_deleted', 'تم حذف القسم'), 'error');
    };

    const getTranslationWithFallback = (key, fallback) => {
        const translated = t(key);
        return translated === key ? fallback : translated;
    };

    return (
        <div className="p-4 sm:p-8 min-h-screen relative">
            {/* Toast */}
            {toast && (
                <div className={clsx(
                    'fixed top-20 rtl:left-6 ltr:right-6 z-50 px-5 py-3 rounded-xl font-bold shadow-lg text-white text-sm transition-all duration-300',
                    toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
                )}>
                    {toast.msg}
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black text-black dark:text-white">
                        {t('products_list')}
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {filteredProducts.length} {t('single_product')}
                    </p>
                </div>
                <Button onClick={openAdd} icon={PlusIcon}>
                    {t('add_product')}
                </Button>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-[#0d1117] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm p-5 flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                    <MagnifyingGlassIcon className="w-5 h-5 absolute top-1/2 -translate-y-1/2 ltr:left-4 rtl:right-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('search_products', 'ابحث باسم المنتج أو الكود...')}
                        value={filters.search}
                        onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-3 ltr:pl-11 rtl:pr-11 ltr:pr-4 rtl:pl-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 outline-none text-sm font-semibold transition-all"
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <select
                        value={filters.category}
                        onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                        className="bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 outline-none text-sm font-semibold transition-all appearance-none sm:w-40"
                    >
                        <option value="">{t('all_categories', 'كل الأقسام')}</option>
                        {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>

                    <select
                        value={filters.supplierId}
                        onChange={(e) => setFilters(prev => ({ ...prev, supplierId: e.target.value }))}
                        className="bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 outline-none text-sm font-semibold transition-all appearance-none sm:w-40"
                    >
                        <option value="">{t('all_suppliers', 'كل الموردين')}</option>
                        {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>

                    <select
                        value={filters.status}
                        onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                        className="bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 outline-none text-sm font-semibold transition-all appearance-none sm:w-40"
                    >
                        <option value="">{t('all_statuses', 'كل الحالات')}</option>
                        <option value="available">{t('status_available', 'متوفر')}</option>
                        <option value="unavailable">{t('status_unavailable', 'غير متوفر')}</option>
                    </select>
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white dark:bg-[#0d1117] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden overflow-x-auto">
                {filteredProducts.length === 0 ? (
                    <div className="py-24 text-center text-black dark:text-white">
                        <CubeIcon className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p className="font-semibold">{t('no_products')}</p>
                        <p className="text-sm text-gray-500 mt-1">{t('products_empty_hint')}</p>
                    </div>
                ) : (
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/[0.02] whitespace-nowrap">
                                <th className="px-5 py-4 text-right font-bold text-gray-900 dark:text-white text-[13px] uppercase tracking-wider">{t('product', 'المنتج')}</th>
                                <th className="px-5 py-4 text-right font-bold text-gray-900 dark:text-white text-[13px] uppercase tracking-wider">{t('pricing', 'التسعير')}</th>
                                <th className="px-5 py-4 text-right font-bold text-gray-900 dark:text-white text-[13px] uppercase tracking-wider">{t('stock_branch', 'المخزون والفرع')}</th>
                                <th className="px-5 py-4 text-right font-bold text-gray-900 dark:text-white text-[13px] uppercase tracking-wider">{t('supplier_info', 'بيانات التوريد')}</th>
                                <th className="px-5 py-4 text-right font-bold text-gray-900 dark:text-white text-[13px] uppercase tracking-wider">{t('status_notes', 'الحالة والملاحظات')}</th>
                                <th className="px-5 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700/40">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
                                    <td className="px-5 py-5 align-top">
                                        <div className="flex items-start gap-4">
                                            {product.image ? (
                                                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-2xl object-cover shadow-sm bg-white" />
                                            ) : (
                                                <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 shrink-0">
                                                    <CubeIcon className="w-6 h-6" />
                                                </div>
                                            )}
                                            <div className="flex flex-col gap-1">
                                                <div className="font-bold text-black dark:text-white text-[15px]">{product.name}</div>
                                                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                                    <span className="font-mono bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-[10px] tracking-wide text-gray-600 dark:text-gray-300">
                                                        {product.code}
                                                    </span>
                                                    <span className="text-[10px]">•</span>
                                                    <span className="font-medium">{product.category}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-5 align-top">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 tracking-wider bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 px-1.5 py-0.5 rounded uppercase">
                                                    {product.currency === 'USD' ? 'USD' : 'EGP'}
                                                </span>
                                                <span className="font-bold text-black dark:text-white text-[15px]">{product.sellingPrice?.toLocaleString()}</span>
                                            </div>
                                            <div className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1.5 font-medium bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 px-2 py-1 rounded w-max">
                                                <span>{t('purchase_price', 'شراء:')}</span>
                                                <span className="font-bold text-gray-700 dark:text-gray-300">{product.purchasePrice?.toLocaleString()}</span>
                                                <span className="uppercase text-[9px]">{product.currency === 'USD' ? 'USD' : 'EGP'}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-5 align-top">
                                        <div className="flex flex-col gap-2.5">
                                            <div className="flex items-baseline gap-1.5 border-b border-gray-100 dark:border-gray-700/50 pb-2 w-max pr-4">
                                                <span className="font-black text-black dark:text-white text-[15px]">{product.stock}</span>
                                                <span className="text-[11px] font-bold text-gray-400">إجمالي المخزون</span>
                                            </div>
                                            <div className="flex flex-col gap-1.5 mt-0.5">
                                                {Object.entries(product.stockByBranch || (product.stock !== undefined ? { [product.branchId || '1']: product.stock } : {})).map(([bId, qty]) => {
                                                    const numQty = Number(qty);
                                                    if (numQty > 0) {
                                                        const branch = availableBranches.find((b) => String(b.id) === String(bId));
                                                        return (
                                                            <div key={bId} className="flex items-center justify-between text-[11px] w-36">
                                                                <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/40"></span>
                                                                    <span className="truncate max-w-[80px] font-medium">{branch ? getBranchLabel(branch, t) : '---'}</span>
                                                                </div>
                                                                <span className="font-bold text-black dark:text-white bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 px-1.5 py-0.5 rounded">{numQty}</span>
                                                            </div>
                                                        );
                                                    }
                                                    return null;
                                                })}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-5 align-top">
                                        <div className="flex flex-col gap-2">
                                            <div className="font-bold text-black dark:text-white text-[13px] truncate max-w-[150px]">
                                                {suppliers.find(s => String(s.id) === String(product.supplierId))?.name || '---'}
                                            </div>
                                            {product.purchaseDate && (
                                                <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1.5">
                                                    <CalendarDaysIcon className="w-3.5 h-3.5" />
                                                    <span>{new Date(product.purchaseDate).toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-5 py-5 align-top">
                                        <div className="flex flex-col items-start gap-2">
                                            <span className={clsx(
                                                'inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold tracking-wide border',
                                                product.status === 'available'
                                                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20'
                                                    : 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-100 dark:border-red-500/20'
                                            )}>
                                                {product.status === 'available' ? t('status_available') : t('status_unavailable')}
                                            </span>
                                            {product.details ? (
                                                <div className="text-[11px] text-gray-500 truncate max-w-[150px]" title={product.details}>{product.details}</div>
                                            ) : (
                                                <div className="text-[11px] text-gray-400">-</div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-5 py-5 align-top">
                                        <div className="flex items-center gap-1 justify-end">
                                            <Button variant="ghost" size="sm" onClick={() => openEdit(product)} icon={PencilSquareIcon} />
                                            <Button variant="ghost" size="sm" className="hover:text-red-500 text-gray-400" onClick={() => setConfirmDeleteId(product.id)} icon={TrashIcon} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Add / Edit Modal */}
            <Modal
                isOpen={showModal}
                onClose={closeModal}
                title={editingProduct ? t('edit_product') : t('add_product')}
                maxWidth="max-w-2xl"
                footer={
                    <div className="flex items-center gap-3">
                        <Button variant="secondary" fullWidth onClick={closeModal}>
                            {t('cancel')}
                        </Button>
                        <Button
                            fullWidth
                            onClick={handleSave}
                            disabled={!form.name.trim() || !form.category.trim() || !form.code.trim() || !form.purchasePrice || !form.sellingPrice || !form.supplierId || Object.values(form.stockByBranch).reduce((acc, val) => acc + (toEnglishNumber(val) || 0), 0) <= 0}
                        >
                            {t('save_product')}
                        </Button>
                    </div>
                }
            >
                <div className="space-y-8 max-h-[70vh] overflow-y-auto px-2 stylish-scrollbar pb-6 relative">

                    {/* Section 1: Basic Info */}
                    <div className="bg-gray-50/50 dark:bg-[#0f141e] p-6 rounded-2xl border border-gray-100 dark:border-white/[0.03] relative overflow-hidden transition-all hover:bg-white dark:hover:bg-[#131925]">
                        <div className="absolute top-0 ltr:left-0 rtl:right-0 w-1.5 h-full bg-cyan-500 rounded-s-2xl opacity-60"></div>
                        <div className="flex items-center gap-2 mb-6 ml-3 mr-3">
                            <TagIcon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                            <h3 className="text-sm font-black text-black dark:text-white uppercase">{getTranslationWithFallback('product_info', 'البيانات الأساسية')}</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 px-3">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('product_name')} <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all shadow-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('product_code')} <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={form.code}
                                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all shadow-sm font-mono"
                                    dir="ltr"
                                />
                            </div>
                            <div>
                                <label className="flex items-center justify-between text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                                    <span>{t('category_name')} <span className="text-red-500">*</span></span>
                                    <button onClick={() => setShowCategoryModal(true)} type="button" className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-bold bg-cyan-50 dark:bg-cyan-500/10 px-2 py-1 rounded-lg transition-colors">إدارة الأقسام</button>
                                </label>
                                <select
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all shadow-sm appearance-none"
                                >
                                    <option value="" disabled>---</option>
                                    {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('supplier_name')} <span className="text-red-500">*</span></label>
                                <select
                                    value={form.supplierId}
                                    onChange={(e) => setForm({ ...form, supplierId: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all shadow-sm appearance-none"
                                >
                                    <option value="" disabled>---</option>
                                    {suppliers.map(s => <option key={s.id} value={s.id}>{s.name} - {s.company}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section 0: Product Image */}
                    <div className="bg-gray-50/50 dark:bg-[#0f141e] p-6 rounded-2xl border border-gray-100 dark:border-white/[0.03] relative overflow-hidden transition-all hover:bg-white dark:hover:bg-[#131925]">
                        <div className="absolute top-0 ltr:left-0 rtl:right-0 w-1.5 h-full bg-blue-500 rounded-s-2xl opacity-60"></div>
                        <div className="flex items-center gap-2 mb-6 ml-3 mr-3">
                            <PhotoIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            <h3 className="text-sm font-black text-black dark:text-white uppercase">{t('product_image')}</h3>
                        </div>
                        <div className="px-3">
                            <label className={clsx(
                                "relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all group",
                                form.image
                                    ? "border-blue-300/50 dark:border-blue-500/30 bg-blue-50/30 dark:bg-blue-500/5"
                                    : "border-gray-300 dark:border-gray-700/60 hover:bg-gray-50 dark:hover:bg-white/5 hover:border-gray-400 dark:hover:border-gray-600"
                            )}>
                                {form.image ? (
                                    <div className="w-full flex flex-col items-center">
                                        <img src={form.image} alt="Preview" className="h-40 object-contain rounded-xl shadow-sm mb-4" />
                                        <button
                                            onClick={(e) => { e.preventDefault(); removeImage(); }}
                                            className="px-5 py-2.5 bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100 dark:hover:bg-red-500/20"
                                        >
                                            {getTranslationWithFallback('delete_image', 'حذف الصورة')}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center opacity-70 group-hover:opacity-100 transition-opacity">
                                        <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                                            <PhotoIcon className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                                        </div>
                                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{t('choose_file')}</span>
                                        <span className="text-xs text-gray-500 mt-1">PNG, JPG, JPEG (Max. 5MB)</span>
                                    </div>
                                )}
                                {!form.image && (
                                    <input
                                        type="file"
                                        accept="image/png, image/jpeg, image/jpg"
                                        className="hidden"
                                        ref={fileInputRef}
                                        onChange={handleImageChange}
                                    />
                                )}
                            </label>
                        </div>

                    </div>

                    {/* Section 2: Pricing & Stock */}
                    <div className="bg-gray-50/50 dark:bg-[#0f141e] p-6 rounded-2xl border border-gray-100 dark:border-white/[0.03] relative overflow-hidden transition-all hover:bg-white dark:hover:bg-[#131925]">
                        <div className="absolute top-0 ltr:left-0 rtl:right-0 w-1.5 h-full bg-emerald-500 rounded-s-2xl opacity-60"></div>
                        <div className="flex items-center gap-2 mb-6 ml-3 mr-3">
                            <CurrencyDollarIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            <h3 className="text-sm font-black text-black dark:text-white uppercase">{getTranslationWithFallback('pricing', 'التسعير')}</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 px-3 mb-5">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('purchase_price')} <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={form.purchasePrice}
                                    onChange={(e) => handleNumericInput('purchasePrice', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all shadow-sm text-left"
                                    dir="ltr"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('selling_price')} <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={form.sellingPrice}
                                    onChange={(e) => handleNumericInput('sellingPrice', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all shadow-sm text-left"
                                    dir="ltr"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">{t('currency', 'العملة')} <span className="text-red-500">*</span></label>
                                <select
                                    value={form.currency}
                                    onChange={(e) => setForm({ ...form, currency: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all shadow-sm appearance-none"
                                >
                                    <option value="EGP">{t('currency_egp', 'جنيه مصري (EGP)')}</option>
                                    <option value="USD">{t('currency_usd', 'دولار أمريكي (USD)')}</option>
                                </select>
                            </div>
                        </div>

                        {/* Stock By Branch */}
                        <div className="px-3 pt-2 mt-4 border-t border-gray-200/50 dark:border-white/5 pt-6">
                            <label className="block text-sm font-black text-gray-700 dark:text-gray-300 mb-3">{t('stock_per_branch', 'الكمية')} <span className="text-red-500">*</span></label>
                            <div className="space-y-3 mt-4">
                                {availableBranches.map((branch) => (
                                    <div key={branch.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-2xl border-2 border-gray-100 dark:border-white/5 bg-white dark:bg-[#0a0f1a] shadow-sm hover:border-emerald-200 dark:hover:border-emerald-800/50 transition-all gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0">
                                                <CubeIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                                            </div>
                                            <div>
                                                <div className="font-black text-lg text-gray-900 dark:text-white capitalize tracking-wide">
                                                    {getBranchLabel(branch, t)}
                                                </div>
                                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-0.5">
                                                    {t('enter_quantity_for_branch', 'أدخل الكمية المراد إضافتها في هذا الفرع')}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="sm:w-36 shrink-0">
                                            <input
                                                type="text"
                                                value={form.stockByBranch[branch.id] || ''}
                                                onChange={(e) => {
                                                    const englishVal = e.target.value.replace(/[^0-9٠-٩]/g, '');
                                                    setForm({ ...form, stockByBranch: { ...form.stockByBranch, [branch.id]: englishVal } });
                                                }}
                                                className="w-full px-4 py-3 text-center rounded-xl border-2 border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white font-black text-xl focus:border-emerald-500 focus:bg-white dark:focus:bg-[#0a0f1a] focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all shadow-inner"
                                                placeholder="0"
                                                dir="ltr"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Product Status */}
                    <div className="bg-gray-50/50 dark:bg-[#0f141e] p-6 rounded-2xl border border-gray-100 dark:border-white/[0.03] relative overflow-hidden transition-all hover:bg-white dark:hover:bg-[#131925]">
                        <div className="absolute top-0 ltr:left-0 rtl:right-0 w-1.5 h-full bg-orange-500 rounded-s-2xl opacity-60"></div>
                        <div className="flex items-center gap-2 mb-6 ml-3 mr-3">
                            <CheckCircleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                            <h3 className="text-sm font-black text-black dark:text-white uppercase">{t('product_status')}</h3>
                        </div>
                        <div className="px-3 md:w-1/2">
                            <div className="flex items-center gap-4">
                                <div className="flex-1">
                                    <select
                                        value={form.status}
                                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all shadow-sm appearance-none font-bold"
                                    >
                                        <option value="available">{t('status_available')}</option>
                                        <option value="unavailable">{t('status_unavailable')}</option>
                                    </select>
                                </div>
                                <div className={clsx(
                                    "flex items-center justify-center p-3 rounded-xl shadow-sm border-2 transition-all shrink-0 w-14 h-14",
                                    form.status === 'available'
                                        ? "bg-emerald-50 border-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400"
                                        : "bg-red-50 border-red-100 text-red-600 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400"
                                )}>
                                    {form.status === 'available' ? (
                                        <CheckCircleIcon className="w-8 h-8 font-bold" strokeWidth={2.5} />
                                    ) : (
                                        <XMarkIcon className="w-8 h-8 font-bold" strokeWidth={2.5} />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Purchase Date */}
                    <div className="bg-gray-50/50 dark:bg-[#0f141e] p-6 rounded-2xl border border-gray-100 dark:border-white/[0.03] relative overflow-hidden transition-all hover:bg-white dark:hover:bg-[#131925]">
                        <div className="absolute top-0 ltr:left-0 rtl:right-0 w-1.5 h-full bg-pink-500 rounded-s-2xl opacity-60"></div>
                        <div className="flex items-center gap-2 mb-6 ml-3 mr-3">
                            <CalendarDaysIcon className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                            <h3 className="text-sm font-black text-black dark:text-white uppercase">{t('purchase_date')}</h3>
                        </div>
                        <div className="px-3 md:w-1/2">
                            <input
                                type="date"
                                value={form.purchaseDate}
                                onChange={(e) => setForm({ ...form, purchaseDate: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-pink-500/60 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all shadow-sm cursor-pointer"
                            />
                        </div>
                    </div>

                    {/* Section 5: Additional Details */}
                    <div className="bg-gray-50/50 dark:bg-[#0f141e] p-6 rounded-2xl border border-gray-100 dark:border-white/[0.03] relative overflow-hidden transition-all hover:bg-white dark:hover:bg-[#131925]">
                        <div className="absolute top-0 ltr:left-0 rtl:right-0 w-1.5 h-full bg-purple-500 rounded-s-2xl opacity-60"></div>
                        <div className="flex items-center gap-2 mb-6 ml-3 mr-3">
                            <InformationCircleIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            <h3 className="text-sm font-black text-black dark:text-white uppercase">{t('additional_details')}</h3>
                        </div>
                        <div className="px-3">
                            <textarea
                                value={form.details}
                                onChange={(e) => setForm({ ...form, details: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all shadow-sm resize-none h-24"
                                placeholder="..."
                            />
                        </div>
                    </div>

                </div>
            </Modal>

            {/* Delete Confirm Modal */}
            <Modal
                isOpen={!!confirmDeleteId}
                onClose={() => setConfirmDeleteId(null)}
                title={t('delete_product')}
                maxWidth="max-w-sm text-center"
            >
                <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4 text-red-500 shadow-lg shadow-red-500/10">
                    <TrashIcon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-black dark:text-white mb-2">{t('are_you_sure')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{t('confirm_delete_product')}</p>
                <div className="flex gap-3">
                    <Button variant="secondary" fullWidth onClick={() => setConfirmDeleteId(null)}>
                        {t('cancel')}
                    </Button>
                    <Button variant="danger" fullWidth onClick={() => handleDelete(confirmDeleteId)}>
                        {t('delete_product')}
                    </Button>
                </div>
            </Modal>

            {/* Manage Categories Modal */}
            <Modal
                isOpen={showCategoryModal}
                onClose={() => setShowCategoryModal(false)}
                title={t('manage_categories', 'إدارة الأقسام')}
                maxWidth="max-w-md"
            >
                <div className="space-y-4 max-h-[60vh] overflow-y-auto px-2 pb-4 stylish-scrollbar">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={catForm.name}
                            onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                            placeholder={t('category_name', 'اسم القسم...')}
                            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0f1a] text-black dark:text-white focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all shadow-sm text-sm"
                        />
                        <Button
                            onClick={handleSaveCategory}
                            disabled={!catForm.name.trim()}
                        >
                            {catForm.id ? t('save', 'تعديل') : t('add', 'إضافة')}
                        </Button>
                        {catForm.id && (
                            <Button
                                variant="secondary"
                                onClick={() => setCatForm({ id: null, name: '' })}
                            >
                                {t('cancel', 'إلغاء')}
                            </Button>
                        )}
                    </div>

                    <div className="bg-white dark:bg-[#0d1117] rounded-2xl border border-gray-100 dark:border-white/5 overflow-hidden shadow-sm">
                        <ul className="divide-y divide-gray-100 dark:divide-white/5">
                            {categories.map(cat => (
                                <li key={cat.id} className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors">
                                    <span className="font-bold text-sm text-black dark:text-white">{cat.name}</span>
                                    <div className="flex gap-2">
                                        <button onClick={() => setCatForm(cat)} className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400 flex items-center justify-center transition-colors">
                                            <PencilSquareIcon className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDeleteCategory(cat.id)} className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center">
                                            <TrashIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                </li>
                            ))}
                            {categories.length === 0 && (
                                <li className="p-4 text-center text-sm text-gray-500">لا يوجد أقسام</li>
                            )}
                        </ul>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ProductsList;
