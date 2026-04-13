import { motion } from 'motion/react';
import { MoreHorizontal, Paperclip, Star, Clock } from 'lucide-react';

interface ApplicantCardProps {
    applicant: {
        id: string;
        name: string;
        role: string;
        matchScore: number;
        appliedAt: string;
        avatarUrl: string;
        attachments: number;
    };
    index: number;
}

export function ApplicantCard({ applicant, index }: ApplicantCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 24 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
            {/* Header: Avatar, Name & Options */}
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <img
                        src={applicant.avatarUrl}
                        alt={applicant.name}
                        className="h-10 w-10 rounded-full border border-slate-100 object-cover dark:border-slate-800"
                    />
                    <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {applicant.name}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {applicant.role}
                        </p>
                    </div>
                </div>
                <button className="rounded-md p-1 text-slate-400 opacity-0 transition-opacity hover:bg-slate-100 group-hover:opacity-100 dark:hover:bg-slate-800">
                    <MoreHorizontal className="h-4 w-4" />
                </button>
            </div>

            {/* AI Match Score Badge */}
            <div className="mt-1 flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <Star className="h-3 w-3 fill-emerald-500 text-emerald-500" />
                    {applicant.matchScore}% AI Match
                </div>
            </div>

            {/* Footer Details */}
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <div className="flex items-center gap-1.5 hover:text-indigo-600 cursor-pointer transition-colors">
                    <Paperclip className="h-3.5 w-3.5" />
                    <span>{applicant.attachments} files</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{applicant.appliedAt}</span>
                </div>
            </div>
        </motion.div>
    );
}