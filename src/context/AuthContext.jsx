import React, { createContext, useState, useEffect, useContext } from 'react';

// Create the Auth Context
const AuthContext = createContext();

// Custom hook to use the Auth Context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
// Manages user authentication, registration, and profile
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load users and current session from localStorage
  useEffect(() => {
    try {
      const savedUsers = localStorage.getItem('blogUsers');
      if (savedUsers) {
        setUsers(JSON.parse(savedUsers));
      }

      const currentSession = localStorage.getItem('currentUser');
      if (currentSession) {
        setCurrentUser(JSON.parse(currentSession));
      }
    } catch (error) {
      console.error('Error loading auth data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save users to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('blogUsers', JSON.stringify(users));
    }
  }, [users, loading]);

  // Register a new user
  const signup = (userData) => {
    // Check if username already exists
    if (users.some((user) => user.username === userData.username)) {
      return { success: false, error: 'Username already exists' };
    }

    // Check if email already exists
    if (users.some((user) => user.email === userData.email)) {
      return { success: false, error: 'Email already exists' };
    }

    const newUser = {
      id: Date.now(),
      username: userData.username,
      email: userData.email,
      password: userData.password, // In production, this should be hashed
      fullName: userData.fullName || '',
      bio: '',
      avatar: userData.avatar || '👤',
      theme: 'light',
      emailNotifications: true,
      createdAt: new Date().toISOString(),
    };

    setUsers([...users, newUser]);
    
    // Auto login after signup
    const userSession = { ...newUser };
    delete userSession.password; // Don't store password in session
    setCurrentUser(userSession);
    localStorage.setItem('currentUser', JSON.stringify(userSession));

    return { success: true, user: userSession };
  };

  // Login user
  const login = (username, password) => {
    const user = users.find(
      (u) => (u.username === username || u.email === username) && u.password === password
    );

    if (!user) {
      return { success: false, error: 'Invalid username or password' };
    }

    const userSession = { ...user };
    delete userSession.password; // Don't store password in session
    setCurrentUser(userSession);
    localStorage.setItem('currentUser', JSON.stringify(userSession));

    return { success: true, user: userSession };
  };

  // Logout user
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  // Update user profile
  const updateProfile = (updates) => {
    if (!currentUser) return { success: false, error: 'No user logged in' };

    // Check if username is being changed and if it's already taken
    if (updates.username && updates.username !== currentUser.username) {
      if (users.some((u) => u.username === updates.username && u.id !== currentUser.id)) {
        return { success: false, error: 'Username already taken' };
      }
    }

    // Update user in users array
    const updatedUsers = users.map((user) =>
      user.id === currentUser.id ? { ...user, ...updates } : user
    );
    setUsers(updatedUsers);

    // Update current session
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    return { success: true, user: updatedUser };
  };

  // Change password
  const changePassword = (currentPassword, newPassword) => {
    if (!currentUser) return { success: false, error: 'No user logged in' };

    const user = users.find((u) => u.id === currentUser.id);
    if (user.password !== currentPassword) {
      return { success: false, error: 'Current password is incorrect' };
    }

    const updatedUsers = users.map((u) =>
      u.id === currentUser.id ? { ...u, password: newPassword } : u
    );
    setUsers(updatedUsers);

    return { success: true };
  };

  const value = {
    currentUser,
    users,
    loading,
    signup,
    login,
    logout,
    updateProfile,
    changePassword,
    isAuthenticated: !!currentUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
