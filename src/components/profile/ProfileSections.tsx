import { FileText, Download, Upload, Briefcase, GraduationCap, Plus, Edit2 } from 'lucide-react';

const SectionHeader = ({ title, onAdd, onEdit }: { title: string, onAdd?: () => void, onEdit?: () => void }) => (
    <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <div className="flex gap-2">
            {onAdd && <button className="text-emerald-600 hover:text-emerald-700 p-1"><Plus className="w-4 h-4" /></button>}
            {onEdit && <button className="text-slate-400 hover:text-emerald-600 p-1"><Edit2 className="w-4 h-4" /></button>}
        </div>
    </div>
);

export function ResumeSection() {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <SectionHeader title="Resume" />
            <p className="text-sm text-slate-500 mb-4">Resume is the most important document recruiters look for. Recruiters generally do not look at profiles without resumes.</p>

            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 text-sm">Mohd_Sahil_Resume.pdf</p>
                        <p className="text-xs text-slate-400">Uploaded on Apr 15, 2026</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><Download className="w-4 h-4" /></button>
                </div>
            </div>

            <button className="w-full mt-3 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:border-emerald-500 hover:text-emerald-600 transition-colors flex items-center justify-center gap-2">
                <Upload className="w-4 h-4" /> Update Resume
            </button>
        </div>
    );
}

export function SkillsSection() {
    const skills = ['React.js', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Express', 'Tailwind CSS', 'GSAP'];

    return (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <SectionHeader title="Key Skills" onAdd={() => { }} onEdit={() => { }} />
            <div className="flex flex-wrap gap-2 mt-2">
                {skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:border-emerald-300 hover:bg-emerald-50 transition-colors cursor-pointer">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

export function ExperienceSection() {
    const experiences = [
        { id: 1, role: 'Full Stack Engineer', company: 'Finwell Growth Solutions Pvt Ltd', duration: 'Sep 2025 - Present', desc: 'Developing comprehensive Business Automation Systems including HR, attendance, and financial reporting modules.' },
        { id: 2, role: 'Software Developer', company: 'Rachit Agarwal and Associates', duration: 'Nov 2025 - Mar 2026', desc: 'Built a custom React-based Profit and Loss dashboard integrated with Tally JSON data.' }
    ];

    return (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <SectionHeader title="Employment" onAdd={() => { }} />
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                {experiences.map((exp) => (
                    <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-slate-500 group-hover:text-emerald-600 group-hover:bg-emerald-50 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm transition-colors z-10">
                            <Briefcase className="w-4 h-4" />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-slate-100 bg-slate-50 shadow-sm">
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-bold text-slate-900 text-sm">{exp.role}</h4>
                                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{exp.duration}</span>
                            </div>
                            <p className="text-xs font-medium text-slate-500 mb-2">{exp.company}</p>
                            <p className="text-xs text-slate-600 leading-relaxed">{exp.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function EducationSection() {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <SectionHeader title="Education" onAdd={() => { }} />
            <div className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="font-bold text-slate-900">Bachelor of Technology - Computer Science</h4>
                    <p className="text-sm font-medium text-slate-500">APJ Abdul Kalam Technological University</p>
                    <p className="text-xs text-slate-400 mt-1">2021 - 2025 | Full Time</p>
                </div>
            </div>
        </div>
    );
}