import useThemeStore from '../store/useThemeStore';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const AuthLayout = ({ children }) => {
    const toggleTheme = useThemeStore((state) => state.toggleTheme);
    const isDark = useThemeStore((state) => state.isDark);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black transition-colors duration-700 p-4 font-sans relative overflow-hidden">

            {/* Tech Grid Background */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDQwIEwgNDAgNDAgNDAgMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-10 dark:opacity-40 invert dark:invert-0 transition-opacity duration-700"></div>

            {/* Glowing Accent Orbs (RGB/Gaming Vibe) */}
            <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-cyan-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>

            {/* Theme Toggle Top Left in RTL */}
            <div className="absolute top-6 left-6 z-50">
                <button
                    onClick={toggleTheme}
                    className="p-3 rounded-lg bg-white/80 dark:bg-[#111827]/80 backdrop-blur-md border border-gray-200 dark:border-[#374151] shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(0,0,0,0.5)] text-black dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                    {isDark ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
                </button>
            </div>

            {/* Computer Shop / Hardware Login Box */}
            <div className="w-full max-w-md relative z-10 group animate-fade-in-up">
                {/* Neon Border Glow */}
                <div className="absolute -inset-[2px] bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-2xl opacity-75 group-hover:opacity-100 transition duration-500 blur-sm"></div>

                {/* Main Hardware Panel */}
                <div className="relative bg-white dark:bg-[#090c15] rounded-2xl border border-gray-200 dark:border-white/10 flex flex-col overflow-hidden shadow-2xl transition-colors duration-700">
                    {/* Top edge metallic highlight */}
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500"></div>

                    <div className="px-8 py-10 sm:px-10 sm:py-12 relative">
                        {/* Decorative hardware lines */}
                        <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-gray-200 dark:border-white/5 opacity-50 rounded-tr-2xl pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-gray-200 dark:border-white/5 opacity-50 rounded-bl-2xl pointer-events-none"></div>

                        {children}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AuthLayout;
