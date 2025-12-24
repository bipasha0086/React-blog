import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

// Create the Theme Context
const ThemeContext = createContext();

// Custom hook to use the Theme Context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Theme Provider Component
// Manages dark/light theme toggle
export const ThemeProvider = ({ children }) => {
  const { currentUser, updateProfile } = useAuth();
  const [theme, setTheme] = useState('light');

  // Load theme on mount
  useEffect(() => {
    if (currentUser?.theme) {
      setTheme(currentUser.theme);
    } else {
      const savedTheme = localStorage.getItem('blogTheme') || 'light';
      setTheme(savedTheme);
    }
  }, [currentUser]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (!currentUser) {
      localStorage.setItem('blogTheme', theme);
    }
  }, [theme, currentUser]);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);

    // Save to user profile if logged in
    if (currentUser) {
      updateProfile({ theme: newTheme });
    } else {
      localStorage.setItem('blogTheme', newTheme);
    }
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
