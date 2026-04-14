import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Loader2 } from 'lucide-react';

export default function AuthCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const login = useAuthStore(state => state.login);

    useEffect(() => {
        const token = searchParams.get('token');
        const role = searchParams.get('role') as 'SEEKER' | 'RECRUITER';
        const error = searchParams.get('error');

        if (error) {
            console.error("Auth Error:", error);
            navigate('/auth');
            return;
        }

        if (token && role) {
            // Save token to localStorage for persistent sessions
            localStorage.setItem('auth_token', token);

            // Log user into Zustand store
            login(role);

            // Redirect to appropriate dashboard
            navigate(role === 'SEEKER' ? '/jobs' : '/admin');
        } else {
            navigate('/auth');
        }
    }, [searchParams, navigate, login]);

    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50">
            <Loader2 className="w-10 h-10 animate-spin text-emerald-600 mb-4" />
            <h2 className="text-xl font-bold text-slate-900">Authenticating...</h2>
            <p className="text-slate-500">Securely establishing your session.</p>
        </div>
    );
}