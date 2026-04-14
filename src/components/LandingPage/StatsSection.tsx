// src/components/landingpage/StatsSection.tsx
import { useEffect, useRef } from 'react';
import { animate } from 'motion/react';

const StatCard = ({ target, label }: { target: number, label: string }) => {
    const numRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const node = numRef.current;
        if (!node) return;

        // Framer Motion's animate function handles the numerical counting perfectly
        const controls = animate(0, target, {
            duration: 2.5,
            ease: "easeOut",
            delay: 0.3,
            onUpdate(value) {
                // Update the DOM node directly for high performance
                node.textContent = Math.round(value).toString();
            }
        });

        // Cleanup animation if the component unmounts
        return () => controls.stop();
    }, [target]);

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <div className="flex items-baseline gap-1">
                <div ref={numRef} className="text-3xl font-black text-slate-900">0</div>
                <span className="text-2xl font-bold text-emerald-500">+</span>
            </div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</div>
        </div>
    );
};

export function StatsSection() {
    return (
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-8 border-y border-slate-200/60 bg-white/40 backdrop-blur-md rounded-3xl mb-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-slate-100">
                <StatCard target={12500} label="Hires Made" />
                <StatCard target={450} label="Active Tenants" />
                <StatCard target={98} label="Match Rate %" />
                <StatCard target={24} label="Hr. Avg Fill Time" />
            </div>
        </section>
    );
}