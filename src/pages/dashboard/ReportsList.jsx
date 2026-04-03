import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ChartBarIcon,
    CubeIcon,
    UserIcon,
    CreditCardIcon,
    ChevronRightIcon,
    ArrowTrendingUpIcon,
    ArrowLeftIcon,
    ArrowRightIcon,
    PresentationChartLineIcon,
    ClipboardDocumentCheckIcon,
    UsersIcon,
    ArrowPathRoundedSquareIcon,
    DocumentTextIcon,
    TableCellsIcon,
    PrinterIcon,
    BanknotesIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';

const ReportsList = () => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const [viewPath, setViewPath] = useState(['categories']); // ['categories'], ['sales'], ['returns-periods'], ['returns-picker', 'daily']
    const [selectedItems, setSelectedItems] = useState([]);
    const [selectionContext, setSelectionContext] = useState(null);
    const [calendarView, setCalendarView] = useState(new Date()); // For daily calendar navigation
    const [generatedReport, setGeneratedReport] = useState(null);
    const [isSelectingExtra, setIsSelectingExtra] = useState(false); // For inline month/year selection

    const currentView = viewPath[viewPath.length - 1];

    // Helper: Convert English digits to Arabic digits (Hindi numerals) for localization
    const toArabicDigits = (num) => {
        if (!isRtl || num === null || num === undefined) return num;
        const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
        return num.toString().replace(/\d/g, (i) => arabicDigits[i]);
    };

    const navigateTo = (path, context = null) => {
        if (context) setSelectionContext(context);
        setViewPath(prev => [...prev, path]);
        setSelectedItems([]);
        setGeneratedReport(null);
        setIsSelectingExtra(false);
    };

    const navigateBack = () => {
        if (generatedReport) {
            setGeneratedReport(null);
            return;
        }
        setViewPath(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
        setSelectedItems([]);
        setSelectionContext(null);
        setIsSelectingExtra(false);
    };

    // Report Generation Logic
    const handleViewReport = () => {
        let dummyData = [];
        const isWeekly = currentView.includes('weekly') || (selectionContext && selectionContext.includes('أسبوع'));

        if (isWeekly && selectedItems.length === 1) {
            // Generate 7 days for a weekly report based on selected week
            const weekId = selectedItems[0].id; // week-2026-2-1
            const idParts = weekId.split('-');
            const year = parseInt(idParts[1]);
            const month = parseInt(idParts[2]);
            const weekIdx = parseInt(idParts[3]); // 1, 2, 3, 4

            const startDay = (weekIdx - 1) * 7 + 1;

            for (let i = 0; i < 7; i++) {
                const dayNum = startDay + i;
                const dateObj = new Date(year, month, dayNum);
                const dateStr = dateObj.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });

                dummyData.push({
                    id: `#TRX-${Math.floor(Math.random() * 90000) + 10000}`,
                    date: toArabicDigits(dateStr),
                    total: Math.floor(Math.random() * 8000) + 3000,
                    profit: Math.floor(Math.random() * 2000) + 500,
                    volume: Math.floor(Math.random() * 40) + 10,
                    status: 'completed',
                    method: ['Cash', 'Visa', 'InstaPay'][Math.floor(Math.random() * 3)]
                });
            }
        } else {
            dummyData = selectedItems.map(item => ({
                id: `#TRX-${Math.floor(Math.random() * 90000) + 10000}`,
                date: item.label,
                total: Math.floor(Math.random() * 5000) + 1200,
                profit: Math.floor(Math.random() * 1500) + 300,
                volume: Math.floor(Math.random() * 20) + 5,
                status: Math.random() > 0.1 ? 'completed' : 'pending',
                method: ['Cash', 'Visa', 'InstaPay'][Math.floor(Math.random() * 3)]
            }));
        }

        const summary = {
            totalSales: dummyData.reduce((acc, curr) => acc + curr.total, 0),
            totalProfit: dummyData.reduce((acc, curr) => acc + curr.profit, 0),
            totalOrders: dummyData.reduce((acc, curr) => acc + curr.volume, 0) + Math.floor(Math.random() * 10),
            avgTicket: 0
        };
        summary.avgTicket = (summary.totalSales / summary.totalOrders).toFixed(2);

        setGeneratedReport({
            data: dummyData,
            summary,
            title: isRtl ? 'تقرير المبيعات التفصيلي' : 'Detailed Sales Analysis',
            period: selectedItems.length === 1
                ? selectedItems[0].label
                : `${isRtl ? 'من' : 'From'} ${selectedItems[0].label.split('،')[0]} ${isRtl ? 'إلى' : 'To'} ${selectedItems[selectedItems.length - 1].label.split('،')[0]}`
        });
    };

    const handleExportExcel = () => {
        if (!generatedReport) return;
        const csvContent = "data:text/csv;charset=utf-8,"
            + (isRtl ? "المعرف,التاريخ,الاجمالي,الربح,طريقة الدفع\n" : "ID,Date,Total,Profit,Method\n")
            + generatedReport.data.map(e => `${e.id},${e.date},${e.total},${e.profit},${e.method}`).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `report_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExportPDF = () => {
        window.print();
    };

    const categories = [
        {
            id: 'sales',
            title: t('sales_reports'),
            description: isRtl ? 'تحليل المبيعات، الفترات، المنتجات وطرق الدفع' : 'Sales analysis, periods, products and payment methods',
            icon: PresentationChartLineIcon,
            color: 'from-blue-600 to-indigo-700',
            count: 5
        },
        {
            id: 'inventory',
            title: isRtl ? 'تقارير المخازن' : 'Inventory Reports',
            description: isRtl ? 'حركة الأصناف، النواقص، والجرد (قريباً)' : 'Stock movement, shortages, and inventory (Soon)',
            icon: ClipboardDocumentCheckIcon,
            color: 'from-emerald-600 to-teal-700',
            count: 0,
            disabled: true
        },
        {
            id: 'employees',
            title: isRtl ? 'تقارير الموظفين' : 'Employee Reports',
            description: isRtl ? 'أداء الموظفين، الحضور والانصراف (قريباً)' : 'Employee performance, attendance (Soon)',
            icon: UsersIcon,
            color: 'from-amber-600 to-orange-700',
            count: 0,
            disabled: true
        }
    ];

    const salesSections = [
        {
            id: 'period',
            title: t('sales_by_period'),
            description: t('report_desc_period'),
            icon: ClipboardDocumentCheckIcon,
            color: 'from-blue-500 to-indigo-600',
            items: [
                { label: t('daily'), key: 'daily' },
                { label: t('weekly'), key: 'weekly' },
                { label: t('monthly'), key: 'monthly' },
                { label: t('yearly'), key: 'yearly' }
            ]
        },
        {
            id: 'product',
            title: t('sales_by_product'),
            description: t('report_desc_product'),
            icon: CubeIcon,
            color: 'from-emerald-500 to-teal-600',
            items: [
                { label: t('most_sold'), key: 'most-sold' },
                { label: t('least_sold'), key: 'least-sold' }
            ]
        },
        {
            id: 'cashier',
            title: t('sales_by_cashier'),
            description: t('report_desc_cashier'),
            icon: UserIcon,
            color: 'from-amber-500 to-orange-600',
            items: [
                { label: t('cashier_sales_amount'), key: 'cashier-amount' },
                { label: t('cashier_invoice_count'), key: 'cashier-count' }
            ]
        },
        {
            id: 'payment',
            title: t('sales_by_payment_method'),
            description: t('report_desc_payment'),
            icon: CreditCardIcon,
            color: 'from-purple-500 to-pink-600',
            items: [
                { label: t('payment_cash'), key: 'cash' },
                { label: t('payment_instapay_wallet'), key: 'instapay' },
                { label: t('payment_visa'), key: 'visa' }
            ]
        },
        {
            id: 'returns',
            title: t('returns_reports'),
            description: t('report_desc_returns'),
            icon: ArrowPathRoundedSquareIcon,
            color: 'from-red-500 to-rose-600',
            items: [
                {
                    label: t('total_returns'),
                    key: 'total-returns',
                    subItems: [
                        { label: t('daily'), key: 'returns-daily' },
                        { label: t('weekly'), key: 'returns-weekly' },
                        { label: t('monthly'), key: 'returns-monthly' },
                        { label: t('yearly'), key: 'returns-yearly' }
                    ]
                },
                { label: t('returns_by_reason'), key: 'returns-reason' }
            ]
        }
    ];

    // Helper to render the header for any inner view
    const renderHeader = (title, subtitle, icon) => (
        <div className="flex items-center justify-between gap-6 border-b border-gray-100 dark:border-white/5 pb-8 mb-8 ltr:flex-row-reverse rtl:flex-row">
            {/* Title & Icon - Right Side in RTL */}
            <div className="flex items-center gap-4">
                <div className="p-3.5 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl shadow-blue-500/20 ring-4 ring-blue-500/10">
                    {React.createElement(icon, { className: "w-8 h-8 text-white" })}
                </div>
                <div>
                    <h1 className="text-3xl font-black text-black dark:text-white tracking-tight flex items-center gap-2">
                        {title}
                    </h1>
                    <p className="text-black/80 dark:text-white/80 font-bold text-sm mt-1">
                        {subtitle}
                    </p>
                </div>
            </div>

            {/* Premium Back Button - Left Side in RTL */}
            <div className="flex flex-col items-center gap-2 group">
                <button
                    onClick={navigateBack}
                    className="relative flex items-center justify-center w-14 h-14 rounded-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-lg hover:shadow-blue-500/30 transition-all duration-500 overflow-hidden"
                >
                    <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full"></div>

                    {isRtl ? (
                        <ArrowRightIcon className="w-6 h-6 text-black dark:text-white group-hover:text-white transition-colors relative z-10 scale-110" />
                    ) : (
                        <ArrowLeftIcon className="w-6 h-6 text-black dark:text-white group-hover:text-white transition-colors relative z-10 scale-110" />
                    )}

                    <div className="absolute inset-0 rounded-full ring-0 group-hover:ring-4 ring-blue-500/20 transition-all duration-500"></div>
                </button>
                <span className="text-[10px] font-black tracking-[0.2em] text-black dark:text-white uppercase opacity-100 group-hover:text-blue-500 transition-colors">
                    {isRtl ? 'رجوع' : 'Back'}
                </span>
            </div>
        </div>
    );

    const renderReportDashboard = () => (
        <div className="p-0 space-y-0 animate-fade-in-up pb-20 bg-gray-100 dark:bg-[#050810] min-h-screen">
            {/* Global Print Styles */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    @page { margin: 1cm; }
                    body { background: white !important; }
                    #root { background: white !important; }
                    .no-print { display: none !important; }
                    .print-area { 
                        position: absolute; 
                        left: 0; 
                        top: 0; 
                        width: 100%;
                        margin: 0 !important;
                        padding: 0 !important;
                        background: white !important;
                        color: black !important;
                        box-shadow: none !important;
                        border: none !important;
                    }
                    .print-table th { background-color: #f3f4f6 !important; color: black !important; border-bottom: 2px solid #000 !important; }
                    .print-card { border: 1px solid #e5e7eb !important; background: white !important; color: black !important; }
                }
            `}} />

            {/* Dashboard Control Bar (Hidden on Print) */}
            <div className="no-print bg-white/90 dark:bg-[#0a0f1a]/90 backdrop-blur-xl border-b border-gray-200 dark:border-white/10 sticky top-0 z-50 px-8 py-4 flex items-center justify-between shadow-2xl">
                <div className="flex items-center gap-4">
                    <button onClick={navigateBack} className="p-2.5 bg-gray-50 dark:bg-white/5 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                        {isRtl ? <ArrowRightIcon className="w-5 h-5" /> : <ArrowLeftIcon className="w-5 h-5" />}
                    </button>
                    <div>
                        <h2 className="text-lg font-black text-black dark:text-white leading-none tracking-tight">{isRtl ? 'معاينة التقرير النهائي' : 'Executive Report Viewer'}</h2>
                        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">{isRtl ? 'وضع الاستعراض الفاخر' : 'PREMIUM PREVIEW MODE'}</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={() => window.print()} className="flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl font-black text-xs hover:scale-105 transition-all shadow-xl">
                        <PrinterIcon className="w-4 h-4" />
                        {isRtl ? 'طباعة المستند' : 'PRINT DOCUMENT'}
                    </button>
                    <button onClick={handleExportExcel} className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-2xl font-black text-xs hover:scale-105 transition-all shadow-lg shadow-emerald-600/20">
                        <TableCellsIcon className="w-4 h-4" />
                        {isRtl ? 'تصدير إكسيل' : 'CSV EXCEL'}
                    </button>
                </div>
            </div>

            {/* The Actual Report Content */}
            <div className="print-area max-w-5xl mx-auto p-8 md:p-16 space-y-12 bg-white dark:bg-[#0a0f1a] md:my-12 rounded-[3.5rem] border border-gray-200 dark:border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.4)] relative overflow-hidden transition-colors duration-500">
                <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600"></div>
                {/* Executive Header */}
                <div className="flex flex-col md:flex-row justify-between items-start border-b-2 border-gray-900 pb-16 gap-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-6 group">
                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.2)] border-2 border-cyan-50 shrink-0 overflow-hidden">
                                <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-4xl font-black text-black dark:text-white tracking-widest uppercase signature-underline" style={{ fontFamily: "'Tektur', sans-serif" }}>
                                    GigaByte POS
                                </h1>
                                <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 tracking-[0.4em] uppercase mt-8 pl-1">
                                    {isRtl ? 'نظام إدارة مبيعات المتجر الذكي' : 'Smart Store Sales Management'}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <h2 className="text-5xl font-black text-black dark:text-white uppercase leading-none tracking-tighter">
                                {isRtl ? 'تقرير مبيعات تفصيلي' : 'Executive Sales Report'}
                            </h2>
                            <div className="flex items-center gap-4 text-sm font-black uppercase text-gray-400 dark:text-white">
                                <span>{isRtl ? 'الفترة:' : 'PERIOD:'} {toArabicDigits(generatedReport.period)}</span>
                                <span className="w-1 h-1 bg-gray-300 dark:bg-white/20 rounded-full"></span>
                                <span>{isRtl ? 'العملة: جنيه مصري' : 'CURRENCY: EGP'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-gray-100 dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/10 min-w-[240px] space-y-3">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'تم الاستخراج بواسطة' : 'GENERATED BY'}</p>
                            <p className="text-sm font-bold text-black dark:text-white">Admin System</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'تاريخ الاستخراج' : 'GENERATE DATE'}</p>
                            <p className="text-sm font-bold text-black dark:text-white">{toArabicDigits(new Date().toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' }))}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'رقم التقرير' : 'REPORT ID'}</p>
                            <p className="text-sm font-bold text-blue-600">#RP-{Math.floor(Math.random() * 90000) + 10000}</p>
                        </div>
                    </div>
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: isRtl ? 'إجمالي المبيعات' : 'TOTAL REVENUE', value: generatedReport.summary.totalSales, icon: BanknotesIcon, color: 'text-black dark:text-white' },
                        { label: isRtl ? 'صافي الأرباح' : 'NET PROFIT', value: generatedReport.summary.totalProfit, icon: ArrowTrendingUpIcon, color: 'text-emerald-500' },
                        { label: isRtl ? 'عدد الفواتير' : 'TRANSACTIONS', value: generatedReport.summary.totalOrders, icon: ClipboardDocumentCheckIcon, color: 'text-blue-600 font-black' },
                        { label: isRtl ? 'متوسط السلة' : 'AVG BASKET', value: generatedReport.summary.avgTicket, icon: ChartBarIcon, color: 'text-gray-500 dark:text-gray-400' }
                    ].map((kpi, idx) => (
                        <div key={idx} className="print-card p-6 bg-white dark:bg-[#1a1f2e] border border-gray-200 dark:border-white/5 rounded-[2rem] shadow-sm hover:shadow-xl transition-all">
                            <p className="text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest mb-4">{kpi.label}</p>
                            <div className="flex flex-col">
                                <span className={clsx("text-2xl font-black", kpi.color)}>
                                    {toArabicDigits(kpi.value.toLocaleString())}
                                </span>
                                <span className="text-[10px] font-bold text-gray-400 dark:text-white/60 uppercase mt-1">EGP CURRENCY</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Transaction Table */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/10 pb-4">
                        <h3 className="text-xl font-black text-black dark:text-white uppercase tracking-tighter">
                            {isRtl ? 'السجل التفصيلي للعمليات' : 'Detailed Transaction Activity'}
                        </h3>
                        <span className="text-[10px] font-black text-gray-400 dark:text-white uppercase">Total Items: {toArabicDigits(generatedReport.data.length)}</span>
                    </div>

                    <div className="overflow-hidden bg-white dark:bg-transparent rounded-3xl print-table">
                        <table className="w-full text-right rtl:text-right border-collapse">
                            <thead>
                                <tr className="bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10">
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'المعرف' : 'REF ID'}</th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'التاريخ' : 'DATE & TIME'}</th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'الكمية' : 'ITEMS'}</th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'طريقة الدفع' : 'METHOD'}</th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest">{isRtl ? 'الإجمالي' : 'TOTAL'}</th>
                                    <th className="px-6 py-5 text-[10px] font-black text-gray-400 dark:text-white uppercase tracking-widest text-center">{isRtl ? 'الحالة' : 'STATUS'}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                                {generatedReport.data.map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-5 font-mono text-xs text-blue-600 font-bold">{row.id}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-black dark:text-white tracking-tight">{row.date}</span>
                                                <span className="text-[9px] font-bold text-gray-400 dark:text-white/60 uppercase">Recorded 09:30 AM</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="text-sm font-bold text-gray-600 dark:text-white">{toArabicDigits(row.volume)}</span>
                                        </td>
                                        <td className="px-6 py-5 text-sm font-black text-black/60 dark:text-white">{row.method}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col items-end rtl:items-start">
                                                <span className="text-sm font-black text-black dark:text-white uppercase">{toArabicDigits(row.total.toLocaleString())} EGP</span>
                                                <span className="text-[9px] font-black text-emerald-500 uppercase tracking-tighter">Profit +{toArabicDigits(row.profit)}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <span className={clsx(
                                                "inline-flex items-center px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em]",
                                                row.status === 'completed' ? "bg-black text-white dark:bg-white dark:text-black" : "bg-gray-200 text-gray-500"
                                            )}>
                                                {isRtl ? (row.status === 'completed' ? 'تم الدفع' : 'معلق') : row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Attribution */}
                <div className="pt-20 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 grayscale dark:grayscale-0 dark:opacity-60 transition-all">
                    <p className="text-[10px] font-black text-gray-400 dark:text-white/50 uppercase tracking-widest">{isRtl ? 'هذا المستند صادر من نظام جيجا بايت بشكل آلي' : 'OFFICIAL DOCUMENT GENERATED AUTOMATICALLY BY GIGABYTE SYSTEM'}</p>
                    <div className="flex items-center gap-6 text-black dark:text-white">
                        <span className="text-[10px] font-black">STAMP _________________</span>
                        <span className="text-[10px] font-black">SIGNATURE _________________</span>
                    </div>
                </div>
            </div>
        </div>
    );

    // Calendar Logic for Daily Picker
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const days = new Array(new Date(year, month + 1, 0).getDate()).fill(0).map((_, i) => i + 1);
        const startDay = new Date(year, month, 1).getDay();
        return { days, startDay };
    };

    const handleDailyClick = (dayNum) => {
        const dateId = `${calendarView.getFullYear()}-${calendarView.getMonth()}-${dayNum}`;
        const label = new Date(calendarView.getFullYear(), calendarView.getMonth(), dayNum)
            .toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long' });

        setSelectedItems(prev => {
            const exists = prev.find(i => i.id === dateId);
            if (exists) return prev.filter(i => i.id !== dateId);
            if (prev.length >= 6) return prev; // Rule: less than a week
            const newState = [...prev, { id: dateId, label }];
            // Sort chronologically by ID (YYYY-MM-DD format helps)
            return newState.sort((a, b) => a.id.localeCompare(b.id));
        });
    };

    // Generalized Picker View
    if (generatedReport) return renderReportDashboard();

    if (currentView.includes('-picker-')) {
        const parts = currentView.split('-');
        const periodType = parts[parts.length - 1] === 'list' ? 'weeks-list' : parts[parts.length - 1];

        const periodLabels = {
            daily: isRtl ? 'تقرير يومي' : 'Daily Report',
            weekly: isRtl ? 'تقرير أسبوعي' : 'Weekly Report',
            'weeks-list': isRtl ? `تحديد الأسبوع من شهر ${selectionContext}` : `Select Week of ${selectionContext}`,
            monthly: isRtl ? 'تقرير شهري' : 'Monthly Report',
            yearly: isRtl ? 'تقرير سنوي' : 'Yearly Report'
        };
        const periodIcon = periodType === 'yearly' ? ChartBarIcon : ClipboardDocumentCheckIcon;

        // Helper to check if selection is contiguous
        const checkContiguity = () => {
            if (selectedItems.length <= 1) return true;
            for (let i = 0; i < selectedItems.length - 1; i++) {
                const current = selectedItems[i].id;
                const next = selectedItems[i + 1].id;

                if (periodType === 'monthly') {
                    const [, y1, m1] = current.split('-').map(Number);
                    const [, y2, m2] = next.split('-').map(Number);
                    if ((y2 * 12 + m2) - (y1 * 12 + m1) !== 1) return false;
                } else if (periodType === 'daily') {
                    const [y1, m1, d1] = current.split('-').map(Number);
                    const [y2, m2, d2] = next.split('-').map(Number);
                    const day1 = new Date(y1, m1, d1);
                    const day2 = new Date(y2, m2, d2);
                    if (Math.round((day2 - day1) / (86400000)) !== 1) return false;
                } else if (periodType === 'weekly' || periodType === 'weeks-list') {
                    const [, y1, m1, w1] = current.split('-').map(Number);
                    const [, y2, m2, w2] = next.split('-').map(Number);
                    const v1 = (y1 * 48) + (m1 * 4) + w1;
                    const v2 = (y2 * 48) + (m2 * 4) + w2;
                    if (v2 - v1 !== 1) return false;
                } else if (periodType === 'yearly') {
                    const [, y1] = current.split('-').map(Number);
                    const [, y2] = next.split('-').map(Number);
                    if (y2 - y1 !== 1) return false;
                }
            }
            return true;
        };

        const isContiguous = checkContiguity();

        // Selection Actions Component to be injected into headers
        const selectionActions = selectedItems.length > 0 ? (
            <div className="flex-1 flex items-center justify-center px-4 animate-fade-in-up">
                <div className="bg-blue-500/5 dark:bg-white/[0.03] p-1.5 pr-4 rounded-[1.5rem] border border-blue-500/10 dark:border-white/5 flex items-center gap-4">
                    {/* 1. Selection Circle (Extreme Right in RTL) */}
                    <div className="relative scale-90">
                        <div className="absolute inset-0 bg-blue-500 blur-lg opacity-30 rounded-full"></div>
                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex flex-col items-center justify-center shadow-xl border border-white/20">
                            <span className="text-white font-black text-sm leading-none">{toArabicDigits(selectedItems.length)}</span>
                            <span className="text-[8px] text-white/90 font-black uppercase mt-0.5">
                                {isRtl ? (
                                    periodType === 'daily' ? (selectedItems.length === 1 ? 'يوم' : 'أيام') :
                                        periodType === 'weekly' || periodType === 'weeks-list' ? (selectedItems.length === 1 ? 'أسبوع' : 'أسابيع') :
                                            periodType === 'monthly' ? (selectedItems.length === 1 ? 'شهر' : 'شهور') :
                                                periodType === 'yearly' ? (selectedItems.length === 1 ? 'سنة' : 'سنوات') : 'عنصر'
                                ) : (
                                    periodType === 'daily' ? (selectedItems.length === 1 ? 'DAY' : 'DAYS') :
                                        periodType === 'weekly' || periodType === 'weeks-list' ? (selectedItems.length === 1 ? 'WEEK' : 'WEEKS') :
                                            periodType === 'monthly' ? (selectedItems.length === 1 ? 'MONTH' : 'MONTHS') :
                                                periodType === 'yearly' ? (selectedItems.length === 1 ? 'YEAR' : 'YEARS') : 'ITEM'
                                )}
                            </span>
                        </div>
                    </div>

                    {/* 2. Date Labels/Badges (Next to Circle) */}
                    <div className="flex items-center gap-3 pr-4 border-r border-black/10 dark:border-white/10 rtl:border-r-0 rtl:border-l rtl:pl-4">
                        <div className="flex flex-col items-end">
                            <div className="text-black dark:text-white flex items-center gap-2 uppercase">
                                {selectedItems.length === 1 ? (
                                    <div className="px-4 py-1.5 bg-black/5 dark:bg-white/5 rounded-xl border border-black/5 dark:border-white/5">
                                        <span className="text-[10px] font-black leading-none">{toArabicDigits(selectedItems[0].label)}</span>
                                    </div>
                                ) : isContiguous ? (
                                    <div className="flex items-center gap-2">
                                        <div className="flex flex-col items-center px-2 py-1 bg-blue-600 dark:bg-blue-600/20 rounded-xl border border-blue-400/20 shadow-sm">
                                            <span className="text-[7px] text-white font-black leading-none mb-0.5">{isRtl ? 'من' : 'FROM'}</span>
                                            <span className="text-[9px] font-black leading-none text-white">{toArabicDigits(selectedItems[0].label)}</span>
                                        </div>
                                        <div className="w-4 h-[1px] bg-black/20 dark:bg-white/20"></div>
                                        <div className="flex flex-col items-center px-2 py-1 bg-blue-600 dark:bg-blue-600/20 rounded-xl border border-blue-400/20 shadow-sm">
                                            <span className="text-[7px] text-white font-black leading-none mb-0.5">{isRtl ? 'إلى' : 'TO'}</span>
                                            <span className="text-[9px] font-black leading-none text-white">{toArabicDigits(selectedItems[selectedItems.length - 1].label)}</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap items-center justify-end gap-1.5 max-w-[200px]">
                                        {selectedItems.map((item) => (
                                            <div key={item.id} className="px-2 py-1 bg-black/5 dark:bg-white/5 rounded-lg border border-black/5 dark:border-white/5 text-[8px] font-black whitespace-nowrap">
                                                {toArabicDigits(item.label)}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <button onClick={handleExportPDF} className="p-2.5 rounded-xl hover:bg-red-500/10 text-red-500 transition-colors" title="PDF">
                            <DocumentTextIcon className="w-5 h-5" />
                        </button>
                        <button onClick={handleExportExcel} className="p-2.5 rounded-xl hover:bg-emerald-500/10 text-emerald-500 transition-colors" title="Excel">
                            <TableCellsIcon className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleViewReport}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-black text-[11px] shadow-lg transition-all transform active:scale-95 flex items-center gap-2"
                        >
                            <span>{isRtl ? 'عرض التقرير' : 'VIEW REPORT'}</span>
                            <PresentationChartLineIcon className="w-5 h-5 opacity-80" />
                        </button>
                    </div>
                </div>
            </div>
        ) : null;

        return (
            <div className="space-y-0 animate-fade-in-up pb-32">
                {renderHeader(
                    periodLabels[periodType],
                    periodType === 'daily'
                        ? (isRtl ? 'حدد يوم واحد أو مجموعة أيام (بحد أقصى 6 أيام)' : 'Select one day or multiple days (Max 6 days)')
                        : (isRtl ? 'اختر الفترة الزمنية المطلوبة لاستعراض إحصائياتك' : 'Select the time period to view your statistics'),
                    periodIcon
                )}

                <div className="max-w-7xl mx-auto px-6">

                    {periodType === 'daily' && (
                        <div className="bg-white dark:bg-[#0a0f1a] rounded-[3rem] border border-gray-100 dark:border-white/5 p-10 shadow-2xl overflow-hidden relative">
                            {/* Unified Header with Navigation and Actions */}
                            <div className="flex items-center justify-between mb-12 bg-gray-50/50 dark:bg-white/[0.02] p-6 rounded-[2.5rem] border border-gray-100 dark:border-white/5 backdrop-blur-xl">
                                <div className="space-y-1">
                                    <h2 className="text-3xl font-black text-black dark:text-white capitalize leading-none">
                                        {calendarView.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' })}
                                    </h2>
                                    <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                                        {isRtl ? 'تصفح التقويم' : 'BROWSE CALENDAR'}
                                    </p>
                                </div>

                                {/* Selection Actions (Middle) */}
                                {selectedItems.length > 0 && selectionActions}

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setCalendarView(new Date(calendarView.getFullYear(), calendarView.getMonth() - 1, 1))}
                                        className="p-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 hover:text-white transition-all transform active:scale-95 border border-gray-100 dark:border-white/5"
                                    >
                                        <ArrowLeftIcon className={clsx("w-5 h-5", isRtl ? "rotate-180" : "")} />
                                    </button>
                                    <button
                                        onClick={() => setCalendarView(new Date())}
                                        className="px-6 py-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white transition-all font-bold text-sm border border-gray-100 dark:border-white/5"
                                    >
                                        {isRtl ? 'اليوم' : 'Today'}
                                    </button>
                                    <button
                                        onClick={() => setCalendarView(new Date(calendarView.getFullYear(), calendarView.getMonth() + 1, 1))}
                                        className="p-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 hover:text-white transition-all transform active:scale-95 border border-gray-100 dark:border-white/5"
                                    >
                                        <ChevronRightIcon className={clsx("w-5 h-5", isRtl ? "rotate-180" : "")} />
                                    </button>
                                    <button
                                        onClick={() => setIsSelectingExtra(!isSelectingExtra)}
                                        className={clsx(
                                            "p-4 rounded-2xl transition-all transform active:scale-95 border",
                                            isSelectingExtra
                                                ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/30"
                                                : "bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white border-gray-100 dark:border-white/5"
                                        )}
                                        title={isRtl ? 'تحديد فترة مخصصة' : 'Pick Custom Period'}
                                    >
                                        <ClipboardDocumentCheckIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {isSelectingExtra ? (
                                <div className="space-y-8 animate-fade-in pb-12">
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                        {Array(12).fill(0).map((_, i) => {
                                            const monthDate = new Date(calendarView.getFullYear(), i, 1);
                                            const monthName = monthDate.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { month: 'long' });
                                            const isActive = calendarView.getMonth() === i;
                                            return (
                                                <button
                                                    key={i}
                                                    onClick={() => {
                                                        setCalendarView(new Date(calendarView.getFullYear(), i, 1));
                                                        setIsSelectingExtra(false);
                                                    }}
                                                    className={clsx(
                                                        "p-4 rounded-2xl border transition-all font-bold text-sm",
                                                        isActive
                                                            ? "bg-blue-600 text-white border-blue-400"
                                                            : "bg-white dark:bg-white/5 border-gray-100 dark:border-white/5 text-black dark:text-white hover:border-blue-500"
                                                    )}
                                                >
                                                    {monthName}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-white/5 overflow-x-auto pb-2 no-scrollbar">
                                        {Array(5).fill(0).map((_, i) => {
                                            const year = new Date().getFullYear() - 2 + i;
                                            const isActive = calendarView.getFullYear() === year;
                                            return (
                                                <button
                                                    key={year}
                                                    onClick={() => setCalendarView(new Date(year, calendarView.getMonth(), 1))}
                                                    className={clsx(
                                                        "px-6 py-3 rounded-xl border transition-all font-black whitespace-nowrap",
                                                        isActive
                                                            ? "bg-emerald-500 text-white border-emerald-400"
                                                            : "bg-gray-50 dark:bg-white/5 border-transparent text-gray-500 dark:text-gray-400 opacity-60 hover:opacity-100"
                                                    )}
                                                >
                                                    {toArabicDigits(year)}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-7 gap-3 mb-4 animate-fade-in">
                                    {(isRtl ? ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']).map(d => (
                                        <div key={d} className="h-12 flex items-center justify-center text-xs font-black text-black dark:text-white uppercase tracking-wider">
                                            {d}
                                        </div>
                                    ))}

                                    {Array(getDaysInMonth(calendarView).startDay).fill(0).map((_, i) => (
                                        <div key={`empty-${i}`} className="aspect-square opacity-0"></div>
                                    ))}

                                    {getDaysInMonth(calendarView).days.map(day => {
                                        const dateId = `${calendarView.getFullYear()}-${calendarView.getMonth()}-${day}`;
                                        const isSelected = selectedItems.find(i => i.id === dateId);
                                        const isToday = new Date().toDateString() === new Date(calendarView.getFullYear(), calendarView.getMonth(), day).toDateString();

                                        return (
                                            <button
                                                key={day}
                                                onClick={() => handleDailyClick(day)}
                                                className={clsx(
                                                    "aspect-square rounded-3xl border transition-all duration-300 flex flex-col items-center justify-center gap-1 group relative overflow-hidden",
                                                    isSelected
                                                        ? "bg-gradient-to-br from-blue-600 to-indigo-600 border-blue-400 text-white shadow-xl shadow-blue-500/40 scale-105 z-10"
                                                        : "bg-gray-50/50 dark:bg-white/[0.03] border-transparent hover:border-blue-500/40 text-black dark:text-white hover:bg-white dark:hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/5",
                                                    isToday && !isSelected && "ring-2 ring-blue-500 ring-offset-4 ring-offset-white dark:ring-offset-[#0a0f1a]"
                                                )}
                                            >
                                                <span className="text-xl font-black">{toArabicDigits(day)}</span>
                                                {isSelected && (
                                                    <div className="absolute bottom-3 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_white]"></div>
                                                )}
                                                {isToday && !isSelected && (
                                                    <span className="text-[8px] font-black absolute bottom-2 opacity-60">
                                                        {isRtl ? 'اليوم' : 'TODAY'}
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Constraints Helper */}
                            <div className="mt-8 flex items-center gap-4 text-sm font-bold opacity-60 border-t border-gray-100 dark:border-white/5 pt-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                                    <span>{isRtl ? 'يوم مختار' : 'Selected Day'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full border-2 border-blue-500"></div>
                                    <span>{isRtl ? 'اليوم الحالي' : 'Today'}</span>
                                </div>
                                <div className="ml-auto flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                                    <ClipboardDocumentCheckIcon className="w-4 h-4" />
                                    <span>{isRtl ? `تم اختيار ${toArabicDigits(selectedItems.length)} من ${toArabicDigits(6)} أيام مسموح بها` : `${selectedItems.length} of 6 days selected`}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {(periodType === 'weekly' || periodType === 'weeks-list') && (
                        <div className="space-y-10">
                            {/* Navigation Header for Weekly */}
                            <div className="flex items-center justify-between bg-white/50 dark:bg-white/[0.02] p-6 rounded-[2rem] border border-gray-100 dark:border-white/5 backdrop-blur-xl mb-12">
                                <div className="space-y-1">
                                    <h2 className="text-3xl font-black text-black dark:text-white capitalize">
                                        {calendarView.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' })}
                                    </h2>
                                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                                        {isRtl ? 'تصفح أسابيع الشهر' : 'BROWSE WEEKS BY MONTH'}
                                    </p>
                                </div>

                                {/* Selection Actions (Middle) */}
                                {selectedItems.length > 0 && selectionActions}

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCalendarView(new Date(calendarView.getFullYear(), calendarView.getMonth() - 1, 1))}
                                        className="p-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white transition-all transform active:scale-95 border border-gray-100 dark:border-white/5"
                                    >
                                        <ArrowLeftIcon className={clsx("w-5 h-5", isRtl ? "rotate-180" : "")} />
                                    </button>
                                    <button
                                        onClick={() => setCalendarView(new Date())}
                                        className="px-6 py-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white transition-all font-bold text-sm border border-gray-100 dark:border-white/5"
                                    >
                                        {isRtl ? 'الشهر الحالي' : 'Current Month'}
                                    </button>
                                    <button
                                        onClick={() => setCalendarView(new Date(calendarView.getFullYear(), calendarView.getMonth() + 1, 1))}
                                        className="p-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white transition-all transform active:scale-95 border border-gray-100 dark:border-white/5"
                                    >
                                        <ChevronRightIcon className={clsx("w-5 h-5", isRtl ? "rotate-180" : "")} />
                                    </button>
                                    <button
                                        onClick={() => setIsSelectingExtra(!isSelectingExtra)}
                                        className={clsx(
                                            "p-4 rounded-2xl transition-all transform active:scale-95 border",
                                            isSelectingExtra
                                                ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/30"
                                                : "bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white border-gray-100 dark:border-white/5"
                                        )}
                                        title={isRtl ? 'تحديد فترة مخصصة' : 'Pick Custom Period'}
                                    >
                                        <ClipboardDocumentCheckIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {isSelectingExtra ? (
                                <div className="space-y-8 animate-fade-in">
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                        {Array(12).fill(0).map((_, i) => {
                                            const monthDate = new Date(calendarView.getFullYear(), i, 1);
                                            const monthName = monthDate.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { month: 'long' });
                                            const isActive = calendarView.getMonth() === i;
                                            return (
                                                <button
                                                    key={i}
                                                    onClick={() => {
                                                        setCalendarView(new Date(calendarView.getFullYear(), i, 1));
                                                        setIsSelectingExtra(false);
                                                    }}
                                                    className={clsx(
                                                        "p-4 rounded-2xl border transition-all font-bold text-sm",
                                                        isActive
                                                            ? "bg-blue-600 text-white border-blue-400"
                                                            : "bg-white dark:bg-white/5 border-gray-100 dark:border-white/5 text-black dark:text-white hover:border-blue-500"
                                                    )}
                                                >
                                                    {monthName}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-white/5 overflow-x-auto pb-2 no-scrollbar">
                                        {Array(5).fill(0).map((_, i) => {
                                            const year = new Date().getFullYear() - 2 + i;
                                            const isActive = calendarView.getFullYear() === year;
                                            return (
                                                <button
                                                    key={year}
                                                    onClick={() => setCalendarView(new Date(year, calendarView.getMonth(), 1))}
                                                    className={clsx(
                                                        "px-6 py-3 rounded-xl border transition-all font-black whitespace-nowrap",
                                                        isActive
                                                            ? "bg-emerald-500 text-white border-emerald-400"
                                                            : "bg-gray-50 dark:bg-white/5 border-transparent text-gray-500 dark:text-gray-400 opacity-60 hover:opacity-100"
                                                    )}
                                                >
                                                    {toArabicDigits(year)}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">
                                    {[1, 2, 3, 4].map(w => {
                                        const weekLabel = isRtl ? `الأسبوع ${w === 1 ? 'الأول' : w === 2 ? 'الثاني' : w === 3 ? 'الثالث' : 'الرابع'}` : `Week ${w}`;
                                        const id = `week-${calendarView.getFullYear()}-${calendarView.getMonth()}-${w}`;
                                        const isSelected = selectedItems.find(item => item.id === id);
                                        return (
                                            <button
                                                key={id}
                                                onClick={() => {
                                                    setSelectedItems(prev => {
                                                        const exists = prev.find(item => item.id === id);
                                                        if (exists) return prev.filter(item => item.id !== id);
                                                        const newState = [...prev, { id, label: weekLabel }];
                                                        return newState.sort((a, b) => a.id.localeCompare(b.id));
                                                    });
                                                }}
                                                className={clsx(
                                                    "px-8 py-12 rounded-[3rem] border transition-all duration-500 text-center group relative overflow-hidden",
                                                    isSelected
                                                        ? "bg-gradient-to-br from-blue-600 to-indigo-700 border-blue-400 shadow-[0_30px_60px_-15px_rgba(59,130,246,0.6)] scale-105 z-10"
                                                        : "bg-white dark:bg-[#0a0f1a] border-gray-100 dark:border-white/5 hover:border-blue-500/50 shadow-sm hover:shadow-2xl"
                                                )}
                                            >
                                                <div className={clsx(
                                                    "w-14 h-14 mx-auto mb-6 rounded-2xl flex items-center justify-center transition-all duration-500",
                                                    isSelected ? "bg-white/20" : "bg-gray-50 dark:bg-white/5 group-hover:bg-blue-600"
                                                )}>
                                                    <ChartBarIcon className={clsx("w-7 h-7", isSelected ? "text-white" : "text-gray-400 group-hover:text-white")} />
                                                </div>
                                                <h3 className={clsx("text-2xl font-black mb-2 transition-colors", isSelected ? "text-white" : "text-black dark:text-white")}>
                                                    {weekLabel}
                                                </h3>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {periodType === 'monthly' && (
                        <div className="space-y-10">
                            {/* Year Navigation for Monthly Reports */}
                            <div className="flex items-center justify-between bg-white/50 dark:bg-white/[0.02] p-6 rounded-[2rem] border border-gray-100 dark:border-white/5 backdrop-blur-xl mb-12">
                                <div className="space-y-1">
                                    <h3 className="text-3xl font-black text-black dark:text-white">
                                        {toArabicDigits(calendarView.getFullYear())}
                                    </h3>
                                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                                        {isRtl ? 'تصفح شهور السنة' : 'BROWSE MONTHS BY YEAR'}
                                    </p>
                                </div>

                                {/* Selection Actions (Middle) */}
                                {selectedItems.length > 0 && selectionActions}

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCalendarView(new Date(calendarView.getFullYear() - 1, 0, 1))}
                                        className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 hover:bg-blue-600 hover:text-white transition-all transform active:scale-95"
                                    >
                                        <ArrowLeftIcon className={clsx("w-5 h-5", isRtl ? "rotate-180" : "")} />
                                    </button>
                                    <button
                                        onClick={() => setCalendarView(new Date())}
                                        className="px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 hover:bg-blue-600 hover:text-white transition-all font-bold text-sm"
                                    >
                                        {isRtl ? 'السنة الحالية' : 'Current Year'}
                                    </button>
                                    <button
                                        onClick={() => setCalendarView(new Date(calendarView.getFullYear() + 1, 0, 1))}
                                        className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 hover:bg-blue-600 hover:text-white transition-all transform active:scale-95"
                                    >
                                        <ChevronRightIcon className={clsx("w-5 h-5", isRtl ? "rotate-180" : "")} />
                                    </button>
                                    <button
                                        onClick={() => setIsSelectingExtra(!isSelectingExtra)}
                                        className={clsx(
                                            "p-4 rounded-2xl transition-all transform active:scale-95 border",
                                            isSelectingExtra
                                                ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/30"
                                                : "bg-gray-50 dark:bg-white/5 hover:bg-blue-600 hover:text-white border-transparent text-gray-500 dark:text-gray-400 opacity-60 hover:opacity-100"
                                        )}
                                        title={isRtl ? 'تحديد سنة مخصصة' : 'Pick Custom Year'}
                                    >
                                        <ClipboardDocumentCheckIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {isSelectingExtra ? (
                                <div className="p-8 bg-gray-50 dark:bg-white/[0.04] rounded-[2.5rem] border border-gray-100 dark:border-white/5 animate-fade-in">
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                        {Array(12).fill(0).map((_, i) => {
                                            const year = new Date().getFullYear() - 6 + i;
                                            const isActive = calendarView.getFullYear() === year;
                                            return (
                                                <button
                                                    key={year}
                                                    onClick={() => {
                                                        setCalendarView(new Date(year, calendarView.getMonth(), 1));
                                                        setIsSelectingExtra(false);
                                                    }}
                                                    className={clsx(
                                                        "p-6 rounded-2xl border transition-all font-black text-xl",
                                                        isActive
                                                            ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/20"
                                                            : "bg-white dark:bg-[#0a0f1a] border-gray-100 dark:border-white/5 text-black dark:text-white hover:border-blue-500"
                                                    )}
                                                >
                                                    {toArabicDigits(year)}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
                                    {Array(12).fill(0).map((_, i) => {
                                        const date = new Date(calendarView.getFullYear(), i, 1);
                                        const monthLabel = date.toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', { month: 'long' });
                                        const id = `month-${calendarView.getFullYear()}-${i}`;
                                        const isSelected = selectedItems.find(item => item.id === id);

                                        return (
                                            <button
                                                key={id}
                                                onClick={() => {
                                                    setSelectedItems(prev => {
                                                        const exists = prev.find(item => item.id === id);
                                                        if (exists) return prev.filter(item => item.id !== id);
                                                        const newState = [...prev, { id, label: monthLabel }];
                                                        return newState.sort((a, b) => a.id.localeCompare(b.id));
                                                    });
                                                }}
                                                className={clsx(
                                                    "group p-8 rounded-[2.5rem] border transition-all duration-500 flex flex-col items-center gap-6 relative overflow-hidden",
                                                    isSelected
                                                        ? "bg-gradient-to-br from-blue-600 to-indigo-700 border-blue-400 shadow-2xl scale-105 z-10"
                                                        : "bg-white dark:bg-[#0a0f1a] border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:border-blue-500/40"
                                                )}
                                            >
                                                <div className={clsx(
                                                    "w-16 h-16 rounded-3xl flex items-center justify-center transition-all duration-500 shadow-lg",
                                                    isSelected ? "bg-white/20 shadow-none scale-110" : "bg-blue-50 dark:bg-blue-500/10 group-hover:bg-blue-600 group-hover:scale-110 group-hover:rotate-6"
                                                )}>
                                                    <ClipboardDocumentCheckIcon className={clsx("w-8 h-8", isSelected ? "text-white" : "text-blue-600 dark:text-blue-400 group-hover:text-white")} />
                                                </div>
                                                <div className="text-center space-y-1">
                                                    <span className={clsx("block text-xl font-black transition-colors", isSelected ? "text-white" : "text-black dark:text-white")}>
                                                        {monthLabel}
                                                    </span>
                                                    <span className={clsx("block text-sm font-bold opacity-60", isSelected ? "text-white" : "text-black dark:text-white")}>
                                                        {toArabicDigits(calendarView.getFullYear())}
                                                    </span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {periodType === 'yearly' && (
                        <div className="space-y-10">
                            <div className="flex items-center justify-between bg-white/50 dark:bg-white/[0.02] p-6 rounded-[2rem] border border-gray-100 dark:border-white/5 backdrop-blur-xl mb-12">
                                <div className="space-y-1">
                                    <h3 className="text-3xl font-black text-black dark:text-white">
                                        {isRtl ? 'التقارير السنوية' : 'Yearly Reports'}
                                    </h3>
                                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                                        {isRtl ? 'تصفح السنوات المتاحة' : 'BROWSE AVAILABLE YEARS'}
                                    </p>
                                </div>

                                {/* Selection Actions (Middle) */}
                                {selectedItems.length > 0 && selectionActions}

                                <div className="w-40 h-px bg-transparent"></div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 animate-fade-in">
                                {Array(15).fill(0).map((_, i) => {
                                    const year = new Date().getFullYear() - i;
                                    const id = `year-${year}`;
                                    const isSelected = selectedItems.find(item => item.id === id);
                                    return (
                                        <button
                                            key={id}
                                            onClick={() => {
                                                setSelectedItems(prev => {
                                                    const exists = prev.find(item => item.id === id);
                                                    if (exists) return prev.filter(item => item.id !== id);
                                                    const newState = [...prev, { id, label: year.toString() }];
                                                    return newState.sort((a, b) => a.id.localeCompare(b.id));
                                                });
                                            }}
                                            className={clsx(
                                                "group h-32 rounded-[2rem] border transition-all duration-500 font-black text-3xl flex flex-col items-center justify-center gap-1 relative overflow-hidden",
                                                isSelected
                                                    ? "bg-gradient-to-br from-blue-600 to-indigo-700 border-blue-400 text-white shadow-2xl scale-110 z-10"
                                                    : "bg-white dark:bg-[#0a0f1a] border-gray-100 dark:border-white/5 text-black dark:text-white hover:border-blue-500/50 hover:shadow-xl"
                                            )}
                                        >
                                            {toArabicDigits(year)}
                                            <div className={clsx(
                                                "w-8 h-1 rounded-full transition-all mt-1",
                                                isSelected ? "bg-white opacity-40" : "bg-blue-600 opacity-0 group-hover:opacity-100"
                                            )}></div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Bottom Bar Removed - Content moved to headers */}
            </div>
        );
    }

    // View: Returns Durations
    if (currentView === 'returns-durations') {
        const durations = [
            { label: t('daily'), key: 'daily', icon: ClipboardDocumentCheckIcon, color: 'from-blue-500 to-indigo-600' },
            { label: t('weekly'), key: 'weekly', icon: ChartBarIcon, color: 'from-emerald-500 to-teal-600' },
            { label: t('monthly'), key: 'monthly', icon: PresentationChartLineIcon, color: 'from-amber-500 to-orange-600' },
            { label: t('yearly'), key: 'yearly', icon: PresentationChartLineIcon, color: 'from-purple-500 to-pink-600' }
        ];

        return (
            <div className="space-y-8 animate-fade-in-up">
                {renderHeader(t('total_returns'), isRtl ? 'اختر الفترة الزمنية لإجمالي المرتجعات' : 'Choose the time period for total returns', ArrowPathRoundedSquareIcon)}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {durations.map((dur) => (
                        <button
                            key={dur.key}
                            onClick={() => navigateTo(`returns-picker-${dur.key}`)}
                            className="bg-white dark:bg-[#0a0f1a] rounded-[2rem] border border-gray-100 dark:border-white/5 p-8 shadow-sm hover:shadow-xl transition-all group text-right rtl:text-right ltr:text-left flex flex-col"
                        >
                            <div className={clsx("p-4 rounded-2xl bg-gradient-to-br shadow-lg mb-6 w-fit group-hover:scale-110 transition-transform", dur.color)}>
                                <dur.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-black text-black dark:text-white mb-2">{dur.label}</h3>
                            <div className="mt-auto pt-4 flex justify-end">
                                <div className="p-2 rounded-full bg-gray-50 dark:bg-white/5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <ChevronRightIcon className={clsx("w-5 h-5", isRtl ? "rotate-180" : "")} />
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    if (currentView === 'sales') {
        return (
            <div className="space-y-8 animate-fade-in-up">
                {renderHeader(t('sales_reports'), isRtl ? 'تحليل شامل لأرقام المبيعات وأداء المتجر' : 'Comprehensive analysis of sales figures and store performance', PresentationChartLineIcon)}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {salesSections.map((section) => (
                        <div
                            key={section.id}
                            className="group bg-white dark:bg-[#0a0f1a] rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden"
                        >
                            <div className="p-8 pb-4">
                                <div className="flex items-center justify-between gap-4 mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className={clsx(
                                            "p-4 rounded-2xl bg-gradient-to-br shadow-lg shadow-black/5 group-hover:scale-110 transition-transform duration-500",
                                            section.color
                                        )}>
                                            <section.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-xl font-black text-black dark:text-white leading-tight">
                                            {section.title}
                                        </h3>
                                    </div>
                                    <div className="p-2 rounded-full bg-gray-50 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowTrendingUpIcon className="w-5 h-5 text-black" />
                                    </div>
                                </div>
                                <p className="text-sm text-black dark:text-white font-medium leading-relaxed">
                                    {section.description}
                                </p>
                            </div>

                            <div className="px-4 pb-8">
                                <div className="space-y-1">
                                    {section.items.map((item) => (
                                        <div key={item.key} className="space-y-1">
                                            <button
                                                onClick={() => {
                                                    if (section.id === 'period') {
                                                        navigateTo(`sales-period-picker-${item.key}`);
                                                    } else if (item.key === 'total-returns') {
                                                        navigateTo('returns-durations');
                                                    }
                                                }}
                                                className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group/item"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700 group-hover/item:bg-blue-500 transition-colors"></div>
                                                    <span className="text-sm font-bold text-black dark:text-white group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400">
                                                        {item.label}
                                                    </span>
                                                </div>
                                                <ChevronRightIcon className={clsx(
                                                    "w-4 h-4 text-gray-300 dark:text-black group-hover/item:text-blue-500 transition-all",
                                                    isRtl ? "rotate-180 group-hover/item:-translate-x-1" : "group-hover/item:translate-x-1"
                                                )} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex items-center gap-4 border-b border-gray-100 dark:border-white/5 pb-6">
                <div className="p-3 bg-white dark:bg-[#0a0f1a] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5">
                    <ChartBarIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-black dark:text-white tracking-tight">
                        {t('reports')}
                    </h1>
                    <p className="text-black dark:text-white font-medium mt-1">
                        {isRtl ? 'اختر فئة التقارير التي تود استعراضها' : 'Choose a report category you want to view'}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        disabled={category.disabled}
                        onClick={() => category.id === 'sales' && navigateTo('sales')}
                        className={clsx(
                            "group text-right rtl:text-right ltr:text-left flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 relative overflow-hidden",
                            category.disabled
                                ? "bg-gray-50 dark:bg-white/5 border-gray-100 dark:border-white/5 opacity-70 cursor-not-allowed"
                                : "bg-white dark:bg-[#0a0f1a] border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1"
                        )}
                    >
                        <div className="flex items-center gap-5 mb-6">
                            <div className={clsx(
                                "p-4 rounded-2xl bg-gradient-to-br shadow-lg w-fit transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                                category.color
                            )}>
                                <category.icon className="w-8 h-8 text-white" />
                            </div>

                            <h3 className="text-2xl font-black text-black dark:text-white">
                                {category.title}
                            </h3>
                        </div>
                        <p className="text-sm text-black dark:text-white font-medium leading-relaxed mb-6">
                            {category.description}
                        </p>

                        {!category.disabled && (
                            <div className="mt-auto flex items-center justify-between">
                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold">
                                    {category.count} {isRtl ? 'تقارير' : 'Reports'}
                                </span>
                                <div className="p-2 rounded-full bg-gray-50 dark:bg-white/5 group-hover:bg-blue-600 dark:group-hover:bg-blue-600 transition-colors">
                                    <ChevronRightIcon className={clsx(
                                        "w-5 h-5 text-black group-hover:text-white transition-all",
                                        isRtl ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"
                                    )} />
                                </div>
                            </div>
                        )}

                        {category.disabled && (
                            <div className="mt-auto">
                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-200 dark:bg-white/10 text-black dark:text-white text-xs font-bold">
                                    {isRtl ? 'قريباً' : 'Soon'}
                                </span>
                            </div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ReportsList;
