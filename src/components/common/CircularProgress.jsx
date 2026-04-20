import { motion } from 'framer-motion';

export default function CircularProgress({ progress, size = 64, strokeWidth = 6, colorClass = "text-[var(--color-brand-500)]" }) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            {/* Background Track */}
            <svg width={size} height={size} className="transform -rotate-90">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    fill="none"
                    className="text-gray-200 dark:text-gray-700"
                />
                {/* Animated Progress */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    fill="none"
                    className={colorClass}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    strokeDasharray={circumference}
                />
            </svg>
            {/* Percentage Text */}
            <div className="absolute text-xs font-bold text-gray-700 dark:text-gray-200">
                {progress}%
            </div>
        </div>
    );
}
