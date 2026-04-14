// src/components/Layout.tsx
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Briefcase, Bell } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export default function Layout() {
    const { isAuthenticated, role, user, logout } = useAuthStore();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link to="/" className="flex items-center gap-2 text-emerald-600">
                        <Briefcase className="h-6 w-6" />
                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            Talent<span className="text-emerald-600">Sync</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-4">
                        {!isAuthenticated ? (
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => navigate('/auth')}
                                    className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
                                >
                                    Log in
                                </button>
                                <button
                                    onClick={() => navigate('/auth')}
                                    className="px-5 py-2 text-sm font-bold text-white bg-slate-900 rounded-xl hover:bg-emerald-600 transition-all shadow-sm"
                                >
                                    Sign up
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wider">
                                    {role}
                                </span>
                                <button className="text-slate-400 hover:text-emerald-600 transition-colors">
                                    <Bell className="h-5 w-5" />
                                </button>
                                <img src={user?.avatarUrl} alt="Profile" className="h-8 w-8 rounded-full border border-slate-200" />
                                <button onClick={() => { logout(); navigate('/'); }} className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors">
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
            <main className="mx-auto max-w-7xl">
                <Outlet />
            </main>
        </div>
    );
}