import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';
import AppErrorBoundary from './components/ErrorBoundary.jsx';
import './index.css';
import './i18n/i18n'; // Ensure i18n initializes

// One-time migration: remove stale localStorage keys from older app versions
if (localStorage.getItem('users-storage')) {
    localStorage.removeItem('users-storage');
}

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AppErrorBoundary>
            <QueryClientProvider client={queryClient}>
                <App />
            </QueryClientProvider>
        </AppErrorBoundary>
    </React.StrictMode>,
);
