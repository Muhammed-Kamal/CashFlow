import { useState } from 'react';
import useThemeStore from '../store/useThemeStore';
import useUIStore from '../store/useUIStore';
import useAuthStore from '../store/useAuthStore';
import { SunIcon, MoonIcon, ArrowRightOnRectangleIcon, Bars3Icon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Header = ({ isCashier }) => {
    const { t } = useTranslation();
    const toggleTheme = useThemeStore((state) => state.toggleTheme);
    const isDark = useThemeStore((state) => state.isDark);
    const toggleSidebar = useUIStore((state) => state.toggleSidebar);
    const logout = useAuthStore((state) => state.logout);
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = () => {
        setIsLoggingOut(true);
        setTimeout(() => {
            logout();
            navigate('/login');
        }, 700);
    };

    return (
        <>
            {/* Logout Transition Overlay */}
            {isLoggingOut && (
                <div className="fixed inset-0 z-[200] bg-background-light dark:bg-background-dark transition-opacity duration-700 animate-[fadeIn_0.7s_ease-in-out_both]" />
            )}
            <header className={clsx(
                "h-16 bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 sm:px-6 fixed top-0 transition-all duration-300 shadow-sm z-30 w-full",
                !isCashier && "rtl:md:pr-64 ltr:md:pl-64 rtl:right-0 ltr:left-0"
            )}>
                {/* Left side (Mobile Menu Toggle & Title) */}
                <div className="flex items-center gap-4">
                    {!isCashier && (
                        <button
                            onClick={toggleSidebar}
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-black dark:text-white transition-colors"
                        >
                            <Bars3Icon className="w-6 h-6" />
                        </button>
                    )}
                    <div className="font-bold text-black dark:text-white hidden sm:flex items-center gap-2 text-sm">
                        {user?.role !== 'Admin' && (
                            <span>{user?.name || t('user')}</span>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 p-2 px-3 sm:px-4 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-500 font-bold text-sm transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
                        title={t('logout')}
                    >
                        <ArrowRightOnRectangleIcon className="w-5 h-5" />
                        <span className="hidden sm:block">{t('logout')}</span>
                    </button>

                    {/* System Status Online Badge */}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 dark:border-emerald-500/20 backdrop-blur-sm shadow-sm transition-all duration-500 hover:scale-105">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                        <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                            {t('system_online').includes(':') ? t('system_online').split(':')[1].trim() : t('system_online')}
                        </span>
                    </div>

                    <div className="h-6 w-px bg-gray-200 dark:bg-gray-800 mx-1"></div>

                    <button
                        onClick={toggleTheme}
                        className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-black dark:text-white transition-all shadow-sm border border-gray-100 dark:border-gray-800"
                        title="تبديل المظهر"
                    >
                        {isDark ? <SunIcon className="w-5 h-5 text-yellow-400" /> : <MoonIcon className="w-5 h-5" />}
                    </button>
                </div>
            </header>
        </>
    );
};

export default Header;
