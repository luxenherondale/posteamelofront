import React, { forwardRef } from 'react';

/**
 * Reusable Input component for forms
 */
const Input = forwardRef(({
  type = 'text',
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  required = false,
  disabled = false,
  className = '',
  helperText,
  icon,
  ...props
}, ref) => {
  // Generate unique ID for input-label association
  const id = `input-${name}-${Math.random().toString(36).substr(2, 9)}`;
  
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
      
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        
        <input
          ref={ref}
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={`form-input ${icon ? 'has-icon' : ''}`}
          aria-invalid={showError ? 'true' : 'false'}
          {...props}
        />
      </div>
      
      {showError && <div className="form-error">{error}</div>}
      {helperText && !showError && <div className="form-helper">{helperText}</div>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
