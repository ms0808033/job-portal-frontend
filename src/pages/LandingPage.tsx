// src/pages/LandingPage/index.tsx
import { HeroSection } from '../components/LandingPage/HeroSection';
import { StatsSection } from '../components/LandingPage/StatsSection';
import { FeaturedJobs } from '../components/LandingPage/FeaturedJobs';
import { BentoFeatures } from '../components/LandingPage/BentoFeatures';

export default function LandingPage() {
    return (
        <div className="relative overflow-hidden bg-slate-50 font-sans selection:bg-brand-500 selection:text-white">
            {/* Global grid background for SaaS aesthetic */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <HeroSection />
            <StatsSection />
            <FeaturedJobs />
            <BentoFeatures />
        </div>
    );
}