import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BlogProvider } from './context/BlogContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { BookmarkProvider } from './context/BookmarkContext';
import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';
import FloatingActionButton from './components/FloatingActionButton';
import ScrollAnimations from './components/ScrollAnimations';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Settings from './pages/Settings';
import Vlogs from './pages/Vlogs';
import './styles/App.css';

/**
 * Main App Component
 * Sets up routing and wraps the application with context providers
 * 
 * Application Structure:
 * - AuthProvider: Manages user authentication
 * - BlogProvider: Provides global state management for blog posts
 * - ThemeProvider: Manages dark/light theme
 * - Router: Handles client-side routing
 * - Navbar: Navigation component (visible on all pages)
 * - Routes: Defines application routes
 */
function App() {
  return (
    <AuthProvider>
      <BookmarkProvider>
        <BlogProvider>
          <ThemeProvider>
            <ToastProvider>
              <Router>
                <div className="app">
                  {/* Animated Lavender Background */}
                  <AnimatedBackground />
                  {/* Scroll Animations */}
                  <ScrollAnimations />
                  {/* Floating Action Button */}
                  <FloatingActionButton />
                  {/* Navigation Bar */}
                  <Navbar />

                  {/* Main Content Area */}
                  <main className="main-content">
                <Routes>
                  {/* Home Page - List all blog posts */}
                  <Route path="/" element={<Home />} />

                  {/* Auth Pages */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />

                  {/* Protected Routes - Require Authentication */}
                  <Route
                    path="/create"
                    element={
                      <ProtectedRoute>
                        <CreatePost />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/settings"
                    element={
                      <ProtectedRoute>
                        <Settings />
                      </ProtectedRoute>
                    }
                  />

                  {/* Post Detail Page - View/Edit single blog post */}
                  <Route path="/post/:id" element={<PostDetail />} />

                  {/* Vlogs Page - Randomized vlog posts */}
                  <Route path="/vlogs" element={<Vlogs />} />

                  {/* 404 Page - Handle unknown routes */}
                  <Route
                    path="*"
                    element={
                      <div className="not-found-page">
                        <h1>404 - Page Not Found</h1>
                        <p>The page you're looking for doesn't exist.</p>
                        <a href="/" className="home-link">
                          Go back home
                        </a>
                      </div>
                    }
                  />
                </Routes>
              </main>

                  {/* Footer */}
                  <footer className="app-footer">
                    <p>© 2025 React Blog - Made by Bipasha</p>
                  </footer>
                </div>
              </Router>
            </ToastProvider>
          </ThemeProvider>
        </BlogProvider>
      </BookmarkProvider>
    </AuthProvider>
  );
}

export default App;
