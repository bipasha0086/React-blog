import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/FloatingActionButton.css';

/**
 * Floating Action Button (FAB)
 * Quick actions for authenticated users
 */
const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  // Hide FAB on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  if (!isAuthenticated) return null;

  const actions = [
    { icon: '✏️', label: 'New Post', action: () => navigate('/create') },
    { icon: '⚙️', label: 'Settings', action: () => navigate('/settings') },
    { icon: '🏠', label: 'Home', action: () => navigate('/') },
  ];

  return (
    <div className={`fab-container ${isVisible ? 'visible' : 'hidden'}`}>
      {isOpen && (
        <div className="fab-actions">
          {actions.map((item, idx) => (
            <button
              key={idx}
              className="fab-action"
              onClick={() => {
                item.action();
                setIsOpen(false);
              }}
              title={item.label}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <span className="fab-icon">{item.icon}</span>
              <span className="fab-label">{item.label}</span>
            </button>
          ))}
        </div>
      )}
      <button
        className={`fab-main ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Quick actions"
      >
        <span className="fab-icon">{isOpen ? '✕' : '+'}</span>
      </button>
    </div>
  );
};

export default FloatingActionButton;
