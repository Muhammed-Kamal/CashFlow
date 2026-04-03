import { useState } from 'react';
import { PrinterIcon, CheckCircleIcon, ArrowPathIcon, PlusIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Button from '../../../components/ui/Button';

export const PrintSettingsTab = ({ 
    t, i18n, 
    printSettings, updatePrintSetting, 
    customPrinters, addCustomPrinter,
    hasUnsavedPrintChanges,
    handleSavePrintSettings,
    showNotification,
    onShowPreview
}) => {
    const [showAddPrinter, setShowAddPrinter] = useState(false);
    const [newPrinter, setNewPrinter] = useState({ name: '', type: 'USB', ip: '' });

    const getSavedPrinterLabel = () => {
        const id = printSettings.printer || 'default';
        if (id === 'default') return i18n.language === 'ar' ? 'الطابعة الافتراضية' : 'Default Printer';
        const builtIn = { 'POS-80-USB': 'POS-80 (USB)', 'EPSON-TM20': 'EPSON TM-T20 (Network)', 'XPRINTER-58': 'XPrinter 58mm (Bluetooth)' };
        if (builtIn[id]) return builtIn[id];
        const found = customPrinters.find(p => p.id === id);
        return found ? `${found.name} (${found.type})` : id;
    };

    return (
        <div className="animate-fade-in-up space-y-8 max-w-4xl">
            <div className="flex items-center gap-3 mb-8">
                <PrinterIcon className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
                <h2 className="text-2xl font-black text-black dark:text-white">
                    {t('print_settings_title')}
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10">
                    <label className="block text-sm font-bold text-black dark:text-white mb-3">{t('select_printer')}</label>
                    <select
                        value={printSettings.printer}
                        onChange={(e) => updatePrintSetting('printer', e.target.value)}
                        className="w-full bg-white dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all font-medium"
                    >
                        <option value="default">{t('default_printer')}</option>
                        <option value="POS-80-USB">POS-80 (USB)</option>
                        <option value="EPSON-TM20">EPSON TM-T20 (Network)</option>
                        <option value="XPRINTER-58">XPrinter 58mm (Bluetooth)</option>
                        {customPrinters.map((p, idx) => (
                            <option key={`custom-${idx}`} value={p.id}>{p.name} ({p.type})</option>
                        ))}
                    </select>

                    <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg border border-emerald-200 dark:border-emerald-800/50">
                            <CheckCircleIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                                {i18n.language === 'ar' ? 'الطابعة النشطة:' : 'Active:'} {getSavedPrinterLabel()}
                            </span>
                        </div>
                        {hasUnsavedPrintChanges && (
                            <div className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-100 dark:bg-amber-900/30 rounded-lg border border-amber-200 dark:border-amber-800/50 animate-pulse">
                                <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                                    {i18n.language === 'ar' ? '⚠ غير محفوظ' : '⚠ Unsaved'}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-3 mt-3">
                        <button onClick={() => showNotification(t('refresh_printers'))} className="flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400 transition-colors hover:text-cyan-500">
                            <ArrowPathIcon className="w-4 h-4" /> {t('refresh_printers')}
                        </button>
                        <span className="text-gray-300 dark:text-black">|</span>
                        <button onClick={() => setShowAddPrinter(!showAddPrinter)} className="flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 transition-colors hover:text-emerald-500">
                            <PlusIcon className="w-4 h-4" /> {i18n.language === 'ar' ? 'إضافة طابعة' : 'Add Printer'}
                        </button>
                    </div>

                    {showAddPrinter && (
                        <div className="mt-4 p-4 bg-white dark:bg-[#0a0f1a] rounded-xl border border-gray-200 dark:border-white/10 space-y-3">
                            <input
                                type="text"
                                value={newPrinter.name}
                                onChange={(e) => setNewPrinter({ ...newPrinter, name: e.target.value })}
                                placeholder={i18n.language === 'ar' ? 'اسم الطابعة' : 'Printer Name'}
                                className="w-full bg-gray-50 dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-black dark:text-white"
                            />
                            <div className="grid grid-cols-2 gap-3">
                                <select
                                    value={newPrinter.type}
                                    onChange={(e) => setNewPrinter({ ...newPrinter, type: e.target.value })}
                                    className="bg-gray-50 dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-black dark:text-white"
                                >
                                    <option value="USB">USB</option>
                                    <option value="Network">Network</option>
                                    <option value="Bluetooth">Bluetooth</option>
                                </select>
                                <input
                                    type="text"
                                    value={newPrinter.ip}
                                    onChange={(e) => setNewPrinter({ ...newPrinter, ip: e.target.value })}
                                    placeholder="Port / IP"
                                    className="bg-gray-50 dark:bg-[#050810] border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-black dark:text-white"
                                />
                            </div>
                            <Button fullWidth onClick={() => {
                                if (!newPrinter.name) return;
                                addCustomPrinter({ ...newPrinter, id: `custom-${Date.now()}` });
                                setShowAddPrinter(false);
                                setNewPrinter({ name: '', type: 'USB', ip: '' });
                                showNotification(i18n.language === 'ar' ? 'تم إضافة الطابعة بنجاح' : 'Printer added successfully');
                            }}>إضافة</Button>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10">
                    <label className="block text-sm font-bold text-black dark:text-white mb-3">{t('paper_size')}</label>
                    <div className="grid grid-cols-2 gap-3">
                        {['58', '80'].map(size => (
                            <button
                                key={size}
                                onClick={() => updatePrintSetting('paperSize', size)}
                                className={clsx(
                                    "py-6 rounded-xl border-2 font-bold transition-all text-lg",
                                    printSettings.paperSize === size 
                                        ? "border-cyan-500 bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-cyan-500/20" 
                                        : "border-gray-200 dark:border-white/10 text-black hover:border-cyan-400"
                                )}
                            >
                                {size}mm
                            </button>
                        ))}
                    </div>
                </div>

                <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10">
                    <label className="block text-sm font-bold text-black dark:text-white mb-3">{t('print_copies')}</label>
                    <div className="grid grid-cols-1 gap-3">
                        {[1, 2, 3].map(count => (
                            <button
                                key={count}
                                onClick={() => updatePrintSetting('copies', count)}
                                className={clsx(
                                    "p-4 rounded-xl border-2 text-sm font-bold transition-all text-right flex items-center gap-3",
                                    printSettings.copies === count 
                                        ? "border-cyan-500 bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-cyan-500/20" 
                                        : "border-gray-200 dark:border-white/10 text-black hover:border-cyan-400"
                                )}
                            >
                                <div className={clsx('w-4 h-4 rounded-full border-2', printSettings.copies === count ? 'border-white bg-white' : 'border-gray-300')} />
                                {count === 1 ? t('one_copy') : count === 2 ? t('two_copies') : t('three_copies')}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-100 dark:border-white/5">
                <Button fullWidth size="lg" onClick={handleSavePrintSettings} icon={CheckCircleIcon}>
                    {t('save_print_settings')}
                </Button>
                <Button variant="success" fullWidth size="lg" onClick={onShowPreview} icon={PrinterIcon}>
                    {t('test_print')}
                </Button>
            </div>
        </div>
    );
};
