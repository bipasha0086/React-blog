import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Settings.css';

/**
 * Settings Page Component
 * Allows users to manage their profile and preferences
 */
const Settings = () => {
  const { currentUser, updateProfile, changePassword, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    fullName: currentUser?.fullName || '',
    username: currentUser?.username || '',
    email: currentUser?.email || '',
    bio: currentUser?.bio || '',
    avatar: currentUser?.avatar || '👤',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: currentUser?.emailNotifications ?? true,
  });

  const [profileErrors, setProfileErrors] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Avatar options
  const avatarOptions = ['👤', '😀', '😎', '🤓', '🧑‍💻', '👨‍💼', '👩‍💼', '🧙', '🦸', '🎨', '🚀', '⭐'];

  // Handle profile input changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
    if (profileErrors[name]) {
      setProfileErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Handle password input changes
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate profile form
  const validateProfile = () => {
    const errors = {};

    if (!profileData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    }

    if (!profileData.username.trim()) {
      errors.username = 'Username is required';
    } else if (profileData.username.trim().length < 3) {
      errors.username = 'Username must be at least 3 characters';
    }

    if (!profileData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email)) {
      errors.email = 'Invalid email format';
    }

    setProfileErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Validate password form
  const validatePassword = () => {
    const errors = {};

    if (!passwordData.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }

    if (!passwordData.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 6) {
      errors.newPassword = 'Password must be at least 6 characters';
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle profile update
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!validateProfile()) return;

    setIsLoading(true);

    setTimeout(() => {
      const result = updateProfile(profileData);

      if (result.success) {
        setSuccessMessage('Profile updated successfully!');
      } else {
        setErrorMessage(result.error);
      }

      setIsLoading(false);
    }, 500);
  };

  // Handle password change
  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!validatePassword()) return;

    setIsLoading(true);

    setTimeout(() => {
      const result = changePassword(passwordData.currentPassword, passwordData.newPassword);

      if (result.success) {
        setSuccessMessage('Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setErrorMessage(result.error);
      }

      setIsLoading(false);
    }, 500);
  };

  // Handle preferences update
  const handlePreferencesUpdate = () => {
    setSuccessMessage('');
    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      const result = updateProfile(preferences);

      if (result.success) {
        setSuccessMessage('Preferences updated successfully!');
      } else {
        setErrorMessage(result.error);
      }

      setIsLoading(false);
    }, 300);
  };

  // Handle logout
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      logout();
      showToast('You have been signed out successfully', 'success');
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 300);
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-container">
        <header className="settings-header">
          <h1 className="settings-title">Settings</h1>
          <p className="settings-subtitle">Manage your account and preferences</p>
        </header>

        {/* Tabs */}
        <div className="settings-tabs">
          <button
            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            👤 Profile
          </button>
          <button
            className={`tab-button ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            🔒 Security
          </button>
          <button
            className={`tab-button ${activeTab === 'preferences' ? 'active' : ''}`}
            onClick={() => setActiveTab('preferences')}
          >
            ⚙️ Preferences
          </button>
        </div>

        {/* Alert Messages */}
        {successMessage && (
          <div className="settings-alert success">
            <span className="alert-icon">✅</span>
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="settings-alert error">
            <span className="alert-icon">⚠️</span>
            {errorMessage}
          </div>
        )}

        {/* Tab Content */}
        <div className="settings-content">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="settings-section">
              <h2 className="section-title">Profile Information</h2>

              <form onSubmit={handleProfileUpdate} className="settings-form">
                {/* Avatar Selection */}
                <div className="form-group">
                  <label className="form-label">Avatar</label>
                  <div className="avatar-grid">
                    {avatarOptions.map((avatar) => (
                      <button
                        key={avatar}
                        type="button"
                        className={`avatar-option ${profileData.avatar === avatar ? 'active' : ''}`}
                        onClick={() => setProfileData((prev) => ({ ...prev, avatar }))}
                        disabled={isLoading}
                      >
                        {avatar}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Full Name */}
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={profileData.fullName}
                    onChange={handleProfileChange}
                    className={`form-input ${profileErrors.fullName ? 'input-error' : ''}`}
                    disabled={isLoading}
                  />
                  {profileErrors.fullName && (
                    <span className="form-error">{profileErrors.fullName}</span>
                  )}
                </div>

                {/* Username */}
                <div className="form-group">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={profileData.username}
                    onChange={handleProfileChange}
                    className={`form-input ${profileErrors.username ? 'input-error' : ''}`}
                    disabled={isLoading}
                  />
                  {profileErrors.username && (
                    <span className="form-error">{profileErrors.username}</span>
                  )}
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleProfileChange}
                    className={`form-input ${profileErrors.email ? 'input-error' : ''}`}
                    disabled={isLoading}
                  />
                  {profileErrors.email && (
                    <span className="form-error">{profileErrors.email}</span>
                  )}
                </div>

                {/* Bio */}
                <div className="form-group">
                  <label htmlFor="bio" className="form-label">
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={profileData.bio}
                    onChange={handleProfileChange}
                    className="form-textarea"
                    rows="4"
                    placeholder="Tell us about yourself..."
                    disabled={isLoading}
                  />
                </div>

                <button type="submit" className="settings-btn primary" disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="settings-section">
              {/* Account Status Section */}
              <div className="account-status-section">
                <h2 className="section-title">Account Status</h2>
                <div className="status-card">
                  <div className="status-info">
                    <div className="status-badge signed-in">
                      <span className="status-icon">✓</span>
                      <span className="status-text">Signed In</span>
                    </div>
                    <div className="status-details">
                      <p className="status-user">
                        <span className="user-avatar-large">{currentUser.avatar}</span>
                        <span className="user-info">
                          <strong>{currentUser.username}</strong>
                          <span className="user-email">{currentUser.email}</span>
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="status-actions">
                    <button onClick={handleLogout} className="settings-btn danger">
                      🚪 Sign Out
                    </button>
                    <p className="status-hint">You'll be redirected to the sign in page</p>
                  </div>
                </div>
              </div>

              <h2 className="section-title">Change Password</h2>

              <form onSubmit={handlePasswordUpdate} className="settings-form">
                {/* Current Password */}
                <div className="form-group">
                  <label htmlFor="currentPassword" className="form-label">
                    Current Password
                  </label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className={`form-input ${passwordErrors.currentPassword ? 'input-error' : ''}`}
                    disabled={isLoading}
                  />
                  {passwordErrors.currentPassword && (
                    <span className="form-error">{passwordErrors.currentPassword}</span>
                  )}
                </div>

                {/* New Password */}
                <div className="form-group">
                  <label htmlFor="newPassword" className="form-label">
                    New Password
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className={`form-input ${passwordErrors.newPassword ? 'input-error' : ''}`}
                    disabled={isLoading}
                  />
                  {passwordErrors.newPassword && (
                    <span className="form-error">{passwordErrors.newPassword}</span>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="form-group">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className={`form-input ${passwordErrors.confirmPassword ? 'input-error' : ''}`}
                    disabled={isLoading}
                  />
                  {passwordErrors.confirmPassword && (
                    <span className="form-error">{passwordErrors.confirmPassword}</span>
                  )}
                </div>

                <button type="submit" className="settings-btn primary" disabled={isLoading}>
                  {isLoading ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="settings-section">
              <h2 className="section-title">Preferences</h2>

              {/* Theme Toggle */}
              <div className="preference-item">
                <div className="preference-info">
                  <h3 className="preference-title">Dark Mode</h3>
                  <p className="preference-description">
                    Toggle between light and dark theme
                  </p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={theme === 'dark'}
                    onChange={toggleTheme}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              {/* Email Notifications */}
              <div className="preference-item">
                <div className="preference-info">
                  <h3 className="preference-title">Email Notifications</h3>
                  <p className="preference-description">
                    Receive email updates about your posts
                  </p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={preferences.emailNotifications}
                    onChange={(e) => {
                      setPreferences((prev) => ({
                        ...prev,
                        emailNotifications: e.target.checked,
                      }));
                      handlePreferencesUpdate();
                    }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
