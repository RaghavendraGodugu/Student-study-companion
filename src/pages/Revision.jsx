import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, AlertTriangle, ArrowRight, BookOpen } from 'lucide-react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format, isSameDay, addDays } from 'date-fns';
import { useSubjects } from '../hooks/useSubjects';

export default function Revision() {
    const [date, setDate] = useState(new Date());
    const { subjects, topics } = useSubjects();

    // Spaced Repetition Mock Logic: Generate revisions based on completed topics
    const generateRevisions = () => {
        let revisions = [];
        topics.forEach(topic => {
            if (topic.status === 'Completed' || topic.status === 'Needs Revision') {
                const subject = subjects.find(s => s.id === topic.subjectId);

                // Mock spaced repetition logic (1, 3, 7 days from completion simulating today)
                const revisionDates = [
                    addDays(new Date(), 0), // Today
                    addDays(new Date(), 3),
                    addDays(new Date(), 7),
                ];

                revisionDates.forEach((revDate, i) => {
                    revisions.push({
                        id: `rev-${topic.id}-${i}`,
                        topicName: topic.name,
                        subjectName: subject?.name || 'Unknown',
                        subjectColor: subject?.color || 'gray',
                        date: revDate,
                        priority: i === 0 ? 'High' : i === 1 ? 'Medium' : 'Low',
                        status: topic.status
                    });
                });
            }
        });
        return revisions.sort((a, b) => a.date - b.date);
    };

    const allRevisions = generateRevisions();

    // Filter for selected date
    const selectedDateRevisions = allRevisions.filter(rev => isSameDay(rev.date, date));

    // Determine days highlighted in calendar
    const tileContent = ({ date, view }) => {
        if (view === 'month') {
            const hasRevision = allRevisions.some(r => isSameDay(r.date, date));
            if (hasRevision) {
                return <div className="mx-auto mt-1 w-1.5 h-1.5 rounded-full bg-[var(--color-brand-500)]"></div>;
            }
        }
        return null;
    };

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
                    <h2 className="text-3xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">Revision Planner</h2>
                    <p className="text-gray-500 mt-1">Smart spaced repetition schedules to never forget a topic.</p>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">

                {/* Calendar Side */}
                <div className="lg:w-96 flex flex-col gap-6">
                    <div className="glass-panel p-6 rounded-2xl custom-calendar-wrapper shadow-sm">
                        <Calendar
                            onChange={setDate}
                            value={date}
                            tileContent={tileContent}
                            className="w-full border-none bg-transparent font-sans"
                        />
                    </div>

                    <div className="glass-panel p-6 rounded-2xl flex-1 flex flex-col justify-center items-center text-center">
                        <div className="w-16 h-16 bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-900)]/30 text-[var(--color-brand-600)] dark:text-[var(--color-brand-400)] rounded-full flex items-center justify-center mb-4">
                            <BookOpen size={30} />
                        </div>
                        <h4 className="font-bold text-lg mb-2">Spaced Repetition Active</h4>
                        <p className="text-gray-500 text-sm">We automatically schedule reviews 1, 3, and 7 days after you complete a topic to maximize retention.</p>
                    </div>
                </div>

                {/* Timeline Side */}
                <div className="flex-1 glass-panel p-6 rounded-2xl flex flex-col overflow-hidden shadow-sm">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-color)]">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <CalendarIcon size={20} className="text-[var(--color-brand-500)]" />
                            Revisions for {format(date, 'MMMM d, yyyy')}
                        </h3>
                        <span className="bg-[var(--color-brand-100)] dark:bg-[var(--color-brand-900)]/40 text-[var(--color-brand-700)] dark:text-[var(--color-brand-300)] px-3 py-1 rounded-full text-sm font-bold">
                            {selectedDateRevisions.length} Due
                        </span>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
                        {selectedDateRevisions.length > 0 ? (
                            selectedDateRevisions.map(rev => (
                                <motion.div
                                    key={rev.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-4 border border-[var(--border-color)] bg-white/50 dark:bg-gray-800/50 rounded-xl relative overflow-hidden group hover:border-[var(--color-brand-300)] transition-colors cursor-pointer"
                                >
                                    <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${rev.priority === 'High' ? 'bg-red-500' :
                                            rev.priority === 'Medium' ? 'bg-amber-500' : 'bg-[var(--color-brand-400)]'
                                        }`} />

                                    <div className="flex justify-between items-start pl-2">
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-gray-100 text-lg mb-1">{rev.topicName}</h4>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="text-xs px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium">
                                                    {rev.subjectName}
                                                </span>
                                                {rev.status === 'Needs Revision' && (
                                                    <span className="text-xs px-2.5 py-1 rounded-md bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 flex items-center gap-1">
                                                        <AlertTriangle size={12} /> Priority Focus
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <button className="flex items-center gap-1 text-[var(--color-brand-600)] dark:text-[var(--color-brand-400)] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-900)]/30 px-3 py-1.5 rounded-lg">
                                            Start <ArrowRight size={14} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center py-10">
                                <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                                    <Clock size={32} />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-200 mb-2">No revisions due!</h3>
                                <p className="text-gray-500 text-sm max-w-xs">You're all caught up for this date. Relax or learn a new topic.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
