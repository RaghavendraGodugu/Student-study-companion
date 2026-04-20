import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    CheckSquare,
    CalendarDays,
    Sparkles,
    Search,
    Plus,
    Bell,
    User,
    Menu,
    X
} from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import SearchModal from '../SearchModal';
import TaskModal from '../tasks/TaskModal';
import ProfileDropdown from '../profile/ProfileDropdown';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function AppLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

    useEffect(() => {
        const handleGlobalKeyDown = (e) => {
            if (e.key === '/' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                e.preventDefault();
                setIsSearchOpen(true);
            }
        };
        window.addEventListener('keydown', handleGlobalKeyDown);
        return () => window.removeEventListener('keydown', handleGlobalKeyDown);
    }, []);

    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Subjects', path: '/subjects', icon: BookOpen },
        { name: 'Tasks', path: '/tasks', icon: CheckSquare },
        { name: 'Revision', path: '/revision', icon: CalendarDays },
        { name: 'AI Assistant', path: '/ai-tools', icon: Sparkles },
    ];

    return (
        <div className="min-h-screen flex bg-[var(--background)] text-[var(--foreground)] w-full overflow-hidden">

            {/* Sidebar */}
            <aside className={cn(
                "border-r border-[var(--border-color)] bg-[var(--sidebar-bg)] shadow-sm flex flex-col transition-all duration-300 z-20",
                isSidebarOpen ? "w-64" : "w-16"
            )}>
                <div className="p-4 h-16 flex items-center justify-between border-b border-[var(--border-color)]">
                    {isSidebarOpen && (
                        <h1 className="text-xl font-bold bg-gradient-to-r from-[var(--color-brand-600)] to-indigo-500 bg-clip-text text-transparent truncate ml-1">
                            Study Companion  <br /> By RAGHU
                        </h1>
                    )}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className={cn("p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors", !isSidebarOpen && "mx-auto")}
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "flex items-center rounded-lg transition-all duration-200 relative group overflow-hidden",
                                isSidebarOpen ? "px-3 py-2.5" : "p-2.5 justify-center",
                                isActive
                                    ? "bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-900)]/30 text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)] font-medium"
                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-100"
                            )}
                            title={!isSidebarOpen ? item.name : undefined}
                        >
                            <item.icon className={cn(
                                "flex-shrink-0 transition-transform group-hover:scale-110",
                                isSidebarOpen ? "mr-3 h-5 w-5" : "h-6 w-6"
                            )} />
                            {isSidebarOpen && <span className="truncate">{item.name}</span>}

                            {/* Active Route Indicator Pill */}
                            <div className={cn(
                                "absolute left-0 w-1 rounded-r-full bg-[var(--color-brand-500)] transition-all",
                                "h-0 top-1/2 -translate-y-1/2 group-[.active]:h-2/3"
                            )} />
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Top Navbar */}
                <header className="h-16 border-b border-[var(--border-color)] glass-panel z-10 sticky top-0 flex items-center justify-between px-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md">

                    {/* Search Trigger */}
                    <button
                        onClick={() => setIsSearchOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors w-64 text-sm group"
                    >
                        <Search size={16} className="text-gray-400 group-hover:text-gray-500" />
                        <span>Quick search...</span>
                        <kbd className="ml-auto bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded px-1.5 py-0.5 text-xs font-mono font-medium text-gray-400">
                            /
                        </kbd>
                    </button>

                    {/* Quick Actions & Profile */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsTaskModalOpen(true)}
                            className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white text-sm font-medium rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer"
                        >
                            <Plus size={16} />
                            Add Task
                        </button>

                        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>

                        <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition relative">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-gray-900 animate-pulse"></span>
                        </button>

                        <ProfileDropdown />
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-6 scroll-smooth bg-gradient-to-b from-transparent to-gray-50/50 dark:to-gray-900/50">
                    <div className="mx-auto max-w-6xl h-full">
                        {children}
                    </div>
                </div>
            </main>

            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
            <TaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} />
        </div>
    );
}
