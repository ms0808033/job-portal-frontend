import { create } from 'zustand';

type Role = 'SEEKER' | 'RECRUITER' | null;

interface AuthState {
    isAuthenticated: boolean;
    role: Role;
    user: { name: string; avatarUrl: string } | null;
    login: (role: Role) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    role: null,
    user: null,
    login: (role) => set({
        isAuthenticated: true,
        role,
        user: { name: 'Alex Doe', avatarUrl: 'https://i.pravatar.cc/150?u=alex' }
    }),
    logout: () => set({ isAuthenticated: false, role: null, user: null }),
}));