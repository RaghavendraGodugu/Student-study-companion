import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Flag, BookOpen, Hash } from 'lucide-react';
import { StudyContext } from '../../context/StudyContext';
import { useTasks } from '../../hooks/useTasks';

export default function TaskModal({ isOpen, onClose }) {
    const { subjects, topics } = useContext(StudyContext);
    const { addTask } = useTasks();

    const [title, setTitle] = useState('');
    const [subjectId, setSubjectId] = useState('');
    const [topicId, setTopicId] = useState('');
    const [deadline, setDeadline] = useState('');
    const [priority, setPriority] = useState('Medium');

    const resetForm = () => {
        setTitle('');
        setSubjectId('');
        setTopicId('');
        setDeadline('');
        setPriority('Medium');
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        addTask({
            title,
            subjectId: subjectId || null,
            topicId: topicId || null,
            deadline: deadline ? new Date(deadline).toISOString() : new Date().toISOString(),
            priority,
            status: 'Pending'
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
                    className="w-full max-w-lg bg-[var(--sidebar-bg)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                    onClick={e => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)]">
                        <h2 className="text-xl font-bold bg-gradient-to-r from-[var(--color-brand-600)] to-indigo-500 bg-clip-text text-transparent">New Task</h2>
                        <button onClick={handleClose} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 transition cursor-pointer">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Task Title <span className="text-red-500">*</span></label>
                            <input
                                autoFocus
                                required
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-[var(--color-brand-500)] focus:border-transparent outline-none transition-all"
                                placeholder="What do you need to study?"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Subject */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><BookOpen size={14} className="text-blue-500" /> Subject</label>
                                <select
                                    value={subjectId}
                                    onChange={e => setSubjectId(e.target.value)}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg outline-none transition-all text-sm appearance-none cursor-pointer"
                                >
                                    <option value="">No specific subject</option>
                                    {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                </select>
                            </div>

                            {/* Topic */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><Hash size={14} className="text-purple-500" /> Topic</label>
                                <select
                                    value={topicId}
                                    onChange={e => setTopicId(e.target.value)}
                                    disabled={!subjectId}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg outline-none transition-all text-sm appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <option value="">No specific topic</option>
                                    {topics.filter(t => t.subjectId === subjectId).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Deadline */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><Calendar size={14} className="text-orange-500" /> Deadline</label>
                                <input
                                    type="date"
                                    required
                                    value={deadline}
                                    onChange={e => setDeadline(e.target.value)}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg outline-none transition-all text-sm cursor-text"
                                />
                            </div>

                            {/* Priority */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5"><Flag size={14} className={priority === 'High' ? 'text-red-500' : priority === 'Low' ? 'text-green-500' : 'text-yellow-500'} /> Priority</label>
                                <select
                                    value={priority}
                                    onChange={e => setPriority(e.target.value)}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg outline-none transition-all text-sm appearance-none cursor-pointer"
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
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
                                Create Task
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
