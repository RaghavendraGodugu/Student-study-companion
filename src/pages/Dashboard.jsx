import { motion } from 'framer-motion';
import { useProgress } from '../hooks/useProgress';
import { CheckSquare, Clock, AlertTriangle, BookOpen, Lightbulb } from 'lucide-react';
import CircularProgress from '../components/common/CircularProgress';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

function StatCard({ title, value, icon: Icon, colorClass, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className="glass-panel p-6 rounded-2xl flex items-center justify-between group hover:-translate-y-1 transition-transform"
        >
            <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${colorClass}`}>
                <Icon size={24} />
            </div>
        </motion.div>
    );
}

export default function Dashboard() {
    const {
        totalTasks, completedTasks, pendingTasks, overdueTasks, taskCompletionRate,
        weeklyActivity, insights
    } = useProgress();

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col space-y-6"
        >
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">Hello, Scholar!</h2>
                    <p className="text-gray-500 mt-1">Here is your study overview for today.</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Tasks" value={totalTasks} icon={BookOpen} colorClass="bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400" delay={0.1} />
                <StatCard title="Completed" value={completedTasks} icon={CheckSquare} colorClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400" delay={0.2} />
                <StatCard title="Pending" value={pendingTasks} icon={Clock} colorClass="bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400" delay={0.3} />
                <StatCard title="Overdue" value={overdueTasks} icon={AlertTriangle} colorClass="bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400" delay={0.4} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">

                {/* Main Chart Area */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col"
                >
                    <div className="mb-6">
                        <h3 className="text-lg font-bold">Weekly Activity (Hours)</h3>
                        <p className="text-sm text-gray-500">Your focus time measured over the week.</p>
                    </div>
                    <div className="flex-1 min-h-[250px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyActivity} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9ca3af', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9ca3af', fontSize: 12 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', background: 'var(--sidebar-bg)', color: 'var(--foreground)' }}
                                />
                                <Bar dataKey="hours" radius={[6, 6, 6, 6]} barSize={32}>
                                    {weeklyActivity.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === new Date().getDay() - 1 ? 'var(--color-brand-500)' : 'var(--color-brand-200)'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Intelligence Side Panel */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col gap-6"
                >
                    {/* Completion Rate Ring */}
                    <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden h-48">
                        <div className="absolute -inset-10 bg-gradient-to-tr from-[var(--color-brand-100)] to-transparent opacity-50 dark:from-[var(--color-brand-900)]/20" />
                        <CircularProgress progress={taskCompletionRate} size={100} strokeWidth={8} />
                        <p className="mt-4 font-medium text-gray-700 dark:text-gray-300">Task Completion Rate</p>
                    </div>

                    {/* Study Insights */}
                    <div className="glass-panel p-6 rounded-2xl flex-1 flex flex-col">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-1.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-lg">
                                <Lightbulb size={20} />
                            </div>
                            <h3 className="text-lg font-bold">Study Insights</h3>
                        </div>

                        <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                            {insights.map((insight, idx) => (
                                <div key={idx} className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-300">
                                    {insight}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

            </div>
        </motion.div>
    );
}
