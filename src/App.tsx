import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import FlagDetail from './pages/FlagDetail';
import NewFlag from './pages/NewFlag';
import AuditLog from './pages/AuditLog';
import Simulate from './pages/Simulate';
import Login from './pages/Login';
import './index.css';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-text-main font-sans">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <PrivateRoute>
                <Header />
                <main className="container mx-auto max-w-7xl p-4 md:p-8">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/flags/new" element={<NewFlag />} />
                    <Route path="/flags/:key" element={<FlagDetail />} />
                    <Route path="/audit" element={<AuditLog />} />
                    <Route path="/simulate" element={<Simulate />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </main>
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

