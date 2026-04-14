// src/pages/LandingPage/BentoFeatures.tsx
import { ShieldCheck, Activity, Users, Star } from 'lucide-react';

export function BentoFeatures() {
    return (
        <section className="max-w-5xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
                {/* Feature 1 */}
                <div className="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-end group hover:border-brand-300 transition-colors">
                    <div className="absolute top-6 right-6 w-10 h-10 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Star className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">AI Match Scoring</h3>
                    <p className="text-sm text-slate-500 max-w-sm">Algorithmic resume parsing bypasses manual screening, delivering exact fit alignment.</p>
                </div>

                {/* Feature 2 */}
                <div className="bg-slate-900 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-end">
                    <ShieldCheck className="w-8 h-8 mb-4 text-emerald-400" />
                    <h3 className="text-lg font-bold text-white mb-1">SOC2 Audit Logging</h3>
                    <p className="text-xs text-slate-400">Enterprise compliance built-in.</p>
                </div>

                {/* Feature 3 */}
                <div className="bg-brand-600 rounded-3xl p-6 relative flex flex-col justify-end">
                    <Activity className="w-8 h-8 mb-4 text-brand-100" />
                    <h3 className="text-lg font-bold text-white mb-1">Live Workflows</h3>
                    <p className="text-xs text-brand-100">Customizable kanban pipelines.</p>
                </div>

                {/* Feature 4 */}
                <div className="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 relative flex flex-col justify-end hover:border-blue-300 transition-colors group">
                    <div className="absolute top-6 right-6 w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Users className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">Multi-Tenant RBAC</h3>
                    <p className="text-sm text-slate-500 max-w-md">Secure workspaces for Owners, Hiring Managers, and Interviewers.</p>
                </div>
            </div>
        </section>
    );
}