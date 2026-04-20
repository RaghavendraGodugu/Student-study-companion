import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, Mail, Smartphone, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProfileDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const { currentUser, logout } = useAuth();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (!currentUser) return null;

    const displayName = currentUser.displayName || 'Student';
    const email = currentUser.email;
    const phone = currentUser.phoneNumber;
    const photoURL = currentUser.photoURL;

    // Get initials for avatar fallback
    const getInitials = (name) => {
        return name.substring(0, 2).toUpperCase();
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition border border-gray-200 dark:border-gray-700 ml-1 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]"
            >
                {photoURL ? (
                    <img src={photoURL} alt="Profile" className="w-8 h-8 rounded-full object-cover" />
                ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-brand-500)] to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                        {getInitials(displayName)}
                    </div>
                )}
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50 origin-top-right"
                    >
                        {/* Header: User Info */}
                        <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                            <div className="flex items-center gap-3">
                                {photoURL ? (
                                    <img src={photoURL} alt="Profile" className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-sm" />
                                ) : (
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-brand-500)] to-purple-600 flex items-center justify-center text-white text-lg font-bold shadow-sm border-2 border-white dark:border-gray-700">
                                        {getInitials(displayName)}
                                    </div>
                                )}
                                <div className="flex flex-col overflow-hidden">
                                    <span className="font-semibold text-gray-900 dark:text-white truncate">
                                        {displayName}
                                    </span>
                                    {email && (
                                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate flex items-center gap-1 mt-0.5">
                                            <Mail size={10} />
                                            {email}
                                        </span>
                                    )}
                                    {phone && (
                                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate flex items-center gap-1 mt-0.5">
                                            <Smartphone size={10} />
                                            {phone}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Menu Actions */}
                        <div className="p-2 space-y-1">
                            <button
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                                <User size={16} className="text-gray-400" />
                                View Profile
                            </button>
                            <button
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                                <Settings size={16} className="text-gray-400" />
                                Account Settings
                            </button>
                        </div>

                        <div className="p-2 border-t border-gray-100 dark:border-gray-700">
                            <button
                                onClick={logout}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors font-medium"
                            >
                                <LogOut size={16} />
                                Sign Out
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
