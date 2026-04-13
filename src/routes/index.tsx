import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'motion/react';
import { useAuthStore } from '../store/useAuthStore';
import { ArrowRight, Building, Search } from 'lucide-react';

export const Route = createFileRoute('/')({
    component: HomePage,
});

function HomePage() {
    const { login } = useAuthStore();

    return (
        <div className="flex flex-col items-center justify-center pt-20 pb-32 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm text-brand-600 dark:border-brand-900/50 dark:bg-brand-900/20 dark:text-brand-400"
            >
                <span className="flex h-2 w-2 rounded-full bg-brand-600 mr-2 animate-pulse"></span>
                The Next Generation Hiring Ecosystem
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-8 max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl dark:text-white"
            >
                Find your next <span className="text-brand-600 dark:text-brand-500">opportunity.</span><br />
                Build your dream <span className="text-indigo-600 dark:text-indigo-500">team.</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400"
            >
                A unified platform where top talent meets world-class companies.
                Powered by AI-driven matching and a seamless application lifecycle.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center"
            >
                <button
                    onClick={() => login('SEEKER')}
                    className="group flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all hover:bg-brand-500 hover:shadow-brand-500/25"
                >
                    <Search className="h-5 w-5" />
                    I'm looking for a job
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                    onClick={() => login('RECRUITER')}
                    className="group flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-900 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:hover:border-slate-700 dark:hover:bg-slate-900"
                >
                    <Building className="h-5 w-5 text-slate-500" />
                    I'm hiring talent
                </button>
            </motion.div>
        </div>
    );
}