import React from 'react';

const LoadingSpinner = ({ size = 'medium', message = 'Cargando...' }) => {
  const spinnerSizes = {
    small: 'spinner-small',
    medium: 'spinner-medium',
    large: 'spinner-large'
  };

  return (
    <div className={`loading-spinner ${spinnerSizes[size]}`}>
      {message}
    </div>
  );
};

export default LoadingSpinner;
