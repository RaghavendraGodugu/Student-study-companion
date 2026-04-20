import { motion } from 'framer-motion';
import { BookOpen, Calculator, Atom, Laptop, Globe, PenTool, Activity, Database, Cpu, Code } from 'lucide-react';
import CircularProgress from '../common/CircularProgress';

const getIconComponent = (iconName) => {
    switch (iconName) {
        case 'Calculator': return Calculator;
        case 'Atom': return Atom;
        case 'Laptop': return Laptop;
        case 'Globe': return Globe;
        case 'PenTool': return PenTool;
        case 'Activity': return Activity;
        case 'Database': return Database;
        case 'Cpu': return Cpu;
        case 'Code': return Code;
        default: return BookOpen;
    }
};

const getColorClass = (colorName) => {
    switch (colorName) {
        case 'blue': return 'text-blue-500';
        case 'purple': return 'text-purple-500';
        case 'indigo': return 'text-indigo-500';
        case 'emerald': return 'text-emerald-500';
        case 'rose': return 'text-rose-500';
        case 'amber': return 'text-amber-500';
        case 'cyan': return 'text-cyan-500';
        default: return 'text-[var(--color-brand-500)]';
    }
};

export default function SubjectCard({ subject, onClick }) {
    return (
        <motion.div
            onClick={onClick}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass-panel p-5 rounded-2xl cursor-pointer transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:hover:shadow-[0_8px_30px_rgba(170,59,255,0.15)] group border border-transparent hover:border-[var(--color-brand-400)] dark:hover:border-[var(--color-brand-600)] relative overflow-hidden flex flex-col justify-between h-48"
        >
            {/* Subtle background glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[var(--color-brand-400)]/0 to-[var(--color-brand-600)]/0 group-hover:from-[var(--color-brand-400)]/10 group-hover:to-[var(--color-brand-600)]/5 transition-colors duration-500 pointer-events-none rounded-2xl" />

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                    {(() => {
                        const IconComponent = getIconComponent(subject.icon);
                        const colorClass = getColorClass(subject.color);
                        return <IconComponent size={24} className={colorClass} />;
                    })()}
                </div>
                <CircularProgress progress={subject.progress || 0} size={50} strokeWidth={4} colorClass="text-[var(--color-brand-500)] dark:text-[var(--color-brand-400)]" />
            </div>

            <div className="relative z-10">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-[var(--color-brand-600)] dark:group-hover:text-[var(--color-brand-300)] transition-colors line-clamp-1">
                    {subject.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                    {subject.description}
                </p>
            </div>

        </motion.div>
    );
}
