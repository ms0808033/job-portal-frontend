// src/pages/LandingPage/HeroSection.tsx
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useAuthStore } from '../../store/useAuthStore';
import { Search, Building, ArrowRight } from 'lucide-react';

export function HeroSection() {
    const { login } = useAuthStore();
    const heroRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();
        tl.from(".hero-badge", { y: 20, opacity: 0, duration: 0.5, ease: "back.out(1.7)" })
            .from(".hero-title", { y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }, "-=0.3")
            .from(".hero-subtitle", { y: 20, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.4")
            .from(".hero-btns", { scale: 0.9, opacity: 0, duration: 0.4, ease: "back.out(1.5)" }, "-=0.2");
    }, { scope: heroRef });

    return (
        <section ref={heroRef} className="relative pt-24 pb-16 px-6 lg:pt-32 z-10 flex flex-col items-center text-center">
            <div className="absolute top-0 w-[600px] h-[300px] bg-brand-400/20 rounded-[100%] blur-[100px] pointer-events-none" />

            <div className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-700 mb-6 tracking-wide">
                <span className="flex h-1.5 w-1.5 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(20,184,166,0.8)] animate-pulse" />
                v2.0 Applicant Tracking Live
            </div>

            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.05] mb-5 max-w-4xl">
                <div className="hero-title">Hire faster.</div>
                <div className="hero-title text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-teal-400">Match smarter.</div>
            </h1>

            <p className="hero-subtitle max-w-xl mx-auto text-base text-slate-500 mb-8 font-medium leading-relaxed">
                A unified, high-density platform connecting top-tier candidates with enterprise requisitions through real-time AI matching.
            </p>

            <div className="hero-btns flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
                <button onClick={() => login('SEEKER')} className="h-11 px-6 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-600 transition-colors group">
                    <Search className="w-4 h-4" /> Find Jobs
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button onClick={() => login('RECRUITER')} className="h-11 px-6 bg-white border border-slate-200 text-slate-800 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:border-brand-500 hover:text-brand-600 transition-colors">
                    <Building className="w-4 h-4" /> Post Requisition
                </button>
            </div>
        </section>
    );
}