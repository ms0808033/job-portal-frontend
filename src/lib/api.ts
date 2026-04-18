// src/lib/api.ts
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
    const role = useAuthStore.getState().role;
    // We can pull the real token from localStorage now
    const token = localStorage.getItem('auth_token');

    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    if (role === 'RECRUITER') {
        config.headers['X-Tenant-ID'] = 'mock-tenant-uuid-1234';
    }
    return config;
});

export const jobKeys = {
    active: ['jobs', 'active'] as const,
    requisitions: ['jobs', 'requisitions'] as const,
};

export const fetchActiveJobs = async () => {
    const { data } = await api.get('/jobs/active');
    return data.data;
};

export const createRequisition = async (payload: { internalTitle: string; headcount: number }) => {
    const { data } = await api.post('/jobs/requisitions', payload);
    return data.data;
};

// --- NEW AUTH ROUTES ---
export const sendOtpEmail = async (email: string) => {
    const { data } = await api.post('/auth/otp/send', { email });
    return data;
};

export const verifyOtpCode = async (payload: { email: string; token: string; role: string }) => {
    const { data } = await api.post('/auth/otp/verify', payload);
    return data;
};