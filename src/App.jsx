import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from './context/AuthContext';

// Layout
import AppLayout from './components/layout/AppLayout';

// Pages
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Tasks from './pages/Tasks';
import Revision from './pages/Revision';
import AITools from './pages/AITools';
import Login from './pages/Login';

import { isFirebaseConfigured } from './config/firebase';

// Private Route Wrapper
function PrivateRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" replace />;
}

function App() {
  const location = useLocation();

    // If Firebase isn't configured, we fall back to mock localStorage auth implicitly.

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/" element={<PrivateRoute><AppLayout><Dashboard /></AppLayout></PrivateRoute>} />
        <Route path="/subjects" element={<PrivateRoute><AppLayout><Subjects /></AppLayout></PrivateRoute>} />
        <Route path="/tasks" element={<PrivateRoute><AppLayout><Tasks /></AppLayout></PrivateRoute>} />
        <Route path="/revision" element={<PrivateRoute><AppLayout><Revision /></AppLayout></PrivateRoute>} />
        <Route path="/ai-tools" element={<PrivateRoute><AppLayout><AITools /></AppLayout></PrivateRoute>} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
