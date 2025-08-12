import React, { useState } from 'react';

/**
 * Reusable Rating component for collecting user feedback
 * @param {number} value - Current rating value
 * @param {function} onChange - Function to call when rating changes
 * @param {number} max - Maximum rating value
 * @param {boolean} readOnly - Whether rating is read-only
 * @param {boolean} showValue - Whether to show numeric value
 * @param {string} size - Rating size: 'sm', 'md', 'lg'
 * @param {string} className - Additional CSS classes
 */
const Rating = ({
  value = 0,
  onChange,
  max = 5,
  readOnly = false,
  showValue = false,
  size = 'md',
  className = '',
  ...props
}) => {
  const [hoverValue, setHoverValue] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  
  // Generate array of rating items
  const ratingItems = Array.from({ length: max }, (_, index) => index + 1);
  
  // Handle mouse enter on star
  const handleMouseEnter = (index) => {
    if (readOnly) return;
    setHoverValue(index);
  };
  
  // Handle mouse leave on container
  const handleMouseLeave = () => {
    if (readOnly) return;
    setHoverValue(0);
  };
  
  // Handle click on star
  const handleClick = (index) => {
    if (readOnly) return;
    onChange && onChange(index);
  };
  
  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (readOnly) return;
    
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      const newValue = Math.min(max, value + 1);
      onChange && onChange(newValue);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      const newValue = Math.max(1, value - 1);
      onChange && onChange(newValue);
    }
  };
  
  // Combine all classes
  const ratingClasses = [
    'rating',
    `rating-${size}`,
    readOnly ? 'rating-readonly' : '',
    isFocused ? 'rating-focused' : '',
    className
  ].filter(Boolean).join(' ');
  
  // Render star icon
  const renderStar = (filled) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill={filled ? 'currentColor' : 'none'} 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );

  return (
    <div className="rating-container">
      <div 
        className={ratingClasses}
        onMouseLeave={handleMouseLeave}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={handleKeyDown}
        role="radiogroup"
        aria-label="Rating"
        tabIndex={readOnly ? undefined : 0}
        {...props}
      >
        {ratingItems.map((index) => {
          // Determine if star should be filled
          const isActive = hoverValue ? index <= hoverValue : index <= value;
          
          return (
            <span 
              key={index}
              className={`rating-item ${isActive ? 'active' : ''}`}
              onMouseEnter={() => handleMouseEnter(index)}
              onClick={() => handleClick(index)}
              role={readOnly ? undefined : 'radio'}
              aria-checked={index === value}
              tabIndex={readOnly ? undefined : -1}
              aria-label={`${index} of ${max} stars`}
            >
              {renderStar(isActive)}
            </span>
          );
        })}
      </div>
      
      {showValue && (
        <span className="rating-value">
          {value} / {max}
        </span>
      )}
    </div>
  );
};

export default Rating;
