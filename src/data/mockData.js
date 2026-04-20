export const initialSubjects = [
    { id: 'sub-1', name: 'Computer Science', description: 'Algorithms and Data Structures', color: 'blue', progress: 65, icon: 'Laptop' },
    { id: 'sub-2', name: 'Mathematics', description: 'Calculus and Linear Algebra', color: 'purple', progress: 40, icon: 'Calculator' },
    { id: 'sub-3', name: 'Physics', description: 'Quantum Mechanics Basics', color: 'indigo', progress: 15, icon: 'Atom' },
];

export const initialTopics = [
    { id: 'top-1', subjectId: 'sub-1', name: 'Binary Trees', difficulty: 'Hard', status: 'In Progress', notes: 'Need to review AVL trees.' },
    { id: 'top-2', subjectId: 'sub-1', name: 'Graph Algorithms', difficulty: 'Medium', status: 'Needs Revision', notes: "Dijkstra's vs A*" },
    { id: 'top-3', subjectId: 'sub-2', name: 'Derivatives', difficulty: 'Medium', status: 'Completed', notes: 'Done with basic rules.' },
];

export const initialTasks = [
    { id: 'task-1', title: 'Solve 10 binary tree problems', subjectId: 'sub-1', topicId: 'top-1', deadline: new Date(Date.now() + 86400000).toISOString(), priority: 'High', status: 'Pending' },
    { id: 'task-2', title: 'Revise Graph algorithms', subjectId: 'sub-1', topicId: 'top-2', deadline: new Date(Date.now() - 86400000).toISOString(), priority: 'Medium', status: 'Overdue' },
    { id: 'task-3', title: 'Complete Calculus Assignment', subjectId: 'sub-2', topicId: 'top-3', deadline: new Date().toISOString(), priority: 'High', status: 'Completed' },
];
