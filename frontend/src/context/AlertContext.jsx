import React, { createContext, useContext, useState, useCallback } from 'react';
import Alert from '../components/Alert';

// Create context
const AlertContext = createContext();

// Generate unique ID for alerts
const generateId = () => `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

/**
 * Provider component for alert management
 */
export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]);

  // Add a new alert
  const addAlert = useCallback((message, type = 'info', timeout = 5000) => {
    const id = generateId();
    
    setAlerts(prevAlerts => [
      ...prevAlerts,
      { id, message, type, timeout }
    ]);
    
    return id;
  }, []);

  // Remove an alert by ID
  const removeAlert = useCallback((id) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== id));
  }, []);

  // Convenience methods for different alert types
  const success = useCallback((message, timeout = 5000) => {
    return addAlert(message, 'success', timeout);
  }, [addAlert]);

  const error = useCallback((message, timeout = 5000) => {
    return addAlert(message, 'error', timeout);
  }, [addAlert]);

  const warning = useCallback((message, timeout = 5000) => {
    return addAlert(message, 'warning', timeout);
  }, [addAlert]);

  const info = useCallback((message, timeout = 5000) => {
    return addAlert(message, 'info', timeout);
  }, [addAlert]);

  return (
    <AlertContext.Provider value={{ addAlert, removeAlert, success, error, warning, info }}>
      {children}
      
      {/* Render alerts */}
      <div className="alert-container">
        {alerts.map(alert => (
          <Alert
            key={alert.id}
            type={alert.type}
            message={alert.message}
            autoClose={alert.timeout}
            onClose={() => removeAlert(alert.id)}
          />
        ))}
      </div>
    </AlertContext.Provider>
  );
};

// Custom hook to use the alert context
export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }
  return context;
};

export default AlertContext;
