import { useContext, useMemo } from 'react';
import { StudyContext } from '../context/StudyContext';

export function useTasks() {
    const context = useContext(StudyContext);
    if (!context) throw new Error('useTasks must be used within StudyProvider');

    const { tasks, setTasks } = context;

    const addTask = (task) => setTasks([...tasks, { ...task, id: `task-${Date.now()}`, status: 'Pending' }]);
    const updateTask = (id, updates) => setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
    const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

    const toggleTaskStatus = (id) => {
        setTasks(tasks.map(t => {
            if (t.id === id) {
                return { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' };
            }
            return t;
        }));
    };

    // Derived filtered task lists
    const pendingTasks = useMemo(() => tasks.filter(t => t.status === 'Pending'), [tasks]);
    const completedTasks = useMemo(() => tasks.filter(t => t.status === 'Completed'), [tasks]);
    const overdueTasks = useMemo(() => tasks.filter(t => {
        return t.status !== 'Completed' && new Date(t.deadline) < new Date();
    }), [tasks]);

    return {
        tasks,
        pendingTasks,
        completedTasks,
        overdueTasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus
    };
}
