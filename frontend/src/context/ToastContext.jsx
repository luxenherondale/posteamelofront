import React, { createContext, useContext, useState, useCallback } from 'react';
import Toast from '../components/Toast';

// Create context
const ToastContext = createContext();

/**
 * Toast Provider Component
 * Manages toast notifications globally
 */
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // Add a new toast
  const addToast = useCallback((message, type = 'info', duration = 3000, position = 'top-right') => {
    const id = Math.random().toString(36).substring(2, 9);
    
    setToasts((prevToasts) => [
      ...prevToasts,
      {
        id,
        message,
        type,
        duration,
        position
      }
    ]);
    
    return id;
  }, []);

  // Remove a toast by ID
  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter(toast => toast.id !== id));
  }, []);

  // Convenience methods for different toast types
  const success = useCallback((message, duration, position) => {
    return addToast(message, 'success', duration, position);
  }, [addToast]);

  const error = useCallback((message, duration, position) => {
    return addToast(message, 'error', duration, position);
  }, [addToast]);

  const warning = useCallback((message, duration, position) => {
    return addToast(message, 'warning', duration, position);
  }, [addToast]);

  const info = useCallback((message, duration, position) => {
    return addToast(message, 'info', duration, position);
  }, [addToast]);

  // Group toasts by position
  const groupedToasts = toasts.reduce((acc, toast) => {
    if (!acc[toast.position]) {
      acc[toast.position] = [];
    }
    acc[toast.position].push(toast);
    return acc;
  }, {});

  return (
    <ToastContext.Provider
      value={{
        addToast,
        removeToast,
        success,
        error,
        warning,
        info
      }}
    >
      {children}
      
      {/* Render toast containers for each position */}
      {Object.entries(groupedToasts).map(([position, positionToasts]) => (
        <div key={position} className={`toast-container toast-container-${position}`}>
          {positionToasts.map((toast) => (
            <Toast
              key={toast.id}
              type={toast.type}
              message={toast.message}
              duration={toast.duration}
              position={toast.position}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </div>
      ))}
    </ToastContext.Provider>
  );
};

// Custom hook to use toast context
export const useToast = () => {
  const context = useContext(ToastContext);
  
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  
  return context;
};

export default ToastContext;
