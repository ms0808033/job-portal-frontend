import { useQuery } from '@tanstack/react-query';
import { fetchActiveJobs, jobKeys } from '../lib/api';

export default function SeekerDashboard() {
    const { data: jobs, isLoading, error } = useQuery({ queryKey: jobKeys.active, queryFn: fetchActiveJobs });

    if (isLoading) return <p>Loading jobs...</p>;
    if (error) return <p className="text-red-500">Failed to load jobs.</p>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Active Job Postings</h1>
            <div className="grid grid-cols-3 gap-6">
                {jobs?.map((job: any) => (
                    <div key={job.id} className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-xl">{job.publicTitle}</h3>
                        <p className="text-emerald-600 font-medium">{job.requisition?.tenant?.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}