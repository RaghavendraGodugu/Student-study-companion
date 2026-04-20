import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useSubjects } from '../hooks/useSubjects';
import SubjectCard from '../components/subjects/SubjectCard';
import SubjectDetail from '../components/subjects/SubjectDetail';
import SubjectModal from '../components/subjects/SubjectModal';

export default function Subjects() {
    const { subjects } = useSubjects();
    const [selectedSubjectId, setSelectedSubjectId] = useState(null);
    const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);

    const selectedSubject = subjects.find(s => s.id === selectedSubjectId);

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
                    <h2 className="text-3xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">Subjects</h2>
                    <p className="text-gray-500 mt-1">Manage your knowledge containers.</p>
                </div>
                <button
                    onClick={() => setIsSubjectModalOpen(true)}
                    className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 shadow-sm hover:shadow-md cursor-pointer"
                >
                    <Plus size={20} />
                    New Subject
                </button>
            </div>

            <AnimatePresence mode="wait">
                {!selectedSubject ? (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                    >
                        {subjects.map(subject => (
                            <SubjectCard
                                key={subject.id}
                                subject={subject}
                                onClick={() => setSelectedSubjectId(subject.id)}
                            />
                        ))}
                    </motion.div>
                ) : (
                    <SubjectDetail
                        key="detail"
                        subject={selectedSubject}
                        onBack={() => setSelectedSubjectId(null)}
                    />
                )}
            </AnimatePresence>

            <SubjectModal isOpen={isSubjectModalOpen} onClose={() => setIsSubjectModalOpen(false)} />
        </motion.div>
    );
}
