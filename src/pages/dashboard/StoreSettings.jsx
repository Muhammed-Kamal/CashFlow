import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import useProductsStore from '../../store/useProductsStore';

const StoreSettings = () => {
    const { t } = useTranslation();
    const { products, categories, lowStockThreshold, setLowStockThreshold } = useProductsStore();
    const [thresholdInput, setThresholdInput] = useState(lowStockThreshold);
    const [savedMessage, setSavedMessage] = useState(false);

    const handleSave = () => {
        setLowStockThreshold(Number(thresholdInput));
        setSavedMessage(true);
        setTimeout(() => setSavedMessage(false), 3000);
    };

    return (
        <div className="space-y-8 fade-in">
            <h1 className="text-3xl font-black text-black dark:text-white tracking-tight">{t('store_settings')}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Statistics Card */}
                <div className="bg-white dark:bg-[#0a0f1a] p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 space-y-6">
                    <h2 className="text-xl font-bold text-black dark:text-white">{t('inventory_overview')}</h2>
                    <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-white/5">
                        <span className="text-gray-600 dark:text-gray-400 font-medium">{t('products_count')}</span>
                        <span className="text-2xl font-black text-blue-600 dark:text-blue-400">{products.length}</span>
                    </div>
                    <div className="flex justify-between items-center py-4">
                        <span className="text-gray-600 dark:text-gray-400 font-medium">{t('total_categories')}</span>
                        <span className="text-2xl font-black text-purple-600 dark:text-purple-400">{categories.length}</span>
                    </div>
                </div>

                {/* Threshold Setting Card */}
                <div className="bg-white dark:bg-[#0a0f1a] p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 space-y-6">
                    <h2 className="text-xl font-bold text-black dark:text-white">{t('set_threshold')}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('threshold_description')}</p>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-black dark:text-white">{t('threshold_value')}</label>
                        <input
                            type="number"
                            min="0"
                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            value={thresholdInput}
                            onChange={(e) => setThresholdInput(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={handleSave}
                        className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-3 rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300"
                    >
                        {t('save_settings')}
                    </button>

                    {savedMessage && (
                        <p className="text-center text-emerald-500 font-bold mt-2 animate-bounce">{t('settings_saved')}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StoreSettings;
