/**
 * ErrorBoundary — Global error fallback for the CashFlow POS app.
 * Catches unhandled React render errors and displays a recovery UI.
 */

import { ErrorBoundary as ReactErrorBoundary } from 'react-error-boundary';

const ErrorFallback = ({ error, resetErrorBoundary }) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#050810] p-6 font-sans" dir="auto">
            <div className="w-full max-w-md text-center space-y-6">
                {/* Icon */}
                <div className="mx-auto w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                    </svg>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-black text-black dark:text-white">
                    حدث خطأ غير متوقع
                </h1>
                <p className="text-sm text-black dark:text-white">
                    An unexpected error occurred. Please try again.
                </p>

                {/* Error Details (collapsed in production) */}
                <details className="text-start bg-gray-100 dark:bg-white/5 rounded-xl p-4 border border-gray-200 dark:border-white/10">
                    <summary className="cursor-pointer text-sm font-bold text-black dark:text-white select-none">
                        Error Details
                    </summary>
                    <pre className="mt-3 text-xs text-red-600 dark:text-red-400 whitespace-pre-wrap break-words max-h-40 overflow-auto">
                        {error.message}
                    </pre>
                </details>

                {/* Retry Button */}
                <button
                    onClick={resetErrorBoundary}
                    className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-sm shadow-[0_4px_15px_-3px_rgba(6,182,212,0.4)] hover:shadow-[0_8px_25px_-5px_rgba(6,182,212,0.5)] hover:-translate-y-0.5 transition-all active:translate-y-0"
                >
                    إعادة المحاولة — Try Again
                </button>
            </div>
        </div>
    );
};

const AppErrorBoundary = ({ children }) => {
    return (
        <ReactErrorBoundary
            FallbackComponent={ErrorFallback}
            onReset={() => {
                // Clear state / navigate to safe route on retry
                window.location.href = '/';
            }}
            onError={(error, info) => {
                // Log to console (can be extended to external logging)
                console.error('[ErrorBoundary]', error, info.componentStack);
            }}
        >
            {children}
        </ReactErrorBoundary>
    );
};

export default AppErrorBoundary;
