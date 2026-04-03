import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { normalizeStoredUser } from '../utils/userModel';

const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            login: (userData) => set({ user: normalizeStoredUser(userData), isAuthenticated: true }),
            logout: () => set({ user: null, isAuthenticated: false }),
        }),
        {
            name: 'auth-storage',
            onRehydrateStorage: () => (state) => {
                if (!state?.user) return;
                state.user = normalizeStoredUser(state.user);
            },
        }
    )
);

export default useAuthStore;
