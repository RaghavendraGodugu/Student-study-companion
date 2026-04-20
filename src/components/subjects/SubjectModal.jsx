import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Laptop, Calculator, Atom, Globe, PenTool, Activity, Database, Cpu, Code } from 'lucide-react';
import { useSubjects } from '../../hooks/useSubjects';

const ICONS = [
    { name: 'BookOpen', component: BookOpen },
    { name: 'Laptop', component: Laptop },
    { name: 'Calculator', component: Calculator },
    { name: 'Atom', component: Atom },
    { name: 'Globe', component: Globe },
    { name: 'PenTool', component: PenTool },
    { name: 'Activity', component: Activity },
    { name: 'Database', component: Database },
    { name: 'Cpu', component: Cpu },
    { name: 'Code', component: Code }
];

const COLORS = [
    { name: 'blue', bg: 'bg-blue-500', hex: '#3b82f6' },
    { name: 'purple', bg: 'bg-purple-500', hex: '#a855f7' },
    { name: 'indigo', bg: 'bg-indigo-500', hex: '#6366f1' },
    { name: 'emerald', bg: 'bg-emerald-500', hex: '#10b981' },
    { name: 'rose', bg: 'bg-rose-500', hex: '#f43f5e' },
    { name: 'amber', bg: 'bg-amber-500', hex: '#f59e0b' },
    { name: 'cyan', bg: 'bg-cyan-500', hex: '#06b6d4' }
];

export default function SubjectModal({ isOpen, onClose }) {
    const { addSubject } = useSubjects();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [color, setColor] = useState('blue');
    const [icon, setIcon] = useState('BookOpen');

    const resetForm = () => {
        setName('');
        setDescription('');
        setColor('blue');
        setIcon('BookOpen');
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        addSubject({
            name,
            description,
            color,
            icon
        });

        handleClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
                onClick={handleClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="w-full max-w-md bg-[var(--sidebar-bg)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                    onClick={e => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)]">
                        <h2 className="text-xl font-bold bg-gradient-to-r from-[var(--color-brand-600)] to-indigo-500 bg-clip-text text-transparent">New Subject</h2>
                        <button onClick={handleClose} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 transition cursor-pointer">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject Name <span className="text-red-500">*</span></label>
                            <input
                                autoFocus
                                required
                                value={name}
                                onChange={e => setName(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[var(--color-brand-500)] focus:border-transparent outline-none transition-all"
                                placeholder="e.g. Computer Science"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                            <input
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[var(--color-brand-500)] focus:border-transparent outline-none transition-all"
                                placeholder="A brief description of this subject"
                            />
                        </div>

                        {/* Color Selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Theme Color</label>
                            <div className="flex flex-wrap gap-3">
                                {COLORS.map(c => (
                                    <button
                                        key={c.name}
                                        type="button"
                                        onClick={() => setColor(c.name)}
                                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${color === c.name ? 'ring-2 ring-offset-2 ring-gray-400 dark:ring-gray-500 scale-110' : 'hover:scale-110'} cursor-pointer`}
                                        style={{ backgroundColor: c.hex }}
                                        title={c.name}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Icon Selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Icon</label>
                            <div className="grid grid-cols-5 gap-2">
                                {ICONS.map(i => {
                                    const IconComponent = i.component;
                                    const isSelected = icon === i.name;
                                    return (
                                        <button
                                            key={i.name}
                                            type="button"
                                            onClick={() => setIcon(i.name)}
                                            className={`p-2 rounded-xl flex items-center justify-center transition-all border ${isSelected ? 'border-[var(--color-brand-500)] bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-900)]/30 text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)]' : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'} cursor-pointer`}
                                            title={i.name}
                                        >
                                            <IconComponent size={20} />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[var(--border-color)] flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-5 py-2 text-sm font-medium text-white bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer"
                            >
                                Create Subject
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
