import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FavoritesNotification.css';

export default function FavoritesNotification({ message, type = 'success', isVisible, onClose }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`favorites-notification ${type}`}
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <div className="notification-content">
            <i className={`fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}`}></i>
            <span>{message}</span>
          </div>
          <button className="notification-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
} 