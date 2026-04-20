import { createContext, useState, useEffect } from 'react';
import { initialSubjects, initialTopics, initialTasks } from '../data/mockData';

export const StudyContext = createContext(null);

export function StudyProvider({ children }) {
    const [subjects, setSubjects] = useState(() => {
        const saved = localStorage.getItem('study_subjects');
        return saved ? JSON.parse(saved) : initialSubjects;
    });

    const [topics, setTopics] = useState(() => {
        const saved = localStorage.getItem('study_topics');
        return saved ? JSON.parse(saved) : initialTopics;
    });

    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('study_tasks');
        return saved ? JSON.parse(saved) : initialTasks;
    });

    // Persist to LocalStorage
    useEffect(() => {
        localStorage.setItem('study_subjects', JSON.stringify(subjects));
    }, [subjects]);

    useEffect(() => {
        localStorage.setItem('study_topics', JSON.stringify(topics));
    }, [topics]);

    useEffect(() => {
        localStorage.setItem('study_tasks', JSON.stringify(tasks));
    }, [tasks]);

    const value = {
        subjects, setSubjects,
        topics, setTopics,
        tasks, setTasks
    };

    return (
        <StudyContext.Provider value={value}>
            {children}
        </StudyContext.Provider>
    );
}
