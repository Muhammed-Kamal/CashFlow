import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { getDefaultBranches } from '../utils/branches';

export const useSettings = () => {
    const { t, i18n } = useTranslation();
    const [activeTab, setActiveTab] = useState('appSettings');
    const [notification, setNotification] = useState(null);
    const fileInputRef = useRef(null);

    // Store Data State
    const [storeName, setStoreName] = useState(() => localStorage.getItem('store-name') || 'GigaByte');
    const [logoPreview, setLogoPreview] = useState(() => localStorage.getItem('store-logo') || '/logo.png');
    const [branches, setBranches] = useState(() => {
        try {
            const saved = localStorage.getItem('store-branches');
            return saved ? JSON.parse(saved) : getDefaultBranches();
        } catch { return getDefaultBranches(); }
    });
    const [invoiceFooter, setInvoiceFooter] = useState(() => localStorage.getItem('invoice-footer') || 'شكراً لتسوقكم معنا');

    // App Settings State
    const [selectedLanguage, setSelectedLanguage] = useState(i18n.language === 'en' ? 'en' : 'ar');

    // Print Settings State
    const [printSettings, setPrintSettings] = useState(() => {
        try {
            const saved = localStorage.getItem('print-settings');
            return saved ? JSON.parse(saved) : {
                printer: 'default',
                paperSize: '80',
                copies: 1,
                autoPrint: false,
                printLogo: true
            };
        } catch { return { printer: 'default', paperSize: '80', copies: 1, autoPrint: false, printLogo: true }; }
    });

    const [customPrinters, setCustomPrinters] = useState(() => {
        try {
            const saved = localStorage.getItem('custom-printers');
            return saved ? JSON.parse(saved) : [];
        } catch { return []; }
    });

    const [hasUnsavedPrintChanges, setHasUnsavedPrintChanges] = useState(false);

    const showNotification = (msg) => {
        setNotification(msg);
        setTimeout(() => setNotification(null), 3500);
    };

    const handleSaveStoreData = () => {
        localStorage.setItem('store-name', storeName);
        localStorage.setItem('store-branches', JSON.stringify(branches));
        localStorage.setItem('store-logo', logoPreview);
        localStorage.setItem('invoice-footer', invoiceFooter);
        showNotification(t('store_data_saved') || "تم حفظ بيانات المتجر بنجاح");
    };

    const handleSaveAppSettings = () => {
        i18n.changeLanguage(selectedLanguage);
        localStorage.setItem('i18nextLng', selectedLanguage);
        showNotification(t('app_settings_saved'));
    };

    const handleSavePrintSettings = () => {
        localStorage.setItem('print-settings', JSON.stringify(printSettings));
        setHasUnsavedPrintChanges(false);
        showNotification(t('print_settings_saved'));
    };

    const updatePrintSetting = (field, value) => {
        setPrintSettings(prev => ({ ...prev, [field]: value }));
        setHasUnsavedPrintChanges(true);
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setLogoPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleAddBranch = () => {
        const newId = branches.length > 0 ? Math.max(...branches.map(b => b.id)) + 1 : 1;
        setBranches([...branches, { 
            id: newId, 
            buildingNumber: '',
            streetName: '',
            area: '',
            landmark: '',
            phone: '', 
            phone2: '' 
        }]);
    };

    const handleRemoveBranch = (id) => {
        setBranches(branches.filter(b => b.id !== id));
    };

    const handleBranchChange = (id, field, value) => {
        setBranches(branches.map(b => b.id === id ? { ...b, [field]: value } : b));
    };

    const addCustomPrinter = (printer) => {
        const updated = [...customPrinters, printer];
        setCustomPrinters(updated);
        localStorage.setItem('custom-printers', JSON.stringify(updated));
        updatePrintSetting('printer', printer.id);
    };

    const removeCustomPrinter = (idx) => {
        const printer = customPrinters[idx];
        const updated = customPrinters.filter((_, i) => i !== idx);
        setCustomPrinters(updated);
        localStorage.setItem('custom-printers', JSON.stringify(updated));
        if (printSettings.printer === printer.id) {
            updatePrintSetting('printer', 'default');
        }
    };

    return {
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
    };
};
