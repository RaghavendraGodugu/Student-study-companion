import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ListTodo, Filter } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/tasks/TaskCard';
import TaskModal from '../components/tasks/TaskModal';

export default function Tasks() {
    const { tasks, pendingTasks, completedTasks, overdueTasks } = useTasks();
    const [activeTab, setActiveTab] = useState('All');
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

    const tabs = ['All', 'Pending', 'Completed', 'Overdue'];

    let displayedTasks = tasks;
    if (activeTab === 'Pending') displayedTasks = pendingTasks;
    if (activeTab === 'Completed') displayedTasks = completedTasks;
    if (activeTab === 'Overdue') displayedTasks = overdueTasks;

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col"
        >
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">Tasks</h2>
                    <p className="text-gray-500 mt-1">Stay on top of your studying schedule.</p>
                </div>
                <button
                    onClick={() => setIsTaskModalOpen(true)}
                    className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 shadow-sm hover:shadow-md cursor-pointer"
                >
                    <Plus size={20} />
                    New Task
                </button>
            </div>

            <div className="flex-1 glass-panel rounded-2xl p-6 flex flex-col overflow-hidden shadow-sm">
                {/* Smart Tabs */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-[var(--border-color)] gap-4">
                    <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative cursor-pointer whitespace-nowrap ${activeTab === tab
                                    ? 'text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)]'
                                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800'
                                    }`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <motion.div
                                        layoutId="activeTabIndicator"
                                        className="absolute inset-0 bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-900)]/30 rounded-lg -z-10"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg flex items-center gap-2 text-sm border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition cursor-pointer">
                        <Filter size={16} />
                        Filter
                    </button>
                </div>

                {/* Task List */}
                <div className="flex-1 overflow-y-auto pr-2 space-y-3 pb-6 custom-scrollbar">
                    <AnimatePresence mode="popLayout">
                        {displayedTasks.length > 0 ? (
                            displayedTasks.map(task => (
                                <TaskCard key={task.id} task={task} />
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="py-16 flex flex-col items-center justify-center text-gray-500"
                            >
                                <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4 transition-colors">
                                    <ListTodo size={40} className="text-gray-300 dark:text-gray-600" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-200 mb-1">No tasks to show</h3>
                                <p className="text-sm">You have no {activeTab !== 'All' ? activeTab.toLowerCase() : ''} tasks right now.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <TaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} />
        </motion.div>
    );
}
