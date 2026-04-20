// Mock AI Service with simulated latency
export const generateAIResponse = async (prompt) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const p = prompt.toLowerCase();
            if (p.includes('summary') || p.includes('summarize')) {
                resolve("Here is a brief summary of the topic:\n\n1. **Core Concept:** It's the foundational block.\n2. **Application:** Used extensively in modern system architecture.\n3. **Key Takeaway:** Memorize the Big O notation and time complexities.\n\n*Would you like me to generate flashcards based on this?*");
            } else if (p.includes('quiz') || p.includes('question')) {
                resolve("### Practice Questions\n\n1. What is the time complexity of searching in a balanced BST?\n2. Explain the difference between DFS and BFS in graph traversal.\n\nTake your time, let me know your answers and I'll grade them!");
            } else if (p.includes('flashcard')) {
                resolve("**Front:** What is a closure in JavaScript?\n\n**Back:** A closure is a function bundled together with references to its surrounding lexical environment.\n\n*(Say 'next' to generate another flashcard)*");
            } else {
                resolve("I'm your dedicated AI Study Mentor! 🎓\n\nI can help you:\n- **Summarize** complex topics\n- **Create practice quizzes** to test your knowledge\n- **Generate flashcards** for active recall\n\nHow can I assist you with your studies right now?");
            }
        }, 1200); // 1.2s simulated network delay
    });
};
