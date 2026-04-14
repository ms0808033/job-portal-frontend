// src/pages/LandingPage/FeaturedJobs.tsx
import { useQuery } from '@tanstack/react-query';
import { fetchActiveJobs, jobKeys } from '../../lib/api';
import { MapPin, Zap, ExternalLink } from 'lucide-react';

export function FeaturedJobs() {
    const { data: jobs, isLoading } = useQuery({
        queryKey: jobKeys.active,
        queryFn: fetchActiveJobs,
    });

    // Take only the top 3 most recent jobs to keep the UI dense
    const displayJobs = jobs?.slice(0, 3) || [];

    if (isLoading) return null; // Or return a compact skeleton loader
    if (displayJobs.length === 0) return null;

    return (
        <section className="relative z-10 max-w-5xl mx-auto px-6 py-12">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-bold text-slate-900">Actively Hiring</h2>
                    <p className="text-xs text-slate-500">Based on recent real-time requisitions.</p>
                </div>
                <button className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
                    View All <ExternalLink className="w-3 h-3" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {displayJobs.map((job: any) => (
                    <div key={job.id} className="group bg-white border border-slate-200 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-200 transition-all cursor-pointer">
                        <div className="flex justify-between items-start mb-3">
                            <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-xs font-bold text-slate-700">
                                {job.requisition?.tenant?.name?.charAt(0) || 'C'}
                            </div>
                            <span className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                <Zap className="w-3 h-3" /> Fresh
                            </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-brand-600 transition-colors line-clamp-1">{job.publicTitle}</h3>
                        <p className="text-xs font-medium text-slate-500 mb-3">{job.requisition?.tenant?.name || 'Confidential Client'}</p>

                        <div className="flex items-center gap-3 text-xs text-slate-400 border-t border-slate-100 pt-3">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                            <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{job.workMode}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}