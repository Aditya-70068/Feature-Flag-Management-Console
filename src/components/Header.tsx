import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import LogoIcon from './icons/LogoIcon';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, hasRole } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-secondary shadow-md">
      <div className="container mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-4">
          <LogoIcon className="w-10 h-10 text-primary" />
          <h1 className="text-2xl md:text-3xl font-bold text-text-main tracking-tight">
            Feature Flag Console
          </h1>
        </Link>

        <nav className="flex items-center space-x-4">
          <Link to="/" className="text-text-secondary hover:text-text-main">
            Dashboard
          </Link>
          <Link to="/simulate" className="text-text-secondary hover:text-text-main">
            Simulate
          </Link>
          {(hasRole('admin') || hasRole('editor')) && (
            <Link to="/audit" className="text-text-secondary hover:text-text-main">
              Audit Log
            </Link>
          )}
          {user && (
            <div className="flex items-center space-x-4">
              <span className="text-text-secondary">
                {user.name} ({user.role})
              </span>
              <button
                onClick={handleLogout}
                className="text-text-secondary hover:text-text-main"
              >
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

