import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import clsx from 'clsx';
import { useLocation } from 'react-router-dom';

const AdminLayout = ({ children }) => {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300 flex flex-col font-sans selection:bg-primary/30">
            <Sidebar />
            <Header />

            {/* Main Content Area */}
            <main className={clsx(
                "pt-24 pb-6 px-4 sm:px-6 min-h-screen transition-all duration-300 w-full rtl:md:pr-64 ltr:md:pl-64"
            )}>
                <div key={location.pathname} className="max-w-7xl mx-auto animate-[fadeInUp_0.75s_cubic-bezier(0.4,0,0.2,1)_both]">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
