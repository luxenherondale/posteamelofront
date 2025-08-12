import React from 'react';
import { getAvatarUrl } from '../utils/helpers';

/**
 * Reusable Avatar component for displaying user profile images
 * @param {string} src - Image source URL
 * @param {string} username - Username for fallback avatar generation
 * @param {string} size - Avatar size: 'xs', 'sm', 'md', 'lg', 'xl'
 * @param {string} status - Online status: 'online', 'offline', 'away', 'busy'
 * @param {boolean} bordered - Whether avatar should have a border
 * @param {string} className - Additional CSS classes
 */
const Avatar = ({
  src,
  username,
  size = 'md',
  status,
  bordered = false,
  className = '',
  ...props
}) => {
  // Handle image loading error by using generated avatar
  const handleError = (e) => {
    e.target.onerror = null;
    e.target.src = getAvatarUrl(username);
  };

  // Combine all classes
  const avatarClasses = [
    'avatar',
    `avatar-${size}`,
    bordered ? 'avatar-bordered' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={avatarClasses} {...props}>
      <img 
        src={src || getAvatarUrl(username)} 
        alt={username || 'User avatar'} 
        onError={handleError}
        className="avatar-img"
      />
      
      {status && (
        <span className={`avatar-status status-${status}`}></span>
      )}
    </div>
  );
};

export default Avatar;
