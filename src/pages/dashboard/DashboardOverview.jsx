import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ExclamationTriangleIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';
import useProductsStore from '../../store/useProductsStore';

const DashboardOverview = () => {
    const { t, i18n } = useTranslation();
    const { products, lowStockThreshold } = useProductsStore();

    // Check low stock
    const lowStockProducts = products.filter(p => p.stock < lowStockThreshold);

    // Current Date info setup
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // 1-12
    const currentDay = currentDate.getDate();

    // Period state
    const [filterType, setFilterType] = useState('day'); // 'day', 'month', 'year'

    // Unified Selectors State (Defaults to current)
    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);
    const [selectedDay, setSelectedDay] = useState(currentDay);

    // Dynamic arrays for select options
    const years = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);
    const months = Array.from({ length: 12 }, (_, i) => i + 1);

    // Comparison State
    const [compareType, setCompareType] = useState('month'); // 'month' or 'year'

    // First Target (Defaults to current month/year)
    const [targetMonth1, setTargetMonth1] = useState(currentMonth);
    const [targetYear1, setTargetYear1] = useState(currentYear);
    const [targetOnlyYear1, setTargetOnlyYear1] = useState(currentYear);

    // Second Target (Defaults to previous month / previous year)
    const [targetMonth2, setTargetMonth2] = useState(currentMonth === 1 ? 12 : currentMonth - 1);
    const [targetYear2, setTargetYear2] = useState(currentMonth === 1 ? currentYear - 1 : currentYear);
    const [targetOnlyYear2, setTargetOnlyYear2] = useState(currentYear - 1);

    // Simulated Comparison Dynamic Data
    const getSales1 = () => {
        if (compareType === 'month') return 120000 + ((targetYear1 - 2020) * 15000) + (targetMonth1 * 8000);
        return 1400000 + ((targetOnlyYear1 - 2022) * 200000);
    };
    const getSales2 = () => {
        if (compareType === 'month') return 120000 + ((targetYear2 - 2020) * 15000) + (targetMonth2 * 8000);
        return 1400000 + ((targetOnlyYear2 - 2022) * 200000);
    };

    const sales1 = getSales1();
    const sales2 = getSales2();
    const difference = sales1 - sales2;
    const isIncrease = difference >= 0;
    const compareRate = sales2 === 0 ? 100 : Math.abs((difference / sales2) * 100).toFixed(1);

    const getCard1Title = () => {
        if (compareType === 'month') return `${getMonthName(targetMonth1)} ${targetYear1}`;
        return `${targetOnlyYear1}`;
    };
    const getCard2Title = () => {
        if (compareType === 'month') return `${getMonthName(targetMonth2)} ${targetYear2}`;
        return `${targetOnlyYear2}`;
    };

    // Calculate max days dynamically based on selected month & year
    const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    // Prevent day overflow (e.g. Day 31 in February)
    useEffect(() => {
        if (selectedDay > daysInMonth) {
            setSelectedDay(daysInMonth);
        }
    }, [selectedYear, selectedMonth, daysInMonth, selectedDay]);

    // Format Month String based on language
    const getMonthName = (monthNumber) => {
        const date = new Date(2000, monthNumber - 1, 1);
        return date.toLocaleString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', { month: 'long' });
    };

    // Mock Data based on filterType (simulated for demo purposes)
    const getMockData = () => {
        if (filterType === 'day') return { sales: '4,250', returns: '120', profits: '1,100' };
        if (filterType === 'month') return { sales: '124,500', returns: '3,400', profits: '32,000' };
        return { sales: '1,452,000', returns: '45,000', profits: '380,000' };
    };

    const statsData = getMockData();

    return (
        <div className="space-y-8 fade-in">
            {/* Low Stock Alert */}
            {lowStockProducts.length > 0 && (
                <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-xl flex items-start gap-4 shadow-sm animate-pulse-slow">
                    <ExclamationTriangleIcon className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                    <div>
                        <h3 className="text-red-800 dark:text-red-200 font-bold text-sm tracking-wide uppercase">{t('low_stock_alert')}</h3>
                        <p className="text-red-600 dark:text-red-300 font-medium text-sm mt-1">{t('low_stock_msg')} ({lowStockProducts.length} {t('single_product')})</p>
                    </div>
                </div>
            )}

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-3xl font-black text-black dark:text-white tracking-tight">{t('dashboard')}</h1>
                </div>

                {/* Advanced Period Selector - Unified UI */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex bg-gray-100 dark:bg-[#0a0f1a] p-1 rounded-xl border border-gray-200 dark:border-white/5 w-fit shrink-0">
                        {['day', 'month', 'year'].map(period => (
                            <button
                                key={period}
                                onClick={() => setFilterType(period)}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filterType === period
                                    ? 'bg-white dark:bg-white/10 text-cyan-600 dark:text-cyan-400 shadow-sm'
                                    : 'text-gray-500 dark:text-gray-400 opacity-60 hover:opacity-100 hover:text-black dark:hover:text-white'
                                    }`}
                            >
                                {t(`period_${period}`)}
                            </button>
                        ))}
                    </div>

                    {/* Consistent Dropdowns - No more UI jumping */}
                    <div className="flex items-center gap-2 z-10 flex-wrap">
                        {filterType === 'day' && (
                            <select
                                value={selectedDay}
                                onChange={e => setSelectedDay(Number(e.target.value))}
                                className="bg-white dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-2 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 min-w-[70px] text-center cursor-pointer font-bold"
                            >
                                {days.map(d => (
                                    <option key={d} value={d}>{d}</option>
                                ))}
                            </select>
                        )}

                        {(filterType === 'day' || filterType === 'month') && (
                            <select
                                value={selectedMonth}
                                onChange={e => setSelectedMonth(Number(e.target.value))}
                                className="bg-white dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 min-w-[120px] cursor-pointer font-bold"
                            >
                                {months.map(m => (
                                    <option key={m} value={m}>{getMonthName(m)}</option>
                                ))}
                            </select>
                        )}

                        <select
                            value={selectedYear}
                            onChange={e => setSelectedYear(Number(e.target.value))}
                            className="bg-white dark:bg-[#0a0f1a] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 min-w-[100px] cursor-pointer font-bold"
                        >
                            {years.map(y => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-1">
                <div className="bg-white dark:bg-[#0a0f1a] p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent dark:from-emerald-900/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10">
                        <h3 className="text-sm font-black text-black dark:text-white uppercase tracking-widest mb-6">{t('total_sales')}</h3>
                        <p className="text-4xl font-black tracking-tighter text-emerald-600 dark:text-emerald-400">
                            {statsData.sales}
                        </p>
                    </div>
                </div>
                <div className="bg-white dark:bg-[#0a0f1a] p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 to-transparent dark:from-red-900/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10">
                        <h3 className="text-sm font-black text-black dark:text-white uppercase tracking-widest mb-6">{t('total_returns')}</h3>
                        <p className="text-4xl font-black tracking-tighter text-red-500 dark:text-red-400">
                            {statsData.returns}
                        </p>
                    </div>
                </div>
                <div className="bg-white dark:bg-[#0a0f1a] p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent dark:from-blue-900/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10">
                        <h3 className="text-sm font-black text-black dark:text-white uppercase tracking-widest mb-6">{t('total_profits')}</h3>
                        <p className="text-4xl font-black tracking-tighter text-blue-600 dark:text-blue-400">
                            {statsData.profits}
                        </p>
                    </div>
                </div>
            </div>

            {/* Professional Smooth Sales Comparison Section */}
            <div className="bg-white dark:bg-[#050810] p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] mb-8">
                {/* Subtle Ambient Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-blue-100/50 to-transparent dark:from-blue-900/10 dark:to-transparent blur-3xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center border border-blue-100 dark:border-blue-500/20">
                            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-black dark:text-white tracking-wide">{t('sales_comparison')}</h2>
                        </div>
                    </div>
                </div>

                {/* Sleek Control Bar */}
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 bg-gray-50/80 dark:bg-black/40 border border-gray-100 dark:border-white/5 p-3 rounded-2xl mb-10 backdrop-blur-sm">
                    {/* Toggle */}
                    <div className="flex bg-white dark:bg-white/5 p-1 rounded-xl w-full lg:w-auto border border-gray-200 dark:border-transparent shadow-sm dark:shadow-none">
                        <button
                            onClick={() => setCompareType('month')}
                            className={`flex-1 lg:flex-none px-6 py-2.5 rounded-lg text-sm font-bold transition-colors ${compareType === 'month' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white opacity-60 hover:opacity-100'}`}
                        >
                            {t('compare_months')}
                        </button>
                        <button
                            onClick={() => setCompareType('year')}
                            className={`flex-1 lg:flex-none px-6 py-2.5 rounded-lg text-sm font-bold transition-colors ${compareType === 'year' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white opacity-60 hover:opacity-100'}`}
                        >
                            {t('compare_years')}
                        </button>
                    </div>

                    {/* Date Choosers */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-white/5 border border-gray-100 dark:border-transparent px-4 py-3 rounded-xl w-full lg:w-auto shadow-sm dark:shadow-none">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">{t('first_period')}</span>
                            {compareType === 'month' ? (
                                <div className="flex gap-1 items-center bg-gray-50 dark:bg-black/50 px-2 py-1 rounded-lg border border-gray-200 dark:border-white/5">
                                    <select value={targetMonth1} onChange={e => setTargetMonth1(Number(e.target.value))} className="bg-transparent text-black dark:text-white font-bold focus:outline-none cursor-pointer text-sm">
                                        {months.map(m => <option key={m} value={m} className="bg-white dark:bg-gray-900 text-black dark:text-white">{getMonthName(m)}</option>)}
                                    </select>
                                    <select value={targetYear1} onChange={e => setTargetYear1(Number(e.target.value))} className="bg-transparent text-gray-500 dark:text-gray-400 font-bold focus:outline-none cursor-pointer text-sm">
                                        {years.map(y => <option key={y} value={y} className="bg-white dark:bg-gray-900 text-black dark:text-white">{y}</option>)}
                                    </select>
                                </div>
                            ) : (
                                <div className="flex gap-1 items-center bg-gray-50 dark:bg-black/50 px-4 py-1 rounded-lg border border-gray-200 dark:border-white/5">
                                    <select value={targetOnlyYear1} onChange={e => setTargetOnlyYear1(Number(e.target.value))} className="bg-transparent text-black dark:text-white font-bold focus:outline-none cursor-pointer text-sm">
                                        {years.map(y => <option key={y} value={y} className="bg-white dark:bg-gray-900 text-black dark:text-white">{y}</option>)}
                                    </select>
                                </div>
                            )}
                        </div>

                        <div className="hidden sm:block w-px h-6 bg-gray-200 dark:bg-white/10 mx-2"></div>
                        <div className="sm:hidden w-full h-px bg-gray-200 dark:bg-white/10 my-1"></div>

                        <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">{t('second_period')}</span>
                            {compareType === 'month' ? (
                                <div className="flex gap-1 items-center bg-gray-50 dark:bg-black/50 px-2 py-1 rounded-lg border border-gray-200 dark:border-white/5">
                                    <select value={targetMonth2} onChange={e => setTargetMonth2(Number(e.target.value))} className="bg-transparent text-black dark:text-white font-bold focus:outline-none cursor-pointer text-sm">
                                        {months.map(m => <option key={m} value={m} className="bg-white dark:bg-gray-900 text-black dark:text-white">{getMonthName(m)}</option>)}
                                    </select>
                                    <select value={targetYear2} onChange={e => setTargetYear2(Number(e.target.value))} className="bg-transparent text-gray-500 dark:text-gray-400 font-bold focus:outline-none cursor-pointer text-sm">
                                        {years.map(y => <option key={y} value={y} className="bg-white dark:bg-gray-900 text-black dark:text-white">{y}</option>)}
                                    </select>
                                </div>
                            ) : (
                                <div className="flex gap-1 items-center bg-gray-50 dark:bg-black/50 px-4 py-1 rounded-lg border border-gray-200 dark:border-white/5">
                                    <select value={targetOnlyYear2} onChange={e => setTargetOnlyYear2(Number(e.target.value))} className="bg-transparent text-black dark:text-white font-bold focus:outline-none cursor-pointer text-sm">
                                        {years.map(y => <option key={y} value={y} className="bg-white dark:bg-gray-900 text-black dark:text-white">{y}</option>)}
                                    </select>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Unified Comparison Display - Minimal & Professional */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] bg-white dark:bg-[#0a0f1a] border border-gray-100 dark:border-white/5 rounded-[2rem] shadow-sm overflow-hidden">

                    {/* First Target */}
                    <div className="p-10 lg:p-16 flex flex-col items-center justify-center text-center hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition-colors duration-300">
                        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-4">{getCard1Title()}</h3>
                        <p className="text-4xl lg:text-5xl font-black text-black dark:text-white tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                            {sales1.toLocaleString()}
                        </p>
                    </div>

                    {/* Middle Indicator */}
                    <div className="flex flex-col items-center justify-center border-y md:border-y-0 md:border-x border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-black/20 p-8 lg:px-16">
                        <div className={`flex items-center justify-center w-14 h-14 rounded-full mb-4 shadow-sm border ${isIncrease ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20' : 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-100 dark:border-red-500/20'}`}>
                            {isIncrease ? (
                                <ArrowTrendingUpIcon className="w-7 h-7" />
                            ) : (
                                <ArrowTrendingDownIcon className="w-7 h-7" />
                            )}
                        </div>
                        <span className={`text-2xl lg:text-3xl font-black tracking-tight ${isIncrease ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
                            {isIncrease ? '+' : '-'}{compareRate}%
                        </span>
                        <span className="text-[10px] font-bold uppercase mt-2 tracking-widest text-gray-500 dark:text-gray-400">
                            {isIncrease ? t('growth_rate') : t('decrease_rate')}
                        </span>
                    </div>

                    {/* Target 2 */}
                    <div className="p-10 lg:p-16 flex flex-col items-center justify-center text-center hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition-colors duration-300">
                        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-4">{getCard2Title()}</h3>
                        <p className="text-4xl lg:text-5xl font-black text-black dark:text-white tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                            {sales2.toLocaleString()}
                        </p>
                    </div>
                </div>
            </div>

            {/* Time Analysis Section (Powerful) */}
            <div className="bg-white dark:bg-[#0a0f1a] p-8 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5">
                <div className="mb-8 border-b border-gray-100 dark:border-white/5 pb-4">
                    <h2 className="text-2xl font-black text-black dark:text-white">{t('time_analysis')}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
                    <div className="bg-cyan-50 dark:bg-cyan-900/10 p-6 rounded-2xl border border-cyan-100 dark:border-cyan-500/20 flex flex-col items-center justify-center text-center group hover:bg-cyan-100 dark:hover:bg-cyan-900/20 transition-colors">
                        <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-2">{t('best_selling_hour')}</span>
                        <p className="text-2xl font-black text-black dark:text-white">18:00 - 19:00</p>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/10 p-6 rounded-2xl border border-purple-100 dark:border-purple-500/20 flex flex-col items-center justify-center text-center group hover:bg-purple-100 dark:hover:bg-purple-900/20 transition-colors">
                        <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-2">{t('best_selling_day')}</span>
                        <p className="text-2xl font-black text-black dark:text-white">{t('friday')}</p>
                    </div>
                    <div className="bg-emerald-50 dark:bg-emerald-900/10 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-500/20 flex flex-col items-center justify-center text-center group hover:bg-emerald-100 dark:hover:bg-emerald-900/20 transition-colors">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-2">{t('best_selling_month')}</span>
                        <p className="text-2xl font-black text-black dark:text-white">{getMonthName(8)}</p>
                    </div>
                    <div className="bg-orange-50 dark:bg-orange-900/10 p-6 rounded-2xl border border-orange-100 dark:border-orange-500/20 flex flex-col items-center justify-center text-center group hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-colors">
                        <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-2">{t('best_selling_year')}</span>
                        <p className="text-2xl font-black text-black dark:text-white">2025</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
