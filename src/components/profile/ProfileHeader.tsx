import { MapPin, Phone, Mail, Edit2, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export function ProfileHeader() {
    const { user } = useAuthStore();
    const profileCompleteness = 75; // Mock percentage

    return (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-slate-900 to-emerald-900" />

            <button className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-colors">
                <Edit2 className="w-4 h-4" />
            </button>

            <div className="relative mt-8 flex flex-col md:flex-row gap-6 items-start md:items-end">
                <div className="w-28 h-28 bg-white rounded-2xl p-1 shadow-lg shrink-0">
                    <img
                        src={user?.avatarUrl || "https://i.pravatar.cc/150?u=a042581f4e29026024d"}
                        alt="Profile"
                        className="w-full h-full object-cover rounded-xl"
                    />
                </div>

                <div className="flex-1 w-full">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                                {user?.name || 'Mohd Sahil'}
                                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            </h2>
                            <p className="text-slate-600 font-medium text-sm mt-1">Full Stack Developer | React & Node.js Expert</p>
                        </div>

                        {/* Profile Completeness Bar */}
                        <div className="w-full md:w-48 bg-slate-50 p-3 rounded-xl border border-slate-100">
                            <div className="flex justify-between text-xs font-bold mb-2">
                                <span className="text-slate-500">Profile Completeness</span>
                                <span className="text-emerald-600">{profileCompleteness}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${profileCompleteness}%` }} />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 font-medium">
                        <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" /> Noida, Uttar Pradesh</span>
                        <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-slate-400" /> +91 98765 43210</span>
                        <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-slate-400" /> ms0808033@gmail.com</span>
                    </div>
                </div>
            </div>
        </div>
    );
}