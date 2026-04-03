import { Link, useLocation } from 'react-router-dom';
import {
    HomeIcon, ShoppingCartIcon, CubeIcon, UsersIcon, UserGroupIcon,
    ChartBarIcon, Cog6ToothIcon, XMarkIcon,
    DocumentChartBarIcon, BuildingStorefrontIcon, ClipboardDocumentListIcon, ArchiveBoxIcon
} from '@heroicons/react/24/outline';
import useUIStore from '../store/useUIStore';
import useAuthStore from '../store/useAuthStore';
import clsx from 'clsx';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Sidebar = () => {
    const location = useLocation();
    const { isSidebarOpen, closeSidebar } = useUIStore();
    const user = useAuthStore((state) => state.user);
    const { t } = useTranslation();

    // Close sidebar on route change for mobile
    useEffect(() => {
        closeSidebar();
    }, [location.pathname, closeSidebar]);

    // Admin Only Links
    const navLinks = [
        { name: t('home'), path: '/home', icon: HomeIcon },
        { name: t('dashboard'), path: '/dashboard', icon: ChartBarIcon },
        { name: t('pos'), path: '/pos', icon: ShoppingCartIcon },
        { name: t('purchases'), path: '/purchases', icon: ClipboardDocumentListIcon, isChild: true },
        { name: t('products'), path: '/products', icon: CubeIcon },
        { name: t('customers'), path: '/customers', icon: UsersIcon },
        { name: t('suppliers'), path: '/suppliers', icon: BuildingStorefrontIcon, isChild: true },
        { name: t('reports'), path: '/reports', icon: DocumentChartBarIcon },
        { name: t('users'), path: '/users', icon: UserGroupIcon },
        { name: t('store_settings'), path: '/store-settings', icon: ArchiveBoxIcon },
        { name: t('settings'), path: '/settings', icon: Cog6ToothIcon },
    ];

    return (
        <>
            {/* Mobile Backdrop */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity"
                    onClick={closeSidebar}
                />
            )}

            <aside className={clsx(
                "w-64 bg-surface-light dark:bg-[#050810] border-gray-200 dark:border-white/5 h-screen flex flex-col fixed top-0 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-50 shadow-[0_0_40px_rgba(0,0,0,0.1)] dark:shadow-[8px_0_40px_rgba(0,0,0,0.5)] rtl:border-l ltr:border-r rtl:right-0 ltr:left-0",
                !isSidebarOpen ? "rtl:translate-x-full ltr:-translate-x-full rtl:md:translate-x-0 ltr:md:translate-x-0" : "translate-x-0"
            )}>
                {/* Header Logo Area */}
                <div className="h-20 flex items-center justify-between px-4 border-b border-gray-100 dark:border-white/5 relative overflow-visible group">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                    {/* Brand: Logo + Name + Signature */}
                    <div className="relative z-10 flex items-center gap-2">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] border-2 border-cyan-50 shrink-0">
                            <img src="/logo.png" alt={t('app_name')} className="w-full h-full object-contain rounded-full" />
                        </div>
                        <h1 className="text-xl font-black text-black dark:text-white leading-tight signature-underline whitespace-nowrap" style={{ fontFamily: "'Tektur', sans-serif", letterSpacing: '0.01em' }}>
                            GigaByte System
                        </h1>
                    </div>

                    <button onClick={closeSidebar} className="md:hidden p-2 -mr-2 text-black hover:text-black dark:hover:text-white transition-colors rounded-lg bg-gray-50 dark:bg-white/5 relative z-10">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2 relative scrollbar-hide">
                    {navLinks.map((link) => {
                        const isActive = location.pathname.startsWith(link.path);
                        const Icon = link.icon;
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={clsx(
                                    "flex items-center gap-3 px-4 py-4 rounded-xl transition-all duration-500 font-bold text-sm relative overflow-hidden group mb-1",
                                    isActive
                                        ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_10px_20px_-5px_rgba(6,182,212,0.4)] scale-[1.02] z-10"
                                        : "text-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/5"
                                )}
                            >
                                {/* Active Link Shiny Effect */}
                                {isActive && (
                                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
                                )}

                                <Icon className={clsx("w-5 h-5 relative z-10 transition-transform duration-300", isActive ? "text-white" : "text-gray-500 dark:text-gray-400 group-hover:text-cyan-500", !isActive && "group-hover:scale-110")} />
                                <span className="relative z-10 tracking-wide">{link.name}</span>

                                {/* Active Indicator Bar */}
                                {isActive && (
                                    <div className="absolute ltr:left-0 rtl:right-0 w-1.5 h-8 bg-white rounded-full mx-1.5 shadow-[0_0_10px_white]"></div>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Section: Profile & Logout */}
                <div className="p-4 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#03050a]">
                    <div className="bg-white dark:bg-[#0a0f1a] rounded-2xl p-4 border border-gray-100 dark:border-white/5 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                                <div className="flex flex-col">
                                    <p className="text-sm font-black text-black dark:text-white truncate">{user?.role === 'Admin' ? t('system_admin') : user?.name || t('user')}</p>
                                </div>
                                {user?.role === 'Admin' && <Cog6ToothIcon className="w-5 h-5 text-black dark:text-white hover:text-cyan-600 dark:hover:text-cyan-500 transition-colors shrink-0 cursor-pointer" />}
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
