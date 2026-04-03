import { useTranslation } from 'react-i18next';
import useThemeStore from '../store/useThemeStore';
import { SunIcon, MoonIcon, LanguageIcon } from '@heroicons/react/24/outline';

const ThemeLanguageToggle = () => {
    const { i18n } = useTranslation();
    const toggleTheme = useThemeStore((state) => state.toggleTheme);
    const isDark = useThemeStore((state) => state.isDark);

    const toggleLanguage = () => {
        const root = document.getElementById('root');
        const nextLang = i18n.language === 'en' ? 'ar' : 'en';

        // Fade out
        root?.classList.add('lang-transition-out');

        setTimeout(() => {
            window.localStorage.setItem('i18nextLng', nextLang);
            i18n.changeLanguage(nextLang);

            // Fade back in
            root?.classList.remove('lang-transition-out');
        }, 280);
    };

    return (
        <div className="flex gap-2 bg-white/50 dark:bg-black/50 backdrop-blur-md p-1.5 rounded-full border border-gray-200 dark:border-gray-800 shadow-sm">
            <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-black dark:text-white transition-colors"
            >
                {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </button>
            <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-black dark:text-white font-medium transition-colors"
            >
                <LanguageIcon className="w-5 h-5" />
                <span className="text-sm">{i18n.language === 'en' ? 'عربي' : 'EN'}</span>
            </button>
        </div>
    );
};

export default ThemeLanguageToggle;
