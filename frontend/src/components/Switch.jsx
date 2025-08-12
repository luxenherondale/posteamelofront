import React from 'react';

/**
 * Reusable Switch component for toggling options
 * @param {boolean} checked - Whether the switch is checked
 * @param {function} onChange - Function to call when switch is toggled
 * @param {string} label - Label text for the switch
 * @param {string} size - Switch size: 'sm', 'md', 'lg'
 * @param {boolean} disabled - Whether the switch is disabled
 * @param {string} className - Additional CSS classes
 */
const Switch = ({
  checked = false,
  onChange,
  label,
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) => {
  // Generate unique ID for accessibility
  const id = React.useId();
  
  // Handle change event
  const handleChange = (e) => {
    if (disabled) return;
    onChange && onChange(e.target.checked);
  };
  
  // Combine all classes
  const switchClasses = [
    'switch',
    `switch-${size}`,
    disabled ? 'switch-disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <label className={switchClasses} htmlFor={id}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className="switch-input"
        {...props}
      />
      <span className="switch-toggle" aria-hidden="true">
        <span className="switch-handle"></span>
      </span>
      {label && <span className="switch-label">{label}</span>}
    </label>
  );
};

export default Switch;
