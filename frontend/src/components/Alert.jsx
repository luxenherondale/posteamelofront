import React, { useState, useEffect } from 'react';

/**
 * Alert component for displaying messages
 * @param {string} type - Type of alert: 'success', 'error', 'warning', 'info'
 * @param {string} message - Message to display
 * @param {boolean} dismissible - Whether the alert can be dismissed
 * @param {number} autoClose - Time in ms to auto-close the alert (0 to disable)
 * @param {function} onClose - Function to call when alert is closed
 */
const Alert = ({ 
  type = 'info', 
  message, 
  dismissible = true, 
  autoClose = 0,
  onClose = () => {}
}) => {
  const [visible, setVisible] = useState(true);

  // Auto-close timer
  useEffect(() => {
    if (autoClose > 0 && visible) {
      const timer = setTimeout(() => {
        setVisible(false);
        onClose();
      }, autoClose);
      
      return () => clearTimeout(timer);
    }
  }, [autoClose, visible, onClose]);

  // Handle close button click
  const handleClose = () => {
    setVisible(false);
    onClose();
  };

  if (!visible || !message) return null;

  return (
    <div className={`alert alert-${type}`}>
      <div className="alert-content">
        {type === 'success' && <span className="alert-icon">✓</span>}
        {type === 'error' && <span className="alert-icon">✕</span>}
        {type === 'warning' && <span className="alert-icon">⚠</span>}
        {type === 'info' && <span className="alert-icon">ℹ</span>}
        <span className="alert-message">{message}</span>
      </div>
      
      {dismissible && (
        <button 
          className="alert-close" 
          onClick={handleClose}
          aria-label="Cerrar"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;
