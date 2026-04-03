import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getDefaultBranchId } from '../utils/branches';
import { normalizeStoredUser, normalizeStoredUsers } from '../utils/userModel';

// The 6 granular permissions
export const ALL_PERMISSIONS = {
    sales: { key: 'sales', labelAr: 'نقطة البيع', labelEn: 'POS / Sales' },
    reports: { key: 'reports', labelAr: 'التقارير', labelEn: 'Reports' },
    customers: { key: 'customers', labelAr: 'العملاء والموردين', labelEn: 'Customers & Suppliers' },
    products: { key: 'products', labelAr: 'إضافة منتجات', labelEn: 'Add Products' },
    categories: { key: 'categories', labelAr: 'إضافة فئات', labelEn: 'Add Categories' },
    settings: { key: 'settings', labelAr: 'إعدادات التطبيق', labelEn: 'App Settings' },
};

// Default admin user (always present, cannot be deleted)
const DEFAULT_ADMIN = {
    id: 'admin-default',
    name: 'مدير النظام',
    username: 'admin',
    loginCode: 'admin',
    role: 'admin', // 'admin' | 'cashier'
    permissions: Object.keys(ALL_PERMISSIONS), // all permissions
    branchId: getDefaultBranchId(),
    createdAt: new Date().toISOString(),
};

const useUsersStore = create(
    persist(
        (set, get) => ({
            users: [DEFAULT_ADMIN],

            addUser: (userData) => {
                const newUser = normalizeStoredUser({
                    id: `user-${Date.now()}`,
                    createdAt: new Date().toISOString(),
                    permissions: [],
                    ...userData,
                });
                set((state) => ({ users: [...state.users, newUser] }));
                return newUser;
            },

            updateUser: (id, updates) => {
                set((state) => ({
                    users: state.users.map((user) => (
                        user.id === id ? normalizeStoredUser({ ...user, ...updates }) : user
                    )),
                }));
            },

            deleteUser: (id) => {
                if (id === 'admin-default') return;
                set((state) => ({ users: state.users.filter((u) => u.id !== id) }));
            },

            authenticateUser: (username, loginCode, loginType) => {
                const { users } = get();
                const normalizedUsername = username.trim();
                const user = users.find((storedUser) => (
                    storedUser.username === normalizedUsername && storedUser.loginCode === loginCode
                ));

                if (!user) return null;

                if (loginType === 'admin' && user.role !== 'admin') {
                    return { error: 'no_admin_access' };
                }
                if (loginType === 'cashier' && user.role !== 'cashier') {
                    return { error: 'no_cashier_access' };
                }

                return { ...user, permissions: user.permissions || [] };
            },
        }),
        {
            name: 'users-storage-v2', // v2 forces a clean start, avoids old incompatible cache
            onRehydrateStorage: () => (state) => {
                if (!state) return;
                // Ensure default admin always exists
                const hasAdmin = state.users?.some((u) => u.id === 'admin-default');
                if (!hasAdmin) {
                    state.users = [DEFAULT_ADMIN, ...(state.users || [])];
                }
                state.users = normalizeStoredUsers(state.users).map((user) => ({
                    ...user,
                    permissions: user.permissions || [],
                }));
            },
        }
    )
);

export default useUsersStore;
