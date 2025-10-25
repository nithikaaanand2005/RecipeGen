import React, { useState } from 'react';
import { useFavs } from '../context/FavoritesContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import FavoritesNotification from './FavoritesNotification';
import './UserProfile.css';

export default function UserProfile() {
  const { favs, clearFavorites, getUserInfo, migrateGuestFavorites, loading, error, user } = useFavs();
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [showMigratePrompt, setShowMigratePrompt] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const navigate = useNavigate();

  const userInfo = getUserInfo();

  // Check if user has guest favorites to migrate
  const hasGuestFavorites = () => {
    if (userInfo.isAuthenticated) {
      const guestFavs = localStorage.getItem('favs_guest');
      return guestFavs && JSON.parse(guestFavs).length > 0;
    }
    return false;
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      showNotification('Successfully signed out!', 'success');
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
      showNotification('Error signing out. Please try again.', 'error');
    }
  };

  const handleMigrateFavorites = async () => {
    try {
      await migrateGuestFavorites();
      setShowMigratePrompt(false);
      showNotification('Guest favorites successfully migrated to your account!', 'success');
    } catch (error) {
      showNotification('Failed to migrate favorites. Please try again.', 'error');
    }
  };

  const handleClearFavorites = async () => {
    try {
      await clearFavorites();
      setShowConfirmClear(false);
      showNotification('All favorites have been cleared successfully!', 'success');
    } catch (error) {
      showNotification('Failed to clear favorites. Please try again.', 'error');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="user-profile-loading">
          <div className="spinner"></div>
          <p>Loading user profile...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <motion.div 
        className="user-profile"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="profile-header">
          <div className="user-avatar">
            <i className="fas fa-user-circle"></i>
          </div>
          <div className="user-details">
            <h3>{userInfo.displayName}</h3>
            <p className="user-email">{userInfo.email || 'Guest User'}</p>
            <p className="user-status">
              <span className={`status-indicator ${userInfo.isAuthenticated ? 'authenticated' : 'guest'}`}></span>
              {userInfo.isAuthenticated ? 'Authenticated User' : 'Guest User'}
            </p>
          </div>
        </div>

        {error && (
          <motion.div 
            className="error-message"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <i className="fas fa-exclamation-triangle"></i>
            {error}
          </motion.div>
        )}

        <div className="favorites-stats">
          <div className="stat-card">
            <div className="stat-number">{favs.length}</div>
            <div className="stat-label">Favorite Recipes</div>
          </div>
        </div>

        {userInfo.isAuthenticated && hasGuestFavorites() && (
          <motion.div 
            className="migrate-prompt"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="prompt-content">
              <i className="fas fa-sync-alt"></i>
              <div>
                <h4>Migrate Guest Favorites</h4>
                <p>We found some favorites saved as a guest. Would you like to merge them with your account?</p>
              </div>
            </div>
            <button 
              className="btn-migrate"
              onClick={() => setShowMigratePrompt(true)}
            >
              Migrate Favorites
            </button>
          </motion.div>
        )}

        <div className="profile-actions">
          {userInfo.isAuthenticated && (
            <>
              <button 
                className="btn-clear-favorites"
                onClick={() => setShowConfirmClear(true)}
                disabled={favs.length === 0}
              >
                <i className="fas fa-trash"></i>
                Clear All Favorites
              </button>
              
              <button 
                className="btn-logout"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt"></i>
                Sign Out
              </button>
            </>
          )}
          
          {!userInfo.isAuthenticated && (
            <button 
              className="btn-login"
              onClick={() => navigate('/')}
            >
              <i className="fas fa-sign-in-alt"></i>
              Sign In
            </button>
          )}
        </div>

        {/* Confirmation Modals */}
        {showConfirmClear && (
          <div className="modal-overlay">
            <motion.div 
              className="confirmation-modal"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3>Clear All Favorites?</h3>
              <p>This action cannot be undone. All your favorite recipes will be permanently removed.</p>
              <div className="modal-actions">
                <button 
                  className="btn-cancel"
                  onClick={() => setShowConfirmClear(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-confirm"
                  onClick={handleClearFavorites}
                >
                  Clear All
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showMigratePrompt && (
          <div className="modal-overlay">
            <motion.div 
              className="confirmation-modal"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3>Migrate Guest Favorites?</h3>
              <p>This will merge your guest favorites with your account favorites. Duplicate recipes will be automatically removed.</p>
              <div className="modal-actions">
                <button 
                  className="btn-cancel"
                  onClick={() => setShowMigratePrompt(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-confirm"
                  onClick={handleMigrateFavorites}
                >
                  Migrate
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* Notification */}
      <FavoritesNotification
        message={notification.message}
        type={notification.type}
        isVisible={notification.show}
        onClose={() => setNotification({ show: false, message: '', type: 'success' })}
      />
    </>
  );
} 