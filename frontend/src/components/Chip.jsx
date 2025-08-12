import React from 'react';

/**
 * Reusable Chip component for compact elements like filters or selections
 * @param {string} label - Chip label text
 * @param {string|React.ReactNode} icon - Optional icon to display before label
 * @param {string|React.ReactNode} avatar - Optional avatar to display before label
 * @param {function} onDelete - Function to call when delete button is clicked
 * @param {function} onClick - Function to call when chip is clicked
 * @param {string} variant - Chip variant: 'filled', 'outlined', 'soft'
 * @param {string} color - Chip color: 'default', 'primary', 'success', 'warning', 'error'
 * @param {string} size - Chip size: 'sm', 'md', 'lg'
 * @param {boolean} disabled - Whether the chip is disabled
 * @param {string} className - Additional CSS classes
 */
const Chip = ({
  label,
  icon,
  avatar,
  onDelete,
  onClick,
  variant = 'filled',
  color = 'default',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) => {
  // Handle click event
  const handleClick = (e) => {
    if (disabled) return;
    onClick && onClick(e);
  };
  
  // Handle delete event
  const handleDelete = (e) => {
    if (disabled) return;
    e.stopPropagation();
    onDelete && onDelete(e);
  };
  
  // Combine all classes
  const chipClasses = [
    'chip',
    `chip-${variant}`,
    `chip-${color}`,
    `chip-${size}`,
    onClick ? 'chip-clickable' : '',
    disabled ? 'chip-disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={chipClasses}
      onClick={handleClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      aria-disabled={disabled}
      {...props}
    >
      {avatar && <span className="chip-avatar">{avatar}</span>}
      {icon && !avatar && <span className="chip-icon">{icon}</span>}
      <span className="chip-label">{label}</span>
      {onDelete && (
        <button 
          type="button"
          className="chip-delete"
          onClick={handleDelete}
          aria-label="Remove"
          tabIndex={-1}
          disabled={disabled}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      )}
    </div>
  );
};

export default Chip;
