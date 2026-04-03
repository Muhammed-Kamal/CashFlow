import { XMarkIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

const Modal = ({ isOpen, onClose, title, children, footer, maxWidth = 'max-w-lg' }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
            <div className={clsx(
                "bg-white dark:bg-[#0d1117] rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 w-full overflow-hidden animate-[fadeInUp_0.3s_ease-out]",
                maxWidth
            )}>
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2">
                    <h2 className="text-xl font-black text-black dark:text-white tracking-tight">
                        {title}
                    </h2>
                    <button 
                        onClick={onClose} 
                        className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 text-black hover:text-black dark:hover:text-white transition-all active:scale-90"
                    >
                        <XMarkIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 overflow-y-auto max-h-[75vh] scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-white/10">
                    {children}
                </div>

                {/* Modal Footer */}
                {footer && (
                    <div className="p-6 border-t border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-black/10">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;
