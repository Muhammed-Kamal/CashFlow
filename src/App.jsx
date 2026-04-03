import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useThemeStore from './store/useThemeStore';
import useAuthStore from './store/useAuthStore';
import { useTranslation } from 'react-i18next';

// Layouts
import AdminLayout from './layout/AdminLayout';
import CashierLayout from './layout/CashierLayout';

// Pages
import Login from './pages/Login';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import Home from './pages/dashboard/Home';
import POSScreen from './pages/pos/POSScreen';
import Settings from './pages/dashboard/Settings';
import UsersList from './pages/dashboard/UsersList';
import SuppliersList from './pages/dashboard/SuppliersList';
import PurchasesList from './pages/dashboard/PurchasesList';
import ReportsList from './pages/dashboard/ReportsList';
import StoreSettings from './pages/dashboard/StoreSettings';
import ProductsList from './pages/dashboard/ProductsList';
const CustomersList = () => { const { t } = useTranslation(); return <div className="p-8"><h1 className="text-2xl font-bold">{t('customers_list')}</h1></div>; };

// Route Guard Component
const ProtectedRoute = ({ children, allowedRoles }) => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const user = useAuthStore((state) => state.user);

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        // If cashier tries to access dashboard, redirect to POS
        if (user?.role === 'Cashier') return <Navigate to="/pos" replace />;
        return <Navigate to="/dashboard" replace />;
    }

    if (user?.role === 'Admin') {
        return <AdminLayout>{children}</AdminLayout>;
    } else {
        return <CashierLayout>{children}</CashierLayout>;
    }
};

function App() {
    const isDark = useThemeStore((state) => state.isDark);
    const { i18n } = useTranslation();

    useEffect(() => {
        const isArabic = i18n.language === 'ar';
        document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
        document.documentElement.lang = isArabic ? 'ar' : 'en';
        document.body.style.fontFamily = isArabic ? "'Tajawal', sans-serif" : "'Inter', sans-serif";
    }, [i18n.language]);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />

                {/* Protected Routes inside MainLayout */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route path="/home" element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                } />

                <Route path="/dashboard" element={
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <DashboardOverview />
                    </ProtectedRoute>
                } />

                <Route path="/pos" element={
                    <ProtectedRoute allowedRoles={['Admin', 'Cashier']}>
                        <POSScreen />
                    </ProtectedRoute>
                } />

                <Route path="/purchases" element={
                    <ProtectedRoute allowedRoles={['Admin', 'Cashier']}>
                        <PurchasesList />
                    </ProtectedRoute>
                } />

                <Route path="/products" element={
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <ProductsList />
                    </ProtectedRoute>
                } />

                <Route path="/customers" element={
                    <ProtectedRoute allowedRoles={['Admin', 'Cashier']}>
                        <CustomersList />
                    </ProtectedRoute>
                } />

                <Route path="/suppliers" element={
                    <ProtectedRoute allowedRoles={['Admin', 'Cashier']}>
                        <SuppliersList />
                    </ProtectedRoute>
                } />

                <Route path="/reports" element={
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <ReportsList />
                    </ProtectedRoute>
                } />

                <Route path="/users" element={
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <UsersList />
                    </ProtectedRoute>
                } />

                <Route path="/settings" element={
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <Settings />
                    </ProtectedRoute>
                } />

                <Route path="/store-settings" element={
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <StoreSettings />
                    </ProtectedRoute>
                } />

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
