import { CogIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Button from '../../../components/ui/Button';

export const AppSettingsTab = ({ t, selectedLanguage, setSelectedLanguage, handleSaveAppSettings }) => (
    <div className="animate-fade-in-up space-y-8 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
            <CogIcon className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
            <h2 className="text-2xl font-black text-black dark:text-white flex items-center gap-2">
                {t('app_settings')}
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('date_format')}</label>
                <select className="w-full bg-gray-50 dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all">
                    <option>{t('date_format_1')}</option>
                    <option>{t('date_format_2')}</option>
                    <option>{t('date_format_3')}</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('time_format')}</label>
                <select className="w-full bg-gray-50 dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all">
                    <option>{t('time_format_1')}</option>
                    <option>{t('time_format_2')}</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('currency_symbol')}</label>
                <select className="w-full bg-gray-50 dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all">
                    <option>{t('currency_1')}</option>
                    <option>{t('currency_2')}</option>
                    <option>{t('currency_3')}</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('decimal_places')}</label>
                <select className="w-full bg-gray-50 dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-black dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all">
                    <option>{t('decimal_1')}</option>
                    <option>{t('decimal_2')}</option>
                    <option>{t('decimal_3')}</option>
                </select>
            </div>
            <div className="md:col-span-2">
                <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('app_language')}</label>
                <div dir="ltr" className="flex rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden bg-gray-50 dark:bg-[#0a0f1a]">
                    <button
                        type="button"
                        onClick={() => setSelectedLanguage('ar')}
                        className={clsx(
                            "flex-1 py-3 px-4 font-bold text-sm transition-all",
                            selectedLanguage === 'ar'
                                ? "bg-cyan-600 text-white"
                                : "text-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/5"
                        )}
                    >
                        {t('language_ar')}
                    </button>
                    <div className="w-px bg-gray-200 dark:bg-white/10" />
                    <button
                        type="button"
                        onClick={() => setSelectedLanguage('en')}
                        className={clsx(
                            "flex-1 py-3 px-4 font-bold text-sm transition-all",
                            selectedLanguage === 'en'
                                ? "bg-indigo-600 text-white"
                                : "text-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/5"
                        )}
                    >
                        {t('language_en')}
                    </button>
                </div>
                <p className="text-xs text-black mt-2 font-medium">{t('language_settings_hint')}</p>
            </div>
        </div>

        <div className="flex justify-end pt-6 border-t border-gray-100 dark:border-white/5">
            <Button onClick={handleSaveAppSettings}>
                {t('save_app_settings')}
            </Button>
        </div>
    </div>
);
