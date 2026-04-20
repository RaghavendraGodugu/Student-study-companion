import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';

export function useSubjects() {
    const context = useContext(StudyContext);
    if (!context) throw new Error('useSubjects must be used within StudyProvider');

    const { subjects, setSubjects, topics, setTopics, tasks, setTasks } = context;

    const addSubject = (subject) => {
        setSubjects([...subjects, { ...subject, id: `sub-${Date.now()}`, progress: 0 }]);
    };

    const updateSubject = (id, updates) => {
        setSubjects(subjects.map(sub => sub.id === id ? { ...sub, ...updates } : sub));
    };

    const deleteSubject = (id) => {
        setSubjects(subjects.filter(sub => sub.id !== id));
        // Cascade delete topics and tasks attached to this subject
        setTopics(topics.filter(top => top.subjectId !== id));
        setTasks(tasks.filter(task => task.subjectId !== id));
    };

    const getTopicsBySubject = (subjectId) => topics.filter(top => top.subjectId === subjectId);

    const addTopic = (topic) => setTopics([...topics, { ...topic, id: `top-${Date.now()}` }]);
    const updateTopic = (id, updates) => setTopics(topics.map(top => top.id === id ? { ...top, ...updates } : top));
    const deleteTopic = (id) => {
        setTopics(topics.filter(top => top.id !== id));
        // Cascade delete tasks attached to this topic
        setTasks(tasks.filter(task => task.topicId !== id));
    };

    return {
        subjects, addSubject, updateSubject, deleteSubject,
        topics, addTopic, updateTopic, deleteTopic, getTopicsBySubject
    };
}
