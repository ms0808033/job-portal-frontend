import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuthStore } from '../store/useAuthStore';
import { JobBoard } from '../components/jobs/JobBoard';
import { Briefcase, FileText, User, TrendingUp, CheckCircle, Clock, MapPin, Building, ChevronRight } from 'lucide-react';
import { SeekerProfile } from '../components/profile/SeekerProfile';
// Mock Data for Applications Pipeline
const MOCK_APPLICATIONS = [
    { id: 1, role: 'Senior React Developer', company: 'TechCorp India', status: 'INTERVIEW', date: '2 days ago', location: 'Remote', salary: '₹25L - ₹35L' },
    { id: 2, role: 'Full Stack Engineer', company: 'Finwell Growth Solutions', status: 'APPLIED', date: '5 days ago', location: 'Noida, UP', salary: '₹18L - ₹24L' },
    { id: 3, role: 'Backend Node.js Dev', company: 'Global SaaS Inc', status: 'REJECTED', date: '1 week ago', location: 'Bangalore', salary: '₹20L - ₹28L' },
];

export default function SeekerDashboard() {
    const { user } = useAuthStore();
    const [activeTab, setActiveTab] = useState<'DISCOVER' | 'APPLICATIONS' | 'PROFILE'>('DISCOVER');

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'INTERVIEW': return 'bg-blue-50 text-blue-600 border-blue-200';
            case 'APPLIED': return 'bg-amber-50 text-amber-600 border-amber-200';
            case 'REJECTED': return 'bg-red-50 text-red-600 border-red-200';
            default: return 'bg-slate-50 text-slate-600 border-slate-200';
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] p-4 md:p-8 relative">
            {/* Ambient Dashboard Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-400/10 rounded-[100%] blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">

                {/* 1. Header & Welcome Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                            className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight"
                        >
                            Welcome back, <span className="text-emerald-600">{user?.name?.split(' ')[0] || 'Candidate'}</span>
                        </motion.h1>
                        <p className="text-slate-500 font-medium mt-1">Here is what's happening with your job search today.</p>
                    </div>
                </div>

                {/* 2. Quick Stats Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
                >
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Active Applications</p>
                            <p className="text-3xl font-black text-slate-900">12</p>
                        </div>
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                            <FileText className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Profile Views</p>
                            <p className="text-3xl font-black text-slate-900">48</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Interview Invites</p>
                            <p className="text-3xl font-black text-slate-900">2</p>
                        </div>
                        <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                    </div>
                </motion.div>

                {/* 3. Navigation Tabs */}
                <div className="flex gap-2 p-1 bg-slate-200/50 backdrop-blur-sm rounded-2xl mb-8 w-full md:w-fit">
                    <button
                        onClick={() => setActiveTab('DISCOVER')}
                        className={`flex-1 md:flex-none px-6 py-2.5 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'DISCOVER' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <Briefcase className="w-4 h-4" /> Discover Jobs
                    </button>
                    <button
                        onClick={() => setActiveTab('APPLICATIONS')}
                        className={`flex-1 md:flex-none px-6 py-2.5 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'APPLICATIONS' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <FileText className="w-4 h-4" /> Applications
                    </button>
                    <button
                        onClick={() => setActiveTab('PROFILE')}
                        className={`hidden md:flex flex-none px-6 py-2.5 text-sm font-bold rounded-xl transition-all items-center justify-center gap-2 ${activeTab === 'PROFILE' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <User className="w-4 h-4" /> My Profile
                    </button>
                </div>

                {/* 4. Tab Content Area */}
                <div className="min-h-[500px]">
                    <AnimatePresence mode="wait">

                        {/* DISCOVER TAB */}
                        {activeTab === 'DISCOVER' && (
                            <motion.div
                                key="discover"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-bold text-slate-900">Recommended for You</h2>
                                </div>
                                {/* Your existing JobBoard component renders perfectly here */}
                                <JobBoard />
                            </motion.div>
                        )}

                        {/* APPLICATIONS TAB */}
                        {activeTab === 'APPLICATIONS' && (
                            <motion.div
                                key="applications"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                                className="space-y-4"
                            >
                                {MOCK_APPLICATIONS.map((app) => (
                                    <div key={app.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-lg font-black text-slate-400 group-hover:text-emerald-600 transition-colors">
                                                {app.company.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900 text-lg">{app.role}</h3>
                                                <div className="flex items-center gap-3 mt-1 text-sm text-slate-500 font-medium">
                                                    <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {app.company}</span>
                                                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {app.location}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                                            <div className="text-right">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(app.status)}`}>
                                                    {app.status === 'INTERVIEW' && <Clock className="w-3.5 h-3.5" />}
                                                    {app.status === 'APPLIED' && <CheckCircle className="w-3.5 h-3.5" />}
                                                    {app.status}
                                                </span>
                                                <p className="text-xs text-slate-400 font-medium mt-2">Applied {app.date}</p>
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                                                <ChevronRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        )}

                        {activeTab === 'PROFILE' && (
                            <SeekerProfile key="profile" />
                        )}


                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}