import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { Briefcase, Bell } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export const Route = createRootRoute({
    component: RootLayout,
});

function RootLayout() {
    const { isAuthenticated, role, user, logout } = useAuthStore();

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-50">
            {/* Glassmorphic Navigation */}
            <nav className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/80 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/80">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2 text-brand-600 dark:text-brand-500">
                            <Briefcase className="h-6 w-6" />
                            <span className="text-xl font-bold tracking-tight">TalentSync</span>
                        </Link>

                        {isAuthenticated && role === 'SEEKER' && (
                            <div className="hidden space-x-6 md:flex">
                                <Link to="/" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Find Jobs</Link>
                                <Link to="/" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Applications</Link>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {!isAuthenticated ? (
                            <div className="space-x-4">
                                <button className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Log in</button>
                                <button className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-500">Sign up</button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <button className="text-slate-400 hover:text-slate-500">
                                    <Bell className="h-5 w-5" />
                                </button>
                                <div className="h-8 w-8 overflow-hidden rounded-full border border-slate-200 dark:border-slate-800">
                                    <img src={user?.avatarUrl} alt="Profile" className="h-full w-full object-cover" />
                                </div>
                                <button onClick={logout} className="text-sm text-red-500 hover:text-red-600">Logout</button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Page Content */}
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <Outlet />
            </main>
        </div>
    );
}