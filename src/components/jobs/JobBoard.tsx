// src/components/jobs/JobBoard.tsx
import { useQuery } from '@tanstack/react-query';
import { motion } from 'motion/react';
import { MapPin, Briefcase, Zap, Loader2 } from 'lucide-react';
import { fetchActiveJobs, jobKeys } from '../../lib/api';

export function JobBoard() {
    const { data: jobs, isLoading, error } = useQuery({
        queryKey: jobKeys.active,
        queryFn: fetchActiveJobs,
    });

    if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-brand-600" /></div>;
    if (error) return <div className="text-red-500 text-center p-6">Failed to load jobs. Check backend connection.</div>;
    if (!jobs || jobs.length === 0) return <div className="text-slate-500 text-center p-6">No active jobs found.</div>;

    return (
        <motion.div
            initial="hidden" animate="show"
            variants={{
                show: { transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
            {jobs.map((job: any) => (
                <motion.div
                    key={job.id}
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
                    }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-brand-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                    <div>
                        <div className="mb-4 flex items-start justify-between">
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {job.workMode || 'REMOTE'}
                            </span>
                            <div className="flex items-center space-x-1 rounded-md bg-brand-50 px-2 py-1 text-xs font-bold text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                                <Zap size={14} />
                                <span>New Posting</span>
                            </div>
                        </div>

                        <h3 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">
                            {job.publicTitle}
                        </h3>
                        <p className="mb-4 text-sm font-medium text-brand-600 dark:text-brand-500">
                            {job.requisition?.tenant?.name || 'Top Company'}
                        </p>

                        <div className="mb-6 flex flex-col space-y-2 text-sm text-slate-500 dark:text-slate-400">
                            <span className="flex items-center"><MapPin size={16} className="mr-2" /> {job.location || 'Pan India'}</span>
                            <span className="flex items-center"><Briefcase size={16} className="mr-2" /> Full Time</span>
                        </div>
                    </div>

                    <button className="w-full rounded-xl bg-slate-900 py-2.5 font-medium text-white transition-colors hover:bg-brand-600 dark:bg-slate-800 dark:hover:bg-brand-500">
                        Apply Now
                    </button>
                </motion.div>
            ))}
        </motion.div>
    );
}