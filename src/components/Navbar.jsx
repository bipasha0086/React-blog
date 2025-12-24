import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import '../styles/Navbar.css';

/**
 * Navbar Component
 * Provides navigation links throughout the application
 * Responsive design with mobile-friendly menu
 * Includes user authentication menu
 */
const Navbar = () => {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    showToast('You have been logged out successfully', 'success');
    setTimeout(() => {
      navigate('/login', { replace: true });
    }, 300);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserMenu]);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Brand */}
        <Link to="/" className="navbar-logo">
          📝 React Blog
        </Link>

        {/* Navigation Links */}
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">
              Home
            </Link>
          </li>
          {isAuthenticated && (
            <li className="navbar-item">
              <Link to="/create" className="navbar-link navbar-link-create">
                Create Post
              </Link>
            </li>
          )}

          {/* Theme Toggle */}
          <li className="navbar-item">
            <button onClick={toggleTheme} className="theme-toggle-btn" title="Toggle theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </li>

          {/* User Menu */}
          {isAuthenticated ? (
            <li className="navbar-item user-menu-container">
              <button
                className="user-menu-btn"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <span className="user-avatar">{currentUser.avatar}</span>
                <span className="user-name">{currentUser.username}</span>
              </button>

              {showUserMenu && (
                <div className="user-dropdown">
                  <Link
                    to="/settings"
                    className="dropdown-item"
                    onClick={() => setShowUserMenu(false)}
                  >
                    ⚙️ Settings
                  </Link>
                </div>
              )}
            </li>
          ) : (
            <>
              <li className="navbar-item">
                <Link to="/login" className="navbar-link">
                  Login
                </Link>
              </li>
              <li className="navbar-item">
                <Link to="/signup" className="navbar-link navbar-link-signup">
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
