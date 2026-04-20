import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, AlertCircle, Trash2 } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { useSubjects } from '../../hooks/useSubjects';

export default function TaskCard({ task }) {
    const { toggleTaskStatus, deleteTask } = useTasks();
    const { subjects, topics } = useSubjects();

    const isCompleted = task.status === 'Completed';
    const isHighPriority = task.priority === 'High';
    const isOverdue = new Date(task.deadline) < new Date() && !isCompleted;

    const subject = subjects.find(s => s.id === task.subjectId);
    const topic = topics.find(t => t.id === task.topicId);

    // Formatting date
    const dateObj = new Date(task.deadline);
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -2 }}
            className={`group relative glass-panel rounded-xl p-4 flex items-center gap-4 transition-all overflow-hidden ${isCompleted ? 'opacity-60 bg-gray-50 dark:bg-gray-800/30' : 'bg-white/50 dark:bg-gray-800/80 shadow-sm'}`}
        >
            {/* Priority Indicator Line */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${isHighPriority ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-amber-500' : 'bg-[var(--color-brand-400)]'}`} />

            {/* Checkbox Toggle */}
            <motion.button
                whileTap={{ scale: 0.8 }}
                onClick={() => toggleTaskStatus(task.id)}
                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors cursor-pointer ${isCompleted
                        ? 'bg-emerald-500 border-emerald-500'
                        : 'border-gray-300 dark:border-gray-600 hover:border-emerald-500'
                    }`}
            >
                <AnimatePresence>
                    {isCompleted && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                            <Check size={14} className="text-white" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <h4 className={`font-semibold truncate text-[15px] ${isCompleted ? 'line-through text-gray-500' : 'text-gray-900 dark:text-gray-100'}`}>
                    {task.title}
                </h4>
                <div className="flex gap-2 mt-1 text-xs">
                    {subject && (
                        <span className="text-gray-500 flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800/70 px-2 py-0.5 rounded-md">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: subject.color }}></span>
                            {subject.name}
                        </span>
                    )}
                    {topic && (
                        <span className="text-gray-500 flex items-center truncate max-w-[150px]">
                            <span className="mx-1">•</span> {topic.name}
                        </span>
                    )}
                </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                <div className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded-md font-medium ${isOverdue ? 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/30 dark:border-red-900/50' :
                        isCompleted ? 'bg-gray-100 text-gray-500 border border-transparent dark:bg-gray-800' :
                            'bg-white text-gray-600 border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400'
                    }`}>
                    {isOverdue ? <AlertCircle size={12} /> : <Clock size={12} />}
                    {isOverdue ? 'Overdue' : formattedDate}
                </div>
                <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[10px] uppercase font-bold tracking-wider ${isHighPriority ? 'text-red-500' : task.priority === 'Medium' ? 'text-amber-500' : 'text-gray-400'}`}>
                        {task.priority}
                    </span>
                    <button
                        onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                        className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-900/30 ml-1 cursor-pointer"
                        title="Delete task"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
