import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import useUsersStore from '../store/useUsersStore';
import AuthLayout from '../layout/AuthLayout';
import { ShieldCheckIcon, CreditCardIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { getBranches, getBranchLabel, getDefaultBranchId } from '../utils/branches';

const Login = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { login, isAuthenticated, user } = useAuthStore();
    const authenticateUser = useUsersStore((state) => state.authenticateUser);

    const availableBranches = getBranches();

    // Redirect if already logged in
    useEffect(() => {
        if (isAuthenticated) {
            navigate(user?.role === 'Admin' ? '/home' : '/pos', { replace: true });
        }
    }, [isAuthenticated, navigate, user]);

    const [loginType, setLoginType] = useState('admin'); // 'admin' or 'cashier'
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [branchId, setBranchId] = useState(() => getDefaultBranchId() || '1');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        setTimeout(() => {
            const result = authenticateUser(username, password, loginType);

            if (!result) {
                setError('بيانات الدخول غير صحيحة. يرجى التأكد والمحاولة مرة أخرى.');
            } else if (result.error === 'no_admin_access') {
                setError('هذا المستخدم ليس لديه صلاحيات مدير النظام.');
            } else if (result.error === 'no_cashier_access') {
                setError('هذا المستخدم مدير نظام — يرجى تسجيل الدخول من تبويب مدير النظام.');
            } else {
                const normalizedRole = result.role === 'admin' ? 'Admin' : 'Cashier';
                login({
                    id: result.id,
                    name: result.name,
                    role: normalizedRole,
                    permissions: result.permissions,
                    branchId,
                });
                setIsExiting(true);
                setTimeout(() => {
                    navigate(result.role === 'admin' ? '/home' : '/pos');
                }, 700);
            }
            setIsLoading(false);
        }, 800);
    };

    const handleTypeSwitch = (type) => {
        setLoginType(type);
        setUsername('');
        setPassword('');
        setError('');
    };

    return (
        <div className={`transition-all duration-700 ease-in-out ${isExiting ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}`}>
            <AuthLayout>
                <div className="text-center mb-8 relative group cursor-default">
                    {/* Premium Logo Container */}
                    <div className="inline-flex items-center justify-center w-40 h-40 mb-4 relative z-10 transition-transform duration-700 ease-out group-hover:scale-110">
                        {/* Rotating glowing backlight behind logo */}
                        <div className="absolute inset-[-20%] bg-gradient-to-r from-cyan-500/0 via-cyan-500/30 to-purple-500/0 blur-2xl rounded-full mix-blend-screen animate-[spin_4s_linear_infinite] opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <div className="absolute inset-0 bg-cyan-500/10 blur-xl rounded-full mix-blend-screen animate-pulse"></div>

                        <img
                            src="/logo.jpg"
                            alt="GigaByte Logo"
                            className="w-full h-full object-cover rounded-full mix-blend-screen opacity-90 transition-all duration-500 relative z-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.4)] group-hover:drop-shadow-[0_0_15px_rgba(6,182,212,0.8)] [mask-image:radial-gradient(circle_at_center,black_45%,transparent_50%)]"
                            onError={(e) => {
                                e.target.onerror = null;
                                if (!e.target.src.endsWith('.png')) {
                                    e.target.src = '/logo.png';
                                } else {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }
                            }}
                        />
                        <div className="hidden w-20 h-20 rounded-2xl bg-[#0f172a] border border-cyan-500/30 items-center justify-center relative z-10 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                            <span className="text-4xl font-black text-cyan-400">GB</span>
                        </div>
                    </div>
                    <div className="relative mb-8 pt-2">
                        <div className="signature-underline inline-block group-hover:scale-[1.02] transition-transform duration-500">
                            <h1 className="text-3xl sm:text-4xl font-black text-black dark:text-white prestige-tech">
                                GigaByte System
                            </h1>
                        </div>
                    </div>
                </div>

                {/* Login Type Tabs - always LTR order so Admin is left, Cashier is right */}
                <div dir="ltr" className="flex bg-gray-100 dark:bg-[#0a0f1a] rounded-xl mb-8 border border-gray-200 dark:border-white/5 shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] overflow-hidden transition-colors duration-700">
                    <button
                        onClick={() => handleTypeSwitch('admin')}
                        className={clsx(
                            "flex-1 py-4 px-4 font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 relative group border-b-2 hover:bg-gray-200/50 dark:hover:bg-white/5",
                            loginType === 'admin'
                                ? "text-cyan-600 dark:text-cyan-400 border-cyan-500 bg-cyan-50 dark:bg-cyan-950/20 shadow-[0_4px_15px_-3px_rgba(6,182,212,0.3)]"
                                : "text-gray-500 dark:text-gray-500 border-transparent hover:text-gray-800 dark:hover:text-gray-300 opacity-60 hover:opacity-100"
                        )}
                    >
                        <ShieldCheckIcon className={clsx("w-5 h-5 flex-shrink-0 transition-transform duration-300", loginType === 'admin' && "scale-110 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]")} />
                        <span className="relative z-10 tracking-wider">{t('system_admin_login')}</span>
                        {/* Active Glow from bottom */}
                        <div className={clsx("absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-cyan-500/20 to-transparent pointer-events-none transition-opacity duration-300", loginType === 'admin' ? "opacity-100" : "opacity-0")}></div>
                    </button>

                    <div className="w-px bg-gray-200 dark:bg-white/5 my-2"></div>

                    <button
                        onClick={() => handleTypeSwitch('cashier')}
                        className={clsx(
                            "flex-1 py-4 px-4 font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 relative group border-b-2 hover:bg-gray-200/50 dark:hover:bg-white/5",
                            loginType === 'cashier'
                                ? "text-indigo-600 dark:text-indigo-400 border-indigo-500 bg-indigo-50 dark:bg-indigo-950/20 shadow-[0_4px_15px_-3px_rgba(99,102,241,0.3)]"
                                : "text-gray-500 dark:text-gray-500 border-transparent hover:text-gray-800 dark:hover:text-gray-300 opacity-60 hover:opacity-100"
                        )}
                    >
                        <CreditCardIcon className={clsx("w-5 h-5 flex-shrink-0 transition-transform duration-300", loginType === 'cashier' && "scale-110 drop-shadow-[0_0_8px_rgba(99,102,241,0.8)]")} />
                        <span className="relative z-10 tracking-wider">{t('cashier_login')}</span>
                        {/* Active Glow from bottom */}
                        <div className={clsx("absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-indigo-500/20 to-transparent pointer-events-none transition-opacity duration-300", loginType === 'cashier' ? "opacity-100" : "opacity-0")}></div>
                    </button>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">

                    {error && (
                        <div className="p-3 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-xl text-red-600 dark:text-red-400 text-sm font-bold text-center">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-bold text-black dark:text-white mb-2 tracking-wide text-right">
                            {t('username')}
                        </label>
                        <div className="relative group">
                            <input
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3.5 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#050810] text-black dark:text-white focus:bg-white dark:focus:bg-[#0a0f1a] focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all duration-300 outline-none font-medium font-mono shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]"
                                dir="ltr"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-black dark:text-white mb-2 tracking-wide text-right">
                            {t('password')}
                        </label>
                        <div className="relative group">
                            {/* Show/Hide toggle on the right */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center text-black hover:text-cyan-400 transition-colors"
                                tabIndex={-1}
                            >
                                {showPassword
                                    ? <EyeSlashIcon className="h-5 w-5" />
                                    : <EyeIcon className="h-5 w-5" />}
                            </button>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-4 pr-12 py-3.5 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#050810] text-black dark:text-white focus:bg-white dark:focus:bg-[#0a0f1a] focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all duration-300 outline-none font-medium font-sans shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] tracking-widest"
                                dir="ltr"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-black dark:text-white mb-2 tracking-wide text-right">
                            {t('branch')}
                        </label>
                        <div className="relative group">
                            <select
                                value={branchId}
                                onChange={(e) => setBranchId(e.target.value)}
                                className="w-full px-4 py-3.5 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#050810] text-black dark:text-white focus:bg-white dark:focus:bg-[#0a0f1a] focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all duration-300 outline-none font-bold shadow-inner dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] appearance-none cursor-pointer"
                                dir="rtl"
                            >
                                {availableBranches.map((branch, index) => (
                                    <option key={branch.id} value={String(branch.id)}>
                                        {getBranchLabel(branch, t, index)}
                                    </option>
                                ))}
                            </select>
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-black">
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full relative flex justify-center items-center py-4 rounded-lg text-base font-bold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden"
                        >
                            {/* Button Shine Effect */}
                            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>

                            {isLoading ? (
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <span className="relative z-10 flex items-center gap-2">
                                    {t('login_button')}
                                    <svg className="w-5 h-5 group-hover:rtl:-translate-x-1 group-hover:ltr:translate-x-1 transition-transform rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
                                </span>
                            )}
                        </button>
                    </div>
                </form>
            </AuthLayout>
        </div>
    );
};

export default Login;
