import { BuildingStorefrontIcon, PhotoIcon, HomeIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import Button from '../../../components/ui/Button';

export const StoreDataTab = ({ 
    t, 
    storeName, setStoreName, 
    logoPreview, handleLogoChange, fileInputRef,
    branches, handleAddBranch, handleRemoveBranch, handleBranchChange,
    invoiceFooter, setInvoiceFooter,
    handleSaveStoreData
}) => (
    <div className="animate-fade-in-up space-y-8 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8 border-b border-gray-100 dark:border-white/5 pb-4">
            <BuildingStorefrontIcon className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
            <h2 className="text-2xl font-black text-black dark:text-white">
                بيانات المتجر
            </h2>
        </div>

        <div className="space-y-6">
            <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-2xl bg-gray-50/50 dark:bg-[#0a0f1a]/50 hover:bg-gray-50 dark:hover:bg-[#0a0f1a] transition-colors group relative">
                <label className="block text-sm font-bold text-black dark:text-white mb-4 text-center w-full">{t('store_logo')}</label>

                <div className="w-32 h-32 bg-white dark:bg-[#050810] border-4 border-gray-200 dark:border-white/10 rounded-full shadow-md flex items-center justify-center mb-4 overflow-hidden relative group-hover:border-cyan-500/50 transition-colors">
                    {logoPreview ? (
                        <img src={logoPreview} alt="Store Logo Preview" className="w-full h-full object-cover" />
                    ) : (
                        <HomeIcon className="w-16 h-16 text-gray-300 dark:text-black" />
                    )}
                </div>

                <div className="flex items-center gap-3 w-full justify-center">
                    <span className="text-sm font-medium text-black dark:text-white truncate max-w-[150px]">
                        {logoPreview ? t('image_selected') : t('no_file_chosen')}
                    </span>
                    <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()} icon={PhotoIcon}>
                        {t('choose_file')}
                    </Button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleLogoChange}
                        accept="image/*"
                        className="hidden"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('store_name')}</label>
                <input
                    type="text"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold"
                    placeholder={t('enter_store_name')}
                />
            </div>

            <div className="pt-4 pb-2 border-t border-gray-100 dark:border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-black text-black dark:text-white">{t('branches_and_addresses')}</h3>
                    <button
                        onClick={handleAddBranch}
                        className="flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                    >
                        <PlusIcon className="w-5 h-5" />
                        <span>{t('add_new_branch')}</span>
                    </button>
                </div>

                <div className="space-y-4">
                    {branches.map((branch, index) => {
                        const branchTitles = [t('first_branch'), t('second_branch'), t('third_branch'), t('fourth_branch'), t('fifth_branch')];
                        const branchTitle = branchTitles[index] || `${t('branch')} ${index + 1}`;
                        
                        return (
                        <div key={branch.id} className="p-6 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl relative group">
                            {branches.length > 1 && (
                                <button
                                    onClick={() => handleRemoveBranch(branch.id)}
                                    className="absolute top-4 rtl:left-4 ltr:right-4 p-1.5 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            )}
                            <h4 className="text-base font-black text-black dark:text-white mb-5 flex items-center gap-2">
                                <span className="w-2 h-6 bg-cyan-500 rounded-full"></span>
                                {branchTitle}
                            </h4>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-bold text-black dark:text-white mb-1.5">{t('building_number')}</label>
                                    <input
                                        type="text"
                                        value={branch.buildingNumber || ''}
                                        onChange={(e) => handleBranchChange(branch.id, 'buildingNumber', e.target.value)}
                                        className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold text-sm"
                                        placeholder="مثال: 9"
                                    />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-bold text-black dark:text-white mb-1.5">{t('street_name')}</label>
                                    <input
                                        type="text"
                                        value={branch.streetName || ''}
                                        onChange={(e) => handleBranchChange(branch.id, 'streetName', e.target.value)}
                                        className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold text-sm"
                                    />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-bold text-black dark:text-white mb-1.5">{t('area')}</label>
                                    <input
                                        type="text"
                                        value={branch.area || ''}
                                        onChange={(e) => handleBranchChange(branch.id, 'area', e.target.value)}
                                        className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold text-sm"
                                    />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-bold text-black dark:text-white mb-1.5">{t('landmark')}</label>
                                    <input
                                        type="text"
                                        value={branch.landmark || ''}
                                        onChange={(e) => handleBranchChange(branch.id, 'landmark', e.target.value)}
                                        className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold text-sm"
                                    />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-bold text-black dark:text-white mb-1.5">{t('phone_number')}</label>
                                    <input
                                        type="tel"
                                        value={branch.phone || ''}
                                        onChange={(e) => handleBranchChange(branch.id, 'phone', e.target.value)}
                                        className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold text-sm"
                                        dir="ltr"
                                    />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-xs font-bold text-black dark:text-white mb-1.5">{t('phone_number_2')}</label>
                                    <input
                                        type="tel"
                                        value={branch.phone2 || ''}
                                        onChange={(e) => handleBranchChange(branch.id, 'phone2', e.target.value)}
                                        className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold text-sm"
                                        dir="ltr"
                                    />
                                </div>
                            </div>
                        </div>
                    );})}
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('invoice_footer')}</label>
                <input
                    type="text"
                    value={invoiceFooter}
                    onChange={(e) => setInvoiceFooter(e.target.value)}
                    className="w-full bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3.5 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-bold"
                />
            </div>
        </div>

        <div className="flex justify-center pt-8 border-t border-gray-100 dark:border-white/5">
            <Button size="lg" fullWidth className="sm:w-auto" onClick={handleSaveStoreData}>
                حفظ بيانات المتجر
            </Button>
        </div>
    </div>
);
