import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Phone, GitBranch, Globe, ArrowRight, Smartphone } from 'lucide-react';

export default function Login() {
    const { loginWithEmail, registerWithEmail, loginWithGoogle, loginWithGithub, loginWithPhone, verifyOTP, setupRecaptcha } = useAuth();
    const navigate = useNavigate();

    const [isRegistering, setIsRegistering] = useState(false);
    const [authMethod, setAuthMethod] = useState('email'); // 'email' or 'phone'

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');

    const [confirmationResult, setConfirmationResult] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isRegistering) {
                await registerWithEmail(email, password);
            } else {
                await loginWithEmail(email, password);
            }
            navigate('/');
        } catch (err) {
            setError(err.message || 'Failed to authenticate.');
        } finally {
            setLoading(false);
        }
    };

    const handleSocialAuth = async (provider) => {
        setError('');
        setLoading(true);
        try {
            if (provider === 'google') await loginWithGoogle();
            if (provider === 'github') await loginWithGithub();
            navigate('/');
        } catch (err) {
            setError(err.message || `Failed to authenticate with ${provider}.`);
        } finally {
            setLoading(false);
        }
    };

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            if (!window.recaptchaVerifier) {
                setupRecaptcha('recaptcha-container');
            }
            const result = await loginWithPhone(phoneNumber);
            setConfirmationResult(result);
        } catch (err) {
            setError(err.message || 'Failed to send OTP.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await verifyOTP(confirmationResult, otp);
            navigate('/');
        } catch (err) {
            setError('Invalid OTP code.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-4 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md glass-panel p-8 rounded-3xl shadow-2xl relative z-10"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-[var(--color-brand-600)] to-indigo-500 bg-clip-text text-transparent">
                        Study Companion By RAGHU
                    </h1>
                    <p className="text-gray-500 mt-2 text-sm">
                        {authMethod === 'email' ? (isRegistering ? 'Create your account to start learning' : 'Welcome back, student!') : 'Authenticate securely with your phone'}
                    </p>
                </div>

                {error && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 dark:bg-red-900/30 text-red-600 border border-red-200 dark:border-red-900/50 text-sm p-3 rounded-xl mb-6 text-center">
                        {error}
                    </motion.div>
                )}

                {/* Auth Method Tabs */}
                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-6">
                    <button
                        onClick={() => { setAuthMethod('email'); setConfirmationResult(null); }}
                        className={`flex-1 flex justify-center items-center gap-2 py-2 text-sm font-medium rounded-lg transition-all ${authMethod === 'email' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                    >
                        <Mail size={16} /> Email
                    </button>
                    <button
                        onClick={() => setAuthMethod('phone')}
                        className={`flex-1 flex justify-center items-center gap-2 py-2 text-sm font-medium rounded-lg transition-all ${authMethod === 'phone' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                    >
                        <Smartphone size={16} /> Phone
                    </button>
                </div>

                {authMethod === 'email' && (
                    <AnimatePresence mode="wait">
                        <motion.form
                            key="email-form"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            onSubmit={handleEmailAuth}
                            className="space-y-4"
                        >
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email address"
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-500)] focus:border-transparent outline-none transition-all"
                                />
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-500)] focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            <button
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white py-3 rounded-xl font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-70"
                            >
                                {loading ? 'Processing...' : (isRegistering ? 'Sign Up' : 'Sign In')}
                                {!loading && <ArrowRight size={18} />}
                            </button>

                            <div className="text-center mt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsRegistering(!isRegistering)}
                                    className="text-sm text-[var(--color-brand-600)] dark:text-[var(--color-brand-400)] hover:underline font-medium"
                                >
                                    {isRegistering ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
                                </button>
                            </div>
                        </motion.form>
                    </AnimatePresence>
                )}

                {authMethod === 'phone' && (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key="phone-form"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                        >
                            {!confirmationResult ? (
                                <form onSubmit={handleSendOTP} className="space-y-4">
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="tel"
                                            required
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            placeholder="+1 234 567 8900"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-500)] focus:border-transparent outline-none transition-all"
                                        />
                                    </div>
                                    <div id="recaptcha-container"></div>
                                    <button
                                        disabled={loading}
                                        className="w-full flex items-center justify-center gap-2 bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white py-3 rounded-xl font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-70"
                                    >
                                        {loading ? 'Sending OTP...' : 'Send OTP'}
                                        {!loading && <ArrowRight size={18} />}
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={handleVerifyOTP} className="space-y-4">
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="text"
                                            required
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            placeholder="Enter 6-digit code"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-500)] focus:border-transparent outline-none transition-all tracking-widest text-center text-lg font-mono"
                                        />
                                    </div>
                                    <button
                                        disabled={loading}
                                        className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-70"
                                    >
                                        {loading ? 'Verifying...' : 'Verify & Login'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setConfirmationResult(null)}
                                        className="w-full text-center text-sm text-gray-500 hover:text-gray-700 mt-2"
                                    >
                                        Change Phone Number
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </AnimatePresence>
                )}

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-[var(--border-color)]"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-3 bg-[var(--sidebar-bg)] text-gray-500">Or continue with</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => handleSocialAuth('google')}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl font-medium transition-all shadow-sm disabled:opacity-70"
                    >
                        <Globe size={18} className="text-red-500" />
                        Google
                    </button>
                    <button
                        onClick={() => handleSocialAuth('github')}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-[#24292e] hover:bg-[#1a1e22] border border-transparent text-white py-2.5 rounded-xl font-medium transition-all shadow-sm disabled:opacity-70"
                    >
                        <GitBranch size={18} />
                        GitHub
                    </button>
                </div>

            </motion.div>
        </div>
    );
}
