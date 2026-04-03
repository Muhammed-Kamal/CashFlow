import { PrinterIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import { formatBranchAddress } from '../../../utils/branches';

export const TestPrintModal = ({ 
    isOpen, 
    onClose, 
    t, 
    i18n, 
    printSettings, 
    invoiceFooter, 
    branches,
    showNotification
}) => {
    if (!isOpen) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={t('test_print_preview')}
            maxWidth="max-w-sm"
            footer={
                <div className="flex gap-3">
                    <Button variant="secondary" fullWidth onClick={onClose}>
                        {t('cancel')}
                    </Button>
                    <Button 
                        variant="success" 
                        fullWidth 
                        onClick={() => {
                            onClose();
                            showNotification(t('test_print_sent'));
                        }}
                        icon={PrinterIcon}
                    >
                        {t('test_print')}
                    </Button>
                </div>
            }
        >
            <div className="p-2">
                <div className={clsx(
                    'mx-auto bg-white border border-gray-200 shadow-sm p-5 text-xs text-black font-mono leading-relaxed rounded-sm',
                    printSettings.paperSize === '58' ? 'max-w-[210px]' : 'max-w-[300px]'
                )} dir="rtl">
                    {/* Header: Logo + Store Name */}
                    <div className="text-center mb-3">
                        {printSettings.printLogo && (
                            <img
                                src="/logo.png"
                                alt="Store Logo"
                                className="w-16 h-16 rounded-full object-cover mx-auto mb-2 border-2 border-gray-200"
                                onError={(e) => { e.target.style.display = 'none'; }}
                            />
                        )}
                        <div className="font-black text-base tracking-wide">GigaByte</div>
                        <div className="text-[10px] text-black font-medium mt-0.5">
                            {i18n.language === 'ar' ? 'للمستلزمات الإلكترونية' : 'Electronics & Accessories'}
                        </div>
                    </div>

                    <div className="border-t-2 border-gray-800 my-2" />

                    <div className="text-center text-[10px] text-black font-bold mb-1">#INV-00142</div>
                    <div className="text-center text-[11px] font-semibold text-black mb-0.5" dir="ltr">
                        {new Date().toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>
                    <div className="text-center text-[11px] font-semibold text-black mb-2" dir="ltr">
                        {new Date().toLocaleTimeString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                    </div>

                    <div className="border-t border-dashed border-gray-300 my-2" />

                    {/* Items */}
                    <div className="flex items-center text-[10px] font-black text-black mb-1.5 pb-1 border-b border-gray-200">
                        <span className="flex-1 text-right">{i18n.language === 'ar' ? 'الصنف' : 'Item'}</span>
                        <span className="w-10 text-center">{i18n.language === 'ar' ? 'الكمية' : 'Qty'}</span>
                        <span className="flex-1 text-left">{i18n.language === 'ar' ? 'المبلغ' : 'Amount'}</span>
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex items-center text-[11px]">
                            <span className="flex-1 text-right">كابل HDMI</span>
                            <span className="w-10 text-center text-black">1</span>
                            <span className="flex-1 text-left font-bold">85.00</span>
                        </div>
                        <div className="flex items-center text-[11px]">
                            <span className="flex-1 text-right">ماوس لاسلكي</span>
                            <span className="w-10 text-center text-black">1</span>
                            <span className="flex-1 text-left font-bold">250.00</span>
                        </div>
                    </div>

                    <div className="border-t-2 border-gray-800 my-2" />

                    <div className="flex justify-between font-black text-sm">
                        <span>335.00 {i18n.language === 'ar' ? 'ج.م' : 'EGP'}</span>
                        <span>{i18n.language === 'ar' ? 'الإجمالي' : 'Total'}</span>
                    </div>

                    <div className="border-t-2 border-gray-800 my-3" />

                    {/* Footer */}
                    <div className="text-center space-y-1.5">
                        <div className="text-[10px] font-bold text-black">
                            {invoiceFooter || (i18n.language === 'ar' ? 'شكراً لتسوقكم معنا' : 'Thank you for shopping with us')}
                        </div>
                        {branches.length > 0 && (
                            <div className="text-[10px] font-semibold text-black text-center py-0.5 border-y-2 border-gray-800 my-1">
                                {formatBranchAddress(branches[0])}
                            </div>
                        )}
                        {branches.filter(b => b.phone || b.phone2).map((b, idx) => (
                            <div key={idx} className="space-y-0.5">
                                {b.phone && <div className="text-[10px] font-semibold text-black" dir="ltr">📞 {b.phone}</div>}
                                {b.phone2 && <div className="text-[10px] font-semibold text-black" dir="ltr">📞 {b.phone2}</div>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Modal>
    );
};
