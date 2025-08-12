import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable Tag component for displaying categories, topics, or labels
 * @param {string} text - Tag text content
 * @param {string} color - Custom color for the tag
 * @param {string} size - Tag size: 'sm', 'md', 'lg'
 * @param {boolean} clickable - Whether tag is clickable
 * @param {string} to - Link destination if clickable
 * @param {function} onClick - Click handler function
 * @param {boolean} removable - Whether tag has a remove button
 * @param {function} onRemove - Remove handler function
 * @param {string} className - Additional CSS classes
 */
const Tag = ({
  text,
  color,
  size = 'md',
  clickable = false,
  to,
  onClick,
  removable = false,
  onRemove,
  className = '',
  ...props
}) => {
  // Combine all classes
  const tagClasses = [
    'tag',
    `tag-${size}`,
    clickable ? 'tag-clickable' : '',
    removable ? 'tag-removable' : '',
    className
  ].filter(Boolean).join(' ');

  // Custom style for color
  const style = color ? { backgroundColor: color } : {};

  // Handle click event
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  // Handle remove button click
  const handleRemove = (e) => {
    e.stopPropagation(); // Prevent triggering tag click
    if (onRemove) {
      onRemove();
    }
  };

  // Render tag content
  const renderTagContent = () => (
    <>
      <span className="tag-text">{text}</span>
      {removable && (
        <button 
          type="button" 
          className="tag-remove" 
          onClick={handleRemove}
          aria-label={`Remove ${text}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      )}
    </>
  );

  // Render as link if 'to' prop is provided
  if (to) {
    return (
      <Link 
        to={to} 
        className={tagClasses} 
        style={style} 
        {...props}
      >
        {renderTagContent()}
      </Link>
    );
  }

  // Render as button if clickable
  if (clickable) {
    return (
      <button 
        type="button" 
        className={tagClasses} 
        style={style} 
        onClick={handleClick}
        {...props}
      >
        {renderTagContent()}
      </button>
    );
  }

  // Render as span if not clickable
  return (
    <span 
      className={tagClasses} 
      style={style} 
      {...props}
    >
      {renderTagContent()}
    </span>
  );
};

export default Tag;
