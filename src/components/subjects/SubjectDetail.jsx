import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Edit2, Trash2 } from 'lucide-react';
import { useSubjects } from '../../hooks/useSubjects';
import CircularProgress from '../common/CircularProgress';

export default function SubjectDetail({ subject, onBack }) {
    const { getTopicsBySubject, addTopic, deleteTopic } = useSubjects();
    const topics = getTopicsBySubject(subject.id);

    const [isAdding, setIsAdding] = useState(false);
    const [newTopicName, setNewTopicName] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!newTopicName.trim()) return;
        addTopic({
            subjectId: subject.id,
            name: newTopicName,
            difficulty: 'Medium',
            status: 'Not Started',
            notes: ''
        });
        setNewTopicName('');
        setIsAdding(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col h-full space-y-6"
        >
            {/* Header Card */}
            <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 relative overflow-hidden shadow-sm">
                <div className="absolute top-0 left-0 w-2 h-full bg-[var(--color-brand-500)]" />

                <button
                    onClick={onBack}
                    className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors flex-shrink-0 cursor-pointer"
                >
                    <ArrowLeft size={20} className="text-gray-600 dark:text-gray-300" />
                </button>

                <div className="flex-1">
                    <h2 className="text-2xl font-bold">{subject.name}</h2>
                    <p className="text-gray-500">{subject.description}</p>
                </div>

                <CircularProgress progress={subject.progress || 0} size={64} strokeWidth={5} colorClass="text-[var(--color-brand-600)] dark:text-[var(--color-brand-400)]" />
            </div>

            {/* Topics Section */}
            <div className="flex-1 glass-panel p-6 rounded-2xl flex flex-col relative overflow-hidden">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Topics ({topics.length})</h3>
                    <button
                        onClick={() => setIsAdding(true)}
                        className="text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)] hover:bg-[var(--color-brand-50)] dark:hover:bg-[var(--color-brand-900)]/30 px-3 py-1.5 rounded-lg flex items-center gap-2 transition cursor-pointer font-medium"
                    >
                        <Plus size={18} />
                        Add Topic
                    </button>
                </div>

                {isAdding && (
                    <form onSubmit={handleAdd} className="mb-4 flex gap-2">
                        <input
                            autoFocus
                            className="flex-1 px-4 py-2 rounded-lg border border-[var(--border-color)] bg-transparent outline-none focus:border-[var(--color-brand-500)]"
                            placeholder="Topic Name..."
                            value={newTopicName}
                            onChange={(e) => setNewTopicName(e.target.value)}
                        />
                        <button type="submit" className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white px-4 py-2 rounded-lg cursor-pointer">Save</button>
                        <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer">Cancel</button>
                    </form>
                )}

                <div className="space-y-3 overflow-y-auto flex-1 pr-2 pb-4">
                    {topics.map(topic => (
                        <motion.div
                            key={topic.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="group flex items-center justify-between p-4 border border-[var(--border-color)] rounded-xl hover:border-[var(--color-brand-300)] dark:hover:border-[var(--color-brand-700)] bg-white/50 dark:bg-gray-800/50 transition-colors shadow-sm cursor-pointer"
                        >
                            <div>
                                <h4 className="font-semibold text-gray-900 dark:text-gray-100">{topic.name}</h4>
                                <div className="flex gap-2 mt-1.5">
                                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                                        {topic.difficulty}
                                    </span>
                                    <span className={`text-xs px-2.5 py-0.5 rounded-full border ${topic.status === 'Completed' ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-400' :
                                            topic.status === 'Needs Revision' ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/30 dark:border-amber-800 dark:text-amber-400' :
                                                'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/30 dark:border-blue-800 dark:text-blue-400'
                                        }`}>
                                        {topic.status}
                                    </span>
                                </div>
                            </div>

                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                <button className="p-2 text-gray-400 hover:text-[var(--color-brand-500)] hover:bg-[var(--color-brand-50)] dark:hover:bg-[var(--color-brand-900)]/30 rounded-lg cursor-pointer transition">
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); deleteTopic(topic.id); }}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg cursor-pointer transition"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}

                    {topics.length === 0 && !isAdding && (
                        <div className="py-12 text-center text-gray-500 flex flex-col items-center">
                            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                                <Plus size={32} className="text-gray-400" />
                            </div>
                            <p>No topics found. Add one to get started.</p>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
