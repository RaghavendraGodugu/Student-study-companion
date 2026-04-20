import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, BookOpen, CheckSquare, Hash } from 'lucide-react';
import { StudyContext } from '../context/StudyContext';
import { useDebounce } from '../hooks/useDebounce';
import { useNavigate } from 'react-router-dom';

export default function SearchModal({ isOpen, onClose }) {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 300);
    const { subjects, topics, tasks } = useContext(StudyContext);
    const navigate = useNavigate();

    const handleNavigate = (path) => {
        navigate(path);
        onClose();
        setQuery('');
    };

    const q = debouncedQuery.toLowerCase();
    const matchedSubjects = q ? subjects.filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)) : [];
    const matchedTopics = q ? topics.filter(t => t.name.toLowerCase().includes(q) || t.notes.toLowerCase().includes(q)) : [];
    const matchedTasks = q ? tasks.filter(t => t.title.toLowerCase().includes(q)) : [];

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-black/40 backdrop-blur-sm p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ duration: 0.2 }}
                    className="w-full max-w-2xl bg-[var(--sidebar-bg)] border border-[var(--border-color)] rounded-xl shadow-2xl overflow-hidden flex flex-col"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Search Input */}
                    <div className="flex items-center px-4 py-3 border-b border-[var(--border-color)]">
                        <Search className="text-gray-400 w-5 h-5 mr-3" />
                        <input
                            autoFocus
                            className="flex-1 bg-transparent border-none outline-none text-lg text-[var(--foreground)] placeholder-gray-400"
                            placeholder="Search subjects, topics, or tasks..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') onClose();
                            }}
                        />
                        <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 transition">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Results Area */}
                    <div className="max-h-[60vh] overflow-y-auto p-2">
                        {!q ? (
                            <div className="py-12 text-center text-gray-500">
                                <Search className="w-8 h-8 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
                                <p>Type something to search your study materials.</p>
                            </div>
                        ) : (
                            <div className="space-y-4 pb-2">
                                {matchedSubjects.length > 0 && (
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">Subjects</h3>
                                        {matchedSubjects.map(sub => (
                                            <div key={sub.id} onClick={() => handleNavigate('/subjects')} className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg group transition-colors">
                                                <BookOpen className="w-4 h-4 mr-3 text-blue-500" />
                                                <span className="flex-1 font-medium">{sub.name}</span>
                                                <span className="text-xs text-gray-400">{sub.progress}%</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {matchedTopics.length > 0 && (
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">Topics</h3>
                                        {matchedTopics.map(top => (
                                            <div key={top.id} onClick={() => handleNavigate('/subjects')} className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg group transition-colors">
                                                <Hash className="w-4 h-4 mr-3 text-purple-500" />
                                                <span className="flex-1 font-medium">{top.name}</span>
                                                <span className="text-xs text-gray-400">{top.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {matchedTasks.length > 0 && (
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">Tasks</h3>
                                        {matchedTasks.map(task => (
                                            <div key={task.id} onClick={() => handleNavigate('/tasks')} className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800/80 rounded-lg group transition-colors">
                                                <CheckSquare className="w-4 h-4 mr-3 text-emerald-500" />
                                                <span className="flex-1 font-medium">{task.title}</span>
                                                <span className={`text-xs px-2 py-0.5 rounded-full ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>{task.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {matchedSubjects.length === 0 && matchedTopics.length === 0 && matchedTasks.length === 0 && (
                                    <div className="py-12 text-center text-gray-500">
                                        No results found for "<span className="text-[var(--foreground)]">{query}</span>".
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="px-4 py-2 border-t border-[var(--border-color)] bg-gray-50 dark:bg-gray-900/40 flex justify-between items-center text-xs text-gray-500">
                        <div className="flex gap-4">
                            <span>Use <kbd className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-1.5 font-mono shadow-sm">↑</kbd> <kbd className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-1.5 font-mono shadow-sm">↓</kbd> to navigate</span>
                            <span><kbd className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-1.5 font-mono shadow-sm">enter</kbd> to select</span>
                        </div>
                        <span><kbd className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-1.5 font-mono shadow-sm">esc</kbd> to close</span>
                    </div>

                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
