import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import useUsersStore, { ALL_PERMISSIONS } from '../../store/useUsersStore';
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    UserCircleIcon,
    ShieldCheckIcon,
    CreditCardIcon,
} from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { getBranches, getBranchLabel, getDefaultBranchId, normalizeBranchId } from '../../utils/branches';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';

const PERM_KEYS = Object.keys(ALL_PERMISSIONS);

const emptyForm = {
    name: '',
    username: '',
    loginCode: '',
    role: 'cashier',
    branchId: getDefaultBranchId() || '1',
    permissions: ['sales'],
};

const UsersList = () => {
    const { t } = useTranslation();
    const { users, addUser, updateUser, deleteUser } = useUsersStore();

    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [toast, setToast] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const availableBranches = getBranches();

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 2500);
    };

    const openAdd = () => {
        setEditingUser(null);
        setForm({ ...emptyForm, branchId: getDefaultBranchId() || '1' });
        setShowModal(true);
    };

    const openEdit = (user) => {
        setEditingUser(user);
        setForm({
            name: user.name,
            username: user.username || '',
            loginCode: user.loginCode,
            role: user.role,
            branchId: normalizeBranchId(user.branchId || user.branch) || getDefaultBranchId() || '1',
            permissions: [...user.permissions],
        });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingUser(null);
    };

    const togglePermission = (key) => {
        setForm((prev) => ({
            ...prev,
            permissions: prev.permissions.includes(key)
                ? prev.permissions.filter((p) => p !== key)
                : [...prev.permissions, key],
        }));
    };

    const setRole = (role) => {
        setForm((prev) => ({
            ...prev,
            role,
            permissions: role === 'admin' ? PERM_KEYS : prev.permissions,
        }));
    };

    const toggleAllPermissions = () => {
        const allSelected = form.permissions.length === PERM_KEYS.length;
        setForm(prev => ({
            ...prev,
            permissions: allSelected ? [] : [...PERM_KEYS]
        }));
    };

    const handleSave = () => {
        if (!form.name.trim() || !form.username.trim() || !form.loginCode.trim() || !form.branchId) return;

        if (editingUser) {
            updateUser(editingUser.id, form);
            showToast(t('user_updated'));
        } else {
            addUser(form);
            showToast(t('user_added'));
        }
        closeModal();
    };

    const handleDelete = (id) => {
        if (id === 'admin-default') return;
        deleteUser(id);
        setConfirmDeleteId(null);
        showToast(t('user_deleted'), 'error');
    };

    return (
        <div className="p-4 sm:p-8 min-h-screen relative">

            {/* Toast */}
            {toast && (
                <div className={clsx(
                    'fixed top-20 rtl:left-6 ltr:right-6 z-50 px-5 py-3 rounded-xl font-bold shadow-lg text-white text-sm transition-all duration-300',
                    toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
                )}>
                    {toast.msg}
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black text-black dark:text-white">
                        {t('users_management')}
                    </h1>
                    <p className="text-sm text-black dark:text-white mt-1">
                        {users.length} {t('users')}
                    </p>
                </div>
                <Button onClick={openAdd} icon={PlusIcon}>
                    {t('add_new_user')}
                </Button>
            </div>

            {/* Users Table */}
            <div className="bg-white dark:bg-[#0d1117] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden">
                {users.length === 0 ? (
                    <div className="py-24 text-center text-black">
                        <UserCircleIcon className="w-12 h-12 mx-auto mb-3 opacity-40" />
                        <p className="font-semibold">{t('no_users')}</p>
                    </div>
                ) : (
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-100 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-800/60">
                                <th className="px-5 py-4 text-right font-bold text-black dark:text-white">{t('user_name')}</th>
                                <th className="px-5 py-4 text-right font-bold text-black dark:text-white hidden sm:table-cell">{t('user_phone')}</th>
                                <th className="px-5 py-4 text-right font-bold text-black dark:text-white">{t('user_role')}</th>
                                <th className="px-5 py-4 text-right font-bold text-black dark:text-white hidden md:table-cell">{t('user_permissions')}</th>
                                <th className="px-5 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700/40">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={clsx(
                                                'w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg',
                                                user.role === 'admin' ? 'bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-cyan-500/20' : 'bg-gradient-to-br from-purple-500 to-pink-600 shadow-purple-500/20'
                                            )}>
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-bold text-black dark:text-white">{user.name}</div>
                                                <div className="text-xs text-black sm:hidden">{user.username}</div>
                                                <div className="text-xs text-black mt-1">
                                                    {getBranchLabel(
                                                        availableBranches.find((branch) => String(branch.id) === normalizeBranchId(user.branchId || user.branch)),
                                                        t
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-black dark:text-white hidden sm:table-cell font-mono">{user.username}</td>
                                    <td className="px-5 py-4">
                                        <span className={clsx(
                                            'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold',
                                            user.role === 'admin'
                                                ? 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-400'
                                                : 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400'
                                        )}>
                                            {user.role === 'admin' ? <ShieldCheckIcon className="w-3.5 h-3.5" /> : <CreditCardIcon className="w-3.5 h-3.5" />}
                                            {user.role === 'admin' ? t('user_role_admin') : t('user_role_cashier')}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 hidden md:table-cell">
                                        <div className="flex flex-wrap gap-1.5">
                                            {(user.permissions || []).map((p) => (
                                                <span key={p} className="px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-gray-800 text-black dark:text-white text-xs font-bold border border-gray-200 dark:border-white/5">
                                                    {t(`perm_${p}`)}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-1 justify-end">
                                            <Button variant="ghost" size="sm" onClick={() => openEdit(user)} icon={PencilSquareIcon} />
                                            {user.id !== 'admin-default' && (
                                                <Button variant="ghost" size="sm" className="hover:text-red-500" onClick={() => setConfirmDeleteId(user.id)} icon={TrashIcon} />
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Add / Edit Modal */}
            <Modal
                isOpen={showModal}
                onClose={closeModal}
                title={editingUser ? t('edit_user') : t('add_new_user')}
                footer={
                    <div className="flex items-center gap-3">
                        <Button variant="secondary" fullWidth onClick={closeModal}>
                            {t('cancel')}
                        </Button>
                        <Button
                            fullWidth
                            onClick={handleSave}
                            disabled={!form.name.trim() || !form.username.trim() || !form.loginCode.trim() || !form.branchId}
                        >
                            {t('save_user')}
                        </Button>
                    </div>
                }
            >
                <div className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('user_name')}</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all"
                            placeholder={t('user_name')}
                        />
                    </div>

                    {/* Login Code */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('user_phone')}</label>
                            <input
                                type="text"
                                value={form.username}
                                onChange={(e) => setForm({ ...form, username: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all font-mono"
                                placeholder={t('username')}
                                dir="ltr"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('user_login_code')}</label>
                            <input
                                type="text"
                                value={form.loginCode}
                                onChange={(e) => setForm({ ...form, loginCode: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/5 text-black dark:text-white focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 outline-none transition-all font-mono tracking-widest"
                                placeholder="e.g. 1234"
                                dir="ltr"
                            />
                        </div>
                    </div>

                    {/* Branch Selection */}
                    <div>
                        <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('branch')}</label>
                        <div className="grid grid-cols-2 gap-3">
                            {availableBranches.map((branch, index) => {
                                const currentBranchId = String(branch.id);
                                return (
                                    <button
                                        key={currentBranchId}
                                        type="button"
                                        onClick={() => setForm({ ...form, branchId: currentBranchId })}
                                        className={clsx(
                                            "py-3 px-4 rounded-xl border font-bold text-sm transition-all text-right",
                                            form.branchId === currentBranchId
                                                ? "bg-cyan-600 text-white border-cyan-500 shadow-md"
                                                : "bg-gray-50/50 dark:bg-white/5 text-black border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10"
                                        )}
                                    >
                                        {getBranchLabel(branch, t, index)}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block text-sm font-bold text-black dark:text-white mb-2">{t('user_role')}</label>
                        <div dir="ltr" className="flex rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden bg-gray-50/50 dark:bg-white/5">
                            <button
                                type="button"
                                onClick={() => setRole('admin')}
                                disabled={editingUser?.id === 'admin-default'}
                                className={clsx(
                                    'flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold transition-all',
                                    form.role === 'admin' ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-500 dark:text-gray-400 opacity-60 hover:opacity-100 hover:bg-gray-100 dark:hover:bg-white/5'
                                )}
                            >
                                <ShieldCheckIcon className="w-4 h-4" />
                                {t('user_role_admin')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('cashier')}
                                disabled={editingUser?.id === 'admin-default'}
                                className={clsx(
                                    'flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold transition-all',
                                    form.role === 'cashier' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-500 dark:text-gray-400 opacity-60 hover:opacity-100 hover:bg-gray-100 dark:hover:bg-white/5'
                                )}
                            >
                                <CreditCardIcon className="w-4 h-4" />
                                {t('user_role_cashier')}
                            </button>
                        </div>
                    </div>

                    {/* Permissions */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <label className="text-sm font-bold text-black dark:text-white">{t('user_permissions')}</label>
                            <button
                                type="button"
                                onClick={toggleAllPermissions}
                                className={clsx(
                                    "text-xs font-bold px-3 py-1.5 rounded-lg border transition-all active:scale-95",
                                    form.permissions.length === PERM_KEYS.length
                                        ? "bg-red-50 dark:bg-red-900/20 text-red-600 border-red-200 dark:border-red-900/50"
                                        : "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 border-emerald-200 dark:border-emerald-900/50"
                                )}
                            >
                                {form.permissions.length === PERM_KEYS.length ? t('unselect_all') : t('select_all')}
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {PERM_KEYS.map((key) => {
                                const active = form.permissions.includes(key);
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => togglePermission(key)}
                                        className={clsx(
                                            'flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-bold transition-all text-right',
                                            active
                                                ? 'border-emerald-500/60 bg-emerald-50/50 dark:bg-emerald-900/10 text-emerald-700 dark:text-emerald-400'
                                                : 'border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/5 text-black hover:border-gray-300'
                                        )}
                                    >
                                        <div className={clsx(
                                            'w-4 h-4 rounded flex-shrink-0 flex items-center justify-center border-2 transition-all',
                                            active ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 dark:border-white/30'
                                        )}>
                                            {active && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                                        </div>
                                        {t(`perm_${key}`)}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Delete Confirm Modal */}
            <Modal
                isOpen={!!confirmDeleteId}
                onClose={() => setConfirmDeleteId(null)}
                title={t('delete_user')}
                maxWidth="max-w-sm text-center"
            >
                <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4 text-red-500 shadow-lg shadow-red-500/10">
                    <TrashIcon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-black dark:text-white mb-2">{t('are_you_sure')}</h3>
                <p className="text-sm text-black dark:text-white mb-6">{t('confirm_delete_user')}</p>
                <div className="flex gap-3">
                    <Button variant="secondary" fullWidth onClick={() => setConfirmDeleteId(null)}>
                        {t('cancel')}
                    </Button>
                    <Button variant="danger" fullWidth onClick={() => handleDelete(confirmDeleteId)}>
                        {t('delete_user')}
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default UsersList;
