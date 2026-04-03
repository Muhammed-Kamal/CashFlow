import { useState } from 'react';
import clsx from 'clsx';
import { 
    CogIcon, 
    BuildingStorefrontIcon, 
    DocumentTextIcon, 
    QrCodeIcon, 
    ArrowDownOnSquareStackIcon, 
    InformationCircleIcon, 
    CheckCircleIcon 
} from '@heroicons/react/24/outline';
import { useSettings } from '../../hooks/useSettings';

// Sub-components
import { AppSettingsTab } from './settings/AppSettingsTab';
import { StoreDataTab } from './settings/StoreDataTab';
import { PrintSettingsTab } from './settings/PrintSettingsTab';
import { AboutTab } from './settings/AboutTab';
import { TestPrintModal } from './settings/TestPrintModal';

const Settings = () => {
    const {
        activeTab, setActiveTab,
        notification, showNotification,
        fileInputRef,
        storeName, setStoreName,
        logoPreview, handleLogoChange,
        branches, handleAddBranch, handleRemoveBranch, handleBranchChange,
        invoiceFooter, setInvoiceFooter,
        selectedLanguage, setSelectedLanguage,
        printSettings, updatePrintSetting,
        customPrinters, addCustomPrinter, removeCustomPrinter,
        hasUnsavedPrintChanges,
        handleSaveStoreData,
        handleSaveAppSettings,
        handleSavePrintSettings,
        t, i18n
    } = useSettings();

    const [showTestPreview, setShowTestPreview] = useState(false);

    const tabs = [
        { id: 'appSettings', name: t('app_settings'), icon: CogIcon },
        { id: 'storeData', name: t('store_data'), icon: BuildingStorefrontIcon },
        { id: 'printInvoices', name: t('print_invoices'), icon: DocumentTextIcon },
        { id: 'printBarcode', name: t('print_barcode'), icon: QrCodeIcon },
        { id: 'backup', name: t('backup'), icon: ArrowDownOnSquareStackIcon },
        { id: 'about', name: t('about_app'), icon: InformationCircleIcon },
    ];

    return (
        <div className="space-y-6 fade-in h-full relative">
            {/* Notification Toast */}
            {notification && (
                <div className="fixed bottom-10 right-6 rtl:right-auto rtl:left-6 z-[100] animate-fade-in-up">
                    <div className="bg-emerald-500 text-white px-6 py-3.5 rounded-2xl shadow-[0_8px_30px_rgba(16,185,129,0.4)] font-bold text-sm flex items-center gap-3 border border-emerald-400">
                        <CheckCircleIcon className="w-6 h-6" />
                        <span>{notification}</span>
                    </div>
                </div>
            )}

            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black text-black dark:text-white tracking-tight">{t('system_settings')}</h1>
            </div>

            {/* Horizontal Tabs List */}
            <div className="flex gap-2 bg-gray-100/50 dark:bg-white/5 p-1.5 rounded-2xl overflow-x-auto scrollbar-hide border border-gray-200 dark:border-white/5">
                {tabs.map(tab => {
                    const isActive = activeTab === tab.id;
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all duration-300",
                                isActive
                                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20"
                                    : "text-black hover:text-black dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5"
                            )}
                        >
                            <Icon className={clsx("w-5 h-5", isActive ? "text-white" : "text-black")} />
                            {tab.name}
                        </button>
                    );
                })}
            </div>

            {/* Tab Content Area */}
            <div key={activeTab} className="bg-white dark:bg-[#050810] border border-gray-200 dark:border-white/5 rounded-3xl p-6 md:p-10 shadow-sm mt-6 animate-[fadeInUp_0.4s_ease-out_both]">
                {activeTab === 'appSettings' && (
                    <AppSettingsTab 
                        t={t} 
                        selectedLanguage={selectedLanguage} 
                        setSelectedLanguage={setSelectedLanguage} 
                        handleSaveAppSettings={handleSaveAppSettings} 
                    />
                )}

                {activeTab === 'storeData' && (
                    <StoreDataTab 
                        t={t}
                        storeName={storeName} setStoreName={setStoreName}
                        logoPreview={logoPreview} handleLogoChange={handleLogoChange}
                        fileInputRef={fileInputRef}
                        branches={branches} 
                        handleAddBranch={handleAddBranch} 
                        handleRemoveBranch={handleRemoveBranch} 
                        handleBranchChange={handleBranchChange}
                        invoiceFooter={invoiceFooter} setInvoiceFooter={setInvoiceFooter}
                        handleSaveStoreData={handleSaveStoreData}
                    />
                )}

                {activeTab === 'printInvoices' && (
                    <PrintSettingsTab 
                        t={t} i18n={i18n}
                        printSettings={printSettings} updatePrintSetting={updatePrintSetting}
                        customPrinters={customPrinters} 
                        addCustomPrinter={addCustomPrinter} 
                        removeCustomPrinter={removeCustomPrinter}
                        hasUnsavedPrintChanges={hasUnsavedPrintChanges}
                        handleSavePrintSettings={handleSavePrintSettings}
                        showNotification={showNotification}
                        onShowPreview={() => setShowTestPreview(true)}
                    />
                )}

                {activeTab === 'about' && <AboutTab />}

                {['printBarcode', 'backup'].includes(activeTab) && (
                    <div className="animate-fade-in-up py-16 text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-[#0a0f1a] mb-6 border border-gray-200 dark:border-white/5">
                            <CogIcon className="w-10 h-10 text-black" />
                        </div>
                        <h3 className="text-xl font-bold text-black dark:text-white mb-2">{t('coming_soon')}</h3>
                        <p className="text-black">{t('feature_development_hint')}</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <TestPrintModal 
                isOpen={showTestPreview}
                onClose={() => setShowTestPreview(false)}
                t={t} i18n={i18n}
                printSettings={printSettings}
                invoiceFooter={invoiceFooter}
                branches={branches}
                showNotification={showNotification}
            />
        </div>
    );
};

export default Settings;
