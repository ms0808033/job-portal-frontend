import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Briefcase,
  ChevronRight,
  Video,
  Search,
  MapPin,
  Clock,
  Sparkles,
  PhoneCall,
  FileText
} from 'lucide-react';

const queryClient = new QueryClient();

const TopNav = () => (
  <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
    <div className="container mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-emerald-600 text-white p-2 rounded-xl">
          <Briefcase className="w-6 h-6" />
        </div>
        <span className="font-bold text-2xl tracking-tight text-slate-900">
          GetWork<span className="text-emerald-600">.</span>
        </span>
      </div>
      <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
        <a href="#" className="hover:text-emerald-600 transition-colors">Jobs</a>
        <a href="#" className="hover:text-emerald-600 transition-colors flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          Live Rooms
        </a>
        <a href="#" className="hover:text-emerald-600 transition-colors">Mentorship</a>
        <a href="#" className="hover:text-emerald-600 transition-colors">AI Resume</a>
      </nav>
      <div className="flex items-center gap-4">
        <button className="font-medium text-slate-600 hover:text-emerald-600 transition-colors">Log In</button>
        <button className="px-5 py-2.5 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-600/20 transition-all">
          Sign Up Free
        </button>
      </div>
    </div>
  </header>
);

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans overflow-x-hidden">
      <TopNav />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-24 pb-32 overflow-hidden bg-white border-b border-slate-200">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-emerald-100/40 rounded-full blur-3xl pointer-events-none"></div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-medium text-sm mb-8">
                <Sparkles className="w-4 h-4" />
                <span>India's #1 Fresher Hiring Platform</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
                Get Hired in Top Companies via <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                  Live Hiring Rooms
                </span>
              </h1>

              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join real-time hiring events with top brands across tech, finance, and commerce. Skip the ATS resume black hole and interview directly with HRs today.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <button className="h-14 px-8 bg-emerald-600 text-white rounded-xl font-medium text-lg flex items-center gap-2 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/20 transition-all group">
                  <Video className="w-5 h-5" />
                  Join Live Room
                </button>
                <button className="h-14 px-8 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-medium text-lg flex items-center gap-2 hover:border-emerald-600 hover:text-emerald-600 transition-all">
                  <Search className="w-5 h-5" />
                  Browse Jobs
                </button>
              </div>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-10 border-t border-slate-100"
              >
                {[
                  { value: "45L+", label: "Active Candidates" },
                  { value: "38K+", label: "Jobs Posted" },
                  { value: "1,000+", label: "Verified Companies" },
                  { value: "2.5 Hrs", label: "Avg. Hiring Time" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                    <div className="text-sm font-medium text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* LIVE ROOMS SECTION */}
        <section className="container mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-3 text-slate-900 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                Active Live Rooms
              </h2>
              <p className="text-slate-600">Interview instantly. No waiting, no lengthy applications.</p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-1 text-emerald-600 font-medium hover:underline">
              View all 14 rooms <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { company: "Zomato", role: "Software Developer", open: "120+", tag: "Tech" },
              { company: "Tata Capital", role: "Financial Analyst", open: "45+", tag: "Finance" },
              { company: "Blinkit", role: "Product Manager", open: "80+", tag: "Quick Commerce" }
            ].map((room, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 transition-all group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 text-xl font-bold text-slate-700">
                    {room.company[0]}
                  </div>
                  <span className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-full uppercase tracking-wide border border-red-100">
                    Live Now
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-1 text-slate-900">{room.company}</h3>
                <p className="text-slate-500 mb-6">{room.role}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-sm font-medium text-slate-600">{room.open} Open Positions</span>
                  <button className="text-emerald-600 bg-emerald-50 hover:bg-emerald-600 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                    Join Queue
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* JOB BOARD SECTION */}
        <section className="bg-slate-100 py-24 border-y border-slate-200">
          <div className="container mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-3 text-slate-900">
                ⚡ Actively Hiring
              </h2>
              <p className="text-slate-600">Discover full-time jobs and internships tailored for you.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "Consultant - Data Analytics", company: "Deloitte", location: "Hyderabad", type: "Full Time" },
                { title: "Software Development Intern", company: "Brain Calculus", location: "Remote", type: "Internship" },
                { title: "Product Analyst", company: "Sprinklr", location: "Gurugram", type: "Full Time" },
                { title: "Digital Marketing Executive", company: "Asian Paints", location: "Mumbai", type: "Full Time" },
              ].map((job, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md hover:border-emerald-200 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex-shrink-0 flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg group-hover:text-emerald-600 transition-colors">{job.title}</h3>
                      <p className="text-slate-500 font-medium">{job.company}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {job.type}</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors">
                    Apply Now
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <button className="px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium hover:text-emerald-600 hover:border-emerald-300 transition-colors inline-flex items-center gap-2">
                View All Jobs <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* MENTORSHIP & TOOLS */}
        <section className="container mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-emerald-600 text-white rounded-3xl p-10 relative overflow-hidden"
            >
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
              <PhoneCall className="w-10 h-10 mb-6 text-emerald-200" />
              <h3 className="text-3xl font-bold mb-4">1:1 Industry Mentorship</h3>
              <p className="text-emerald-50 mb-8 text-lg leading-relaxed max-w-sm">
                Get personalized guidance from industry experts to plan your career path, run mock interviews, and make confident decisions.
              </p>
              <button className="bg-white text-emerald-700 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-shadow">
                Book a Call Now
              </button>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-slate-900 text-white rounded-3xl p-10 relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-64 h-64 bg-emerald-500/20 rounded-full blur-2xl"></div>
              <FileText className="w-10 h-10 mb-6 text-emerald-400" />
              <h3 className="text-3xl font-bold mb-4">AI Resume Builder</h3>
              <p className="text-slate-300 mb-8 text-lg leading-relaxed max-w-sm">
                Create professional, ATS-friendly resumes in minutes with our intelligent feedback engine designed specifically for entry-level candidates.
              </p>
              <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-500 transition-colors">
                Build Resume
              </button>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;