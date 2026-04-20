import { createContext, useState, useEffect, useContext } from 'react';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    signInWithPopup,
    RecaptchaVerifier,
    signInWithPhoneNumber
} from 'firebase/auth';
import { auth, googleProvider, githubProvider, isFirebaseConfigured } from '../config/firebase';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isFirebaseConfigured) {
            // Mock Auth using LocalStorage
            const storedUser = localStorage.getItem('study_companion_user');
            if (storedUser) {
                setCurrentUser(JSON.parse(storedUser));
            }
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const loginWithEmail = (email, password) => {
        if (!isFirebaseConfigured) {
            const mockUser = { uid: 'local-user', email, displayName: email.split('@')[0] };
            localStorage.setItem('study_companion_user', JSON.stringify(mockUser));
            setCurrentUser(mockUser);
            return Promise.resolve({ user: mockUser });
        }
        return signInWithEmailAndPassword(auth, email, password);
    };

    const registerWithEmail = (email, password) => {
        if (!isFirebaseConfigured) {
            const mockUser = { uid: 'local-user-new', email, displayName: email.split('@')[0] };
            localStorage.setItem('study_companion_user', JSON.stringify(mockUser));
            setCurrentUser(mockUser);
            return Promise.resolve({ user: mockUser });
        }
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const loginWithGoogle = () => {
        if (!isFirebaseConfigured) {
            const mockUser = { uid: 'local-google', email: 'guest@google.com', displayName: 'Mock Google User' };
            localStorage.setItem('study_companion_user', JSON.stringify(mockUser));
            setCurrentUser(mockUser);
            return Promise.resolve({ user: mockUser });
        }
        return signInWithPopup(auth, googleProvider);
    };

    const loginWithGithub = () => {
        if (!isFirebaseConfigured) {
            const mockUser = { uid: 'local-github', email: 'guest@github.com', displayName: 'Mock GitHub User' };
            localStorage.setItem('study_companion_user', JSON.stringify(mockUser));
            setCurrentUser(mockUser);
            return Promise.resolve({ user: mockUser });
        }
        return signInWithPopup(auth, githubProvider);
    };

    const setupRecaptcha = (containerId) => {
        if (!isFirebaseConfigured) {
            window.recaptchaVerifier = { verify: () => Promise.resolve() };
            return;
        }
        window.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
            'size': 'invisible',
            'callback': (response) => {}
        });
    };

    const loginWithPhone = (phoneNumber) => {
        if (!isFirebaseConfigured) {
            return Promise.resolve({
                confirm: (otp) => {
                    const mockUser = { uid: 'local-phone', phoneNumber, displayName: 'Mock Phone User' };
                    localStorage.setItem('study_companion_user', JSON.stringify(mockUser));
                    setCurrentUser(mockUser);
                    return Promise.resolve({ user: mockUser });
                }
            });
        }
        const appVerifier = window.recaptchaVerifier;
        return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
    };

    const verifyOTP = (confirmationResult, otp) => {
        return confirmationResult.confirm(otp);
    };

    const logout = () => {
        if (!isFirebaseConfigured) {
            localStorage.removeItem('study_companion_user');
            setCurrentUser(null);
            return Promise.resolve();
        }
        return signOut(auth);
    };

    const value = {
        currentUser,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        loginWithGithub,
        setupRecaptcha,
        loginWithPhone,
        verifyOTP,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
