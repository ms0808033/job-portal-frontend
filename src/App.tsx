// src/App.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import SeekerDashboard from './pages/SeekerDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import AuthPage from './pages/AuthPage';
import AuthCallback from './pages/AuthCallback';

export default function App() {
  const { isAuthenticated, role } = useAuthStore();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Landing Page */}
        <Route index element={
          !isAuthenticated ? <LandingPage /> :
            role === 'SEEKER' ? <Navigate to="/jobs" replace /> :
              <Navigate to="/admin" replace />
        } />

        {/* Authentication Route */}
        <Route path="auth" element={
          !isAuthenticated ? <AuthPage /> :
            <Navigate to={role === 'SEEKER' ? "/jobs" : "/admin"} replace />
        } />

        {/* Seeker Routes */}
        <Route path="jobs" element={
          isAuthenticated && role === 'SEEKER' ? <SeekerDashboard /> : <Navigate to="/auth" replace />
        } />

        {/* Recruiter / Admin Routes */}
        <Route path="admin" element={
          isAuthenticated && role === 'RECRUITER' ? <RecruiterDashboard /> : <Navigate to="/auth" replace />
        } />
      </Route>
      <Route path="auth/callback" element={<AuthCallback />} />
    </Routes>
  );
}