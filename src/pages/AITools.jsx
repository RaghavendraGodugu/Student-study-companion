import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Copy, RefreshCw, BookmarkPlus, Sparkles } from 'lucide-react';
import { generateAIResponse } from '../services/aiService';

export default function AITools() {
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: 'ai',
            text: "Hello! I'm your AI Study Mentor. Need a summary, a practice quiz, or some flashcards?",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { id: Date.now(), role: 'user', text: input, timestamp: new Date() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Call Mock AI Service
        const responseText = await generateAIResponse(userMessage.text);

        setIsTyping(false);
        setMessages(prev => [
            ...prev,
            { id: Date.now(), role: 'ai', text: responseText, timestamp: new Date() }
        ]);
    };

    const handleAction = (actionStr, msgId) => {
        console.log(`${actionStr} clicked for message ${msgId}`);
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
                    <h2 className="text-3xl font-bold bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent flex items-center gap-2">
                        <Sparkles className="text-[var(--color-brand-500)]" />
                        AI Study Assistant
                    </h2>
                    <p className="text-gray-500 mt-1">Your personal tutor, available 24/7.</p>
                </div>
            </div>

            <div className="flex-1 glass-panel rounded-2xl flex flex-col overflow-hidden shadow-sm relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-brand-400)] to-indigo-500" />

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                    <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                {/* Avatar */}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${msg.role === 'user'
                                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
                                        : 'bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] text-white'
                                    }`}>
                                    {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                                </div>

                                {/* Bubble */}
                                <div className={`flex flex-col max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                    <div className={`p-4 rounded-2xl whitespace-pre-wrap ${msg.role === 'user'
                                            ? 'bg-[var(--color-brand-600)] text-white rounded-tr-none'
                                            : 'bg-white dark:bg-gray-800 border border-[var(--border-color)] text-gray-800 dark:text-gray-200 rounded-tl-none shadow-sm'
                                        }`}>
                                        {msg.text}
                                    </div>

                                    {/* Action Bar (Only for AI) */}
                                    {msg.role === 'ai' && (
                                        <div className="flex items-center gap-2 mt-2 ml-1">
                                            <button onClick={() => handleAction('Copy', msg.id)} className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition" title="Copy">
                                                <Copy size={14} />
                                            </button>
                                            <button onClick={() => handleAction('Regenerate', msg.id)} className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition" title="Regenerate">
                                                <RefreshCw size={14} />
                                            </button>
                                            <button onClick={() => handleAction('Save', msg.id)} className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition" title="Save as Note">
                                                <BookmarkPlus size={14} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex gap-4"
                            >
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                                    <Bot size={20} />
                                </div>
                                <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-[var(--border-color)] rounded-tl-none flex items-center gap-1.5 h-12 w-20">
                                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-gray-50 dark:bg-gray-900/40 border-t border-[var(--border-color)]">
                    <form onSubmit={handleSend} className="relative max-w-4xl mx-auto flex items-end gap-2 bg-white dark:bg-gray-800 border border-[var(--border-color)] p-2 rounded-2xl shadow-sm focus-within:border-[var(--color-brand-400)] focus-within:ring-1 focus-within:ring-[var(--color-brand-400)] transition-all">
                        <textarea
                            className="flex-1 bg-transparent border-none outline-none text-gray-800 dark:text-gray-200 resize-none max-h-32 p-2 custom-scrollbar"
                            placeholder="Ask for a summary, practice questions, or flashcards..."
                            rows={1}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend(e);
                                }
                            }}
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isTyping}
                            className="mb-1 mr-1 p-2 bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl shadow-sm transition-colors flex-shrink-0 cursor-pointer"
                        >
                            <Send size={18} className="translate-x-[-1px] translate-y-[1px]" />
                        </button>
                    </form>
                    <div className="text-center mt-2 text-xs text-gray-500">
                        AI can make mistakes. Verify important academic information.
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
