import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { AuthProvider, useAuth } from '@/context/AuthContext';

// Pages
import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import ModuleDetail from '@/pages/ModuleDetail';
import Community from '@/pages/Community';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import Profile from '@/pages/Profile';

// Styles
import '@/styles/globals.css';

// Protected Route Component
function ProtectedRoute({ element }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center text-black font-bold mx-auto mb-4 animate-pulse">
            TM
          </div>
          <p className="text-dim">Chargement...</p>
        </div>
      </div>
    );
  }

  return user ? element : <Navigate to="/login" replace />;
}

function AppContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
          <Route path="/module/:moduleId" element={<ProtectedRoute element={<ModuleDetail />} />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
