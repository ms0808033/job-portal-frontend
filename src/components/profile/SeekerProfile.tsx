import { ProfileHeader } from './ProfileHeader';
import { ResumeSection, SkillsSection, ExperienceSection, EducationSection } from './ProfileSections';
import { motion } from 'motion/react';

export function SeekerProfile() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-5xl mx-auto space-y-6"
        >
            <ProfileHeader />

            {/* Grid Layout: Left Column (Main Info) | Right Column (Quick Actions/Resume) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column - Detailed Info */}
                <div className="lg:col-span-2 space-y-6">
                    <ExperienceSection />
                    <EducationSection />
                </div>

                {/* Right Column - Side Widgets */}
                <div className="space-y-6">
                    <ResumeSection />
                    <SkillsSection />
                </div>

            </div>
        </motion.div>
    );
}