export const AboutTab = () => (
    <div className="animate-fade-in-up flex flex-col items-center justify-center py-12">
        <div className="w-full max-w-2xl relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>

            <div className="relative bg-white dark:bg-[#090c15] border border-gray-200 dark:border-white/10 p-12 rounded-3xl shadow-2xl overflow-hidden flex flex-col items-center text-center">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDQwIEwgNDAgNDAgNDAgMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50 dark:opacity-[0.15] invert dark:invert-0 pointer-events-none"></div>

                <div className="w-24 h-24 mb-6 relative group transform transition-transform duration-500 hover:scale-110 relative z-10">
                    <div className="absolute inset-[-20%] bg-gradient-to-r from-cyan-500/0 via-cyan-500/30 to-purple-500/0 blur-xl rounded-full mix-blend-screen animate-[spin_4s_linear_infinite]"></div>
                    <img
                        src="/logo.jpg"
                        alt="GigaByte Logo"
                        className="w-full h-full object-cover rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)] border-2 border-cyan-500/50"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/logo.png';
                        }}
                    />
                </div>

                <h2 className="text-3xl font-black text-black dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-white dark:to-cyan-200 mb-6 drop-shadow-sm tracking-tight relative z-10">
                    GigaByte POS
                </h2>

                <div className="p-6 bg-gray-50/50 dark:bg-cyan-950/20 border border-gray-100 dark:border-cyan-500/20 rounded-2xl relative z-10 backdrop-blur-sm w-full">
                    <p className="text-xl md:text-2xl font-bold text-black dark:text-cyan-50 leading-relaxed drop-shadow-sm">
                        نظام مبيعات و ادارة محلات<br />
                        <span className="text-cyan-600 dark:text-cyan-400 font-black tracking-wide text-2xl md:text-3xl mt-2 inline-block">
                            جيجا بايت
                        </span>
                        <br />للمستلزمات الألكترونية
                    </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10 w-full flex justify-between items-center text-sm font-bold text-black dark:text-white relative z-10">
                    <span>الإصدار 1.0.0</span>
                    <span>كل الحقوق محفوظة &copy; 2026</span>
                </div>
            </div>
        </div>
    </div>
);
