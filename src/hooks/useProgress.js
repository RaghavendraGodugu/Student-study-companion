import { useTasks } from './useTasks';
import { useSubjects } from './useSubjects';

export function useProgress() {
    const { tasks } = useTasks();
    const { subjects, topics } = useSubjects();

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = totalTasks - completedTasks;
    const overdueTasks = tasks.filter(t => t.status !== 'Completed' && new Date(t.deadline) < new Date()).length;

    const taskCompletionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const totalTopics = topics.length;
    const completedTopics = topics.filter(t => t.status === 'Completed').length;

    // Weekly Activity Mock Data for charts
    const weeklyActivity = [
        { name: 'Mon', hours: 2.5 },
        { name: 'Tue', hours: 3.8 },
        { name: 'Wed', hours: 1.5 },
        { name: 'Thu', hours: 4.2 },
        { name: 'Fri', hours: 2.0 },
        { name: 'Sat', hours: 5.5 },
        { name: 'Sun', hours: 4.0 },
    ];

    // AI-like Insights Generator
    const generateInsights = () => {
        const insights = [];
        if (taskCompletionRate < 50) insights.push("You have a high number of pending tasks. Try breaking them down!");
        if (overdueTasks > 0) insights.push(`You have ${overdueTasks} overdue tasks trailing behind. Consider rescheduling them.`);
        if (completedTopics > 0) insights.push(`Great job completing ${completedTopics} topics! Make sure to schedule revisions.`);
        if (insights.length === 0) insights.push("You're all caught up! Consider exploring a new subject.");
        return insights;
    };

    return {
        totalTasks,
        completedTasks,
        pendingTasks,
        overdueTasks,
        taskCompletionRate,
        totalTopics,
        completedTopics,
        weeklyActivity,
        insights: generateInsights()
    };
}
