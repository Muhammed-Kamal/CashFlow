import React from 'react';
import { useTranslation } from 'react-i18next';

const Home = () => {
    const { t, i18n } = useTranslation();
    const [currentTime, setCurrentTime] = React.useState(new Date());
    const [isLidOpen, setIsLidOpen] = React.useState(false);
    const [isScreenActive, setIsScreenActive] = React.useState(false);

    React.useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        let screenTimer;
        
        // Laptop opening animation sequence
        const openTimer = setTimeout(() => {
            setIsLidOpen(true);
            // Boot screen content after lid is partially open
            screenTimer = setTimeout(() => setIsScreenActive(true), 1000);
        }, 600);

        return () => {
            clearInterval(timer);
            clearTimeout(openTimer);
            clearTimeout(screenTimer);
        };
    }, []);

    const formatDate = (date) => {
        return date.toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    return (
        <div className="space-y-12 fade-in min-h-[calc(100vh-120px)] flex flex-col justify-center py-8">
            {/* Hero Section with Laptop */}
            <div className="bg-white dark:bg-[#050810] border border-gray-100 dark:border-white/5 p-8 sm:p-12 rounded-[3rem] shadow-sm flex flex-col lg:flex-row justify-center items-center gap-12 lg:gap-24 bg-gradient-to-br from-white via-blue-50/10 to-indigo-50/20 dark:from-[#0a0f1a] dark:to-[#050810] relative overflow-hidden group min-h-[520px]">
                {/* Dynamic Background Effects */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full -mr-48 -mt-48 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full -ml-48 -mb-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
                
                <div className="relative z-10 text-center lg:text-left rtl:lg:text-right flex-1 max-w-xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-6xl 2xl:text-7xl font-black text-black dark:text-white mb-6 tracking-normal leading-[1.75] md:leading-[1.65] rtl:[word-spacing:0.2em] drop-shadow-sm">
                        {t('welcome_message')}
                    </h1>
                    <div className="h-2 w-32 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mx-auto lg:mx-0"></div>
                </div>

                {/* Animated 3D Laptop */}
                <div className="relative z-20 flex flex-col items-center perspective-[3000px] py-12 lg:py-16 translate-y-28">
                    <div 
                        className="relative transform-gpu transition-all duration-1000 rotate-x-[12deg] rotate-y-[-25deg] group-hover:rotate-y-[-15deg] scale-100 lg:scale-[1.4] group-hover:scale-[1.45] active:scale-110"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        {/* MacBook Lid - ANIMATED */}
                        <div 
                            className="relative w-[280px] h-[185px] sm:w-[320px] sm:h-[210px] bg-[#0f172a] dark:bg-[#e2e8f0] rounded-t-2xl border-x-[4px] border-t-[4px] border-[#1e293b] dark:border-white p-1 shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden origin-bottom transition-transform duration-[1800ms] ease-out-back"
                            style={{ 
                                transform: isLidOpen ? 'rotateX(-8deg)' : 'rotateX(-95deg)',
                                transformStyle: 'preserve-3d',
                                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                        >
                            {/* Inner Screen Surface */}
                            <div className="w-full h-full bg-white dark:bg-[#020617] rounded-t-lg relative flex flex-col items-center justify-center p-6 border border-gray-100 dark:border-white/5 overflow-hidden">

                                
                                <div className={`relative z-10 flex flex-col items-center transition-all duration-1000 transform ${isScreenActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4'}`} dir="ltr">
                                    {/* Time */}
                                    <div
                                        className="text-5xl sm:text-6xl font-black tracking-tight mb-2 text-black dark:text-white"
                                        style={{ fontFamily: "'Tektur', sans-serif" }}
                                    >
                                        {currentTime.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit' }).split(' ')[0]}
                                    </div>

                                    {/* AM/PM */}
                                    <div
                                        className="text-base sm:text-lg font-black tracking-[0.3em] mb-4 text-black dark:text-white uppercase"
                                        style={{ fontFamily: "'Tektur', sans-serif" }}
                                    >
                                        {currentTime.toLocaleTimeString('en-US', { hour12: true }).split(' ')[1]}
                                    </div>

                                    {/* Separator */}
                                    <div className="w-2/3 h-px bg-black/20 dark:bg-white/20 mb-4"></div>

                                    {/* Date */}
                                    <div
                                        className="text-black dark:text-white font-black text-[10px] sm:text-xs tracking-wider text-center"
                                        style={{ fontFamily: "'Tektur', sans-serif" }}
                                    >
                                        {formatDate(currentTime)}
                                    </div>
                                </div>

                            </div>
                            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-500/10 dark:bg-blue-500/20 shadow-[0_0_10px_rgba(0,0,0,0.1)] dark:shadow-[0_0_10px_cyan]"></div>
                        </div>

                        {/* Laptop Body (Base) */}
                        <div 
                            className="relative w-[280px] h-[200px] sm:w-[320px] sm:h-[230px] -mt-1"
                            style={{ 
                                transform: 'rotateX(82deg)',
                                transformOrigin: 'top',
                                transformStyle: 'preserve-3d'
                            }}
                        >
                            <div className="absolute inset-0 bg-[#1e293b] dark:bg-[#e2e8f0] rounded-xl border-x-[2px] border-b-[12px] border-[#0f172a] dark:border-white shadow-[0_45px_100px_rgba(0,0,0,0.5)]">
                                <div className="absolute top-4 left-6 right-6 bottom-12 bg-black/40 dark:bg-[#cbd5e1] rounded-lg p-2 grid grid-cols-10 grid-rows-5 gap-0.5 opacity-90 border border-white/5 dark:border-white/20">
                                    {Array.from({ length: 50 }).map((_, i) => (
                                        <div key={i} className="bg-[#0f172a] dark:bg-gray-300 rounded-[1px] shadow-sm"></div>
                                    ))}
                                </div>
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-6 sm:w-28 sm:h-8 bg-[#0f172a] dark:bg-gray-200 rounded-lg shadow-inner border border-white/5 dark:border-white/30"></div>
                            </div>
                        </div>

                        {/* Professional Floor Shadow */}
                        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[350px] h-24 bg-black/40 blur-[50px] rounded-[100%] z-[-1] transform scale-y-[0.3]"></div>
                        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[280px] h-12 bg-black/60 blur-[25px] rounded-[100%] z-[-1] transform scale-y-[0.2]"></div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Home;
