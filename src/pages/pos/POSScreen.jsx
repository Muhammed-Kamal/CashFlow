import React from 'react';
import { useTranslation } from 'react-i18next';

const POSScreen = () => {
    const { t } = useTranslation();
    return (
        <div className="h-[calc(100vh-7.5rem)] flex flex-col lg:flex-row gap-6">
            {/* Right Area - Cart (Because RTL overrides physical left/right) */}
            <div className="w-full lg:w-[400px] shrink-0 bg-surface-light dark:bg-surface-dark rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden order-2 lg:order-1 h-[600px] lg:h-full">
                <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-black text-black dark:text-white">{t('shopping_cart')}</h2>
                        <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-xs font-bold">0 {t('products')}</span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center justify-center text-center px-8">
                    <div className="w-24 h-24 mb-4 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-300 dark:text-black">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                    </div>
                    <span className="text-black font-bold mb-2">{t('empty_cart')}</span>
                    <p className="text-sm text-black">{t('cart_instruction')}</p>
                </div>

                <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-black">
                    <div className="flex justify-between mb-4 text-sm font-bold text-black dark:text-white">
                        <span>{t('total_amount_label')}</span>
                        <span className="text-xl text-black dark:text-white">0.00</span>
                    </div>
                    <button className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:bg-blue-600 transition-all active:scale-[0.98]">
                        {t('pay_and_print')}
                    </button>
                </div>
            </div>

            {/* Left Area - Products & Search */}
            <div className="flex-1 flex flex-col gap-4 order-1 lg:order-2 h-[800px] lg:h-full min-w-0">
                {/* Search Header */}
                <div className="flex gap-3">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder={t('search_products_placeholder')}
                            className="w-full pl-4 pr-12 py-3.5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark focus:ring-2 focus:ring-primary outline-none text-black dark:text-white font-bold transition-all shadow-sm placeholder-gray-400"
                        />
                        <svg className="w-5 h-5 absolute right-4 top-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <button className="px-6 py-3.5 bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-800 rounded-2xl font-bold shadow-sm hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors text-black dark:text-white flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>
                        <span className="hidden sm:block">{t('categories_title')}</span>
                    </button>
                </div>

                {/* Products Grid */}
                <div className="flex-1 min-h-0 bg-surface-light dark:bg-surface-dark rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 sm:p-6 overflow-y-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4 pb-12">
                        {/* Mock Product Cards */}
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
                            <div key={i} className="aspect-square rounded-2xl border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center p-4 cursor-pointer hover:border-primary hover:shadow-md hover:-translate-y-1 transition-all bg-white dark:bg-black group">
                                <div className="w-14 h-14 bg-blue-50 dark:bg-gray-900 rounded-full mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                                </div>
                                <span className="text-sm font-bold text-center leading-tight text-black dark:text-white">{t('single_product')} {i}</span>
                                <span className="text-xs bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-2 py-1 rounded-md font-bold mt-2">12.99</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default POSScreen;
