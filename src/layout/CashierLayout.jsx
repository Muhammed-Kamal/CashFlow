import Header from '../components/Header';
import clsx from 'clsx';
import { useLocation } from 'react-router-dom';

const CashierLayout = ({ children }) => {
    const location = useLocation();
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300 flex flex-col font-sans selection:bg-primary/30">
            {/* Header only for Cashier, span full width */}
            <Header isCashier={true} />

            {/* Main Content Area without sidebar padding */}
            <main className={clsx(
                "pt-24 pb-6 px-4 sm:px-6 min-h-screen transition-all duration-300 w-full"
            )}>
                <div key={location.pathname} className="max-w-7xl mx-auto animate-[fadeInUp_0.75s_cubic-bezier(0.4,0,0.2,1)_both]">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default CashierLayout;
