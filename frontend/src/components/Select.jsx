import React, { forwardRef } from 'react';

/**
 * Reusable Select component for forms
 */
const Select = forwardRef(({
  label,
  name,
  value,
  onChange,
  onBlur,
  options = [],
  error,
  touched,
  required = false,
  disabled = false,
  className = '',
  helperText,
  placeholder = 'Seleccionar...',
  ...props
}, ref) => {
  // Generate unique ID for select-label association
  const id = `select-${name}-${Math.random().toString(36).substr(2, 9)}`;
  
  // Determine if error should be shown
  const showError = error && touched;
  
  return (
    <div className={`form-group ${showError ? 'has-error' : ''} ${className}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      
      <div className="select-wrapper">
        <select
          ref={ref}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className="form-select"
          aria-invalid={showError ? 'true' : 'false'}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          
          {options.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        
        {/* Custom arrow icon */}
        <div className="select-arrow">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
      
      {showError && <div className="form-error">{error}</div>}
      {helperText && !showError && <div className="form-helper">{helperText}</div>}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
