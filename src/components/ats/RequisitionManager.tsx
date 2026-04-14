// src/components/ats/RequisitionManager.tsx
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createRequisition, jobKeys } from '../../lib/api';
import { Plus, Building, Users } from 'lucide-react';
import { motion } from 'motion/react';

export function RequisitionManager() {
    const queryClient = useQueryClient();
    const [title, setTitle] = useState('');
    const [headcount, setHeadcount] = useState(1);

    const mutation = useMutation({
        mutationFn: createRequisition,
        onSuccess: () => {
            setTitle('');
            setHeadcount(1);
            alert("Requisition Created Successfully!");
            // queryClient.invalidateQueries({ queryKey: jobKeys.requisitions });
        },
        onError: () => alert("Failed to create requisition. Ensure backend is running.")
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title) return;
        mutation.mutate({ internalTitle: title, headcount: Number(headcount) });
    };

    return (
        <div className="mx-auto max-w-2xl">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Internal Requisitions</h2>
                    <p className="text-slate-500">Create headcount requests before publishing to the job board.</p>
                </div>
            </div>

            <motion.form
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
                <div className="mb-6 grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Internal Job Title</label>
                        <div className="relative">
                            <Building className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Senior Frontend Dev (Q3)"
                                className="w-full rounded-xl border border-slate-300 bg-transparent py-2.5 pl-10 pr-4 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:focus:border-brand-500"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Headcount Needed</label>
                        <div className="relative">
                            <Users className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="number"
                                min="1"
                                value={headcount}
                                onChange={(e) => setHeadcount(Number(e.target.value))}
                                className="w-full rounded-xl border border-slate-300 bg-transparent py-2.5 pl-10 pr-4 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:focus:border-brand-500"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 font-semibold text-white transition-all hover:bg-brand-500 disabled:opacity-50"
                >
                    {mutation.isPending ? "Processing..." : <><Plus className="h-5 w-5" /> Open Requisition</>}
                </button>
            </motion.form>
        </div>
    );
}