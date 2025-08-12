import React, { forwardRef } from 'react';

/**
 * Reusable Checkbox component for forms
 */
const Checkbox = forwardRef(({
  label,
  name,
  checked,
  onChange,
  onBlur,
  error,
  touched,
  disabled = false,
  className = '',
  helperText,
  ...props
}, ref) => {
  // Generate unique ID for checkbox-label association
  const id = `checkbox-${name}-${Math.random().toString(36).substr(2, 9)}`;
  
  // Determine if error should be shown
  const showError = error && touched;
  
  return (
    <div className={`checkbox-group ${showError ? 'has-error' : ''} ${className}`}>
      <div className="checkbox-wrapper">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className="checkbox-input"
          aria-invalid={showError ? 'true' : 'false'}
          {...props}
        />
        
        <label htmlFor={id} className="checkbox-label">
          {label}
        </label>
      </div>
      
      {showError && <div className="form-error">{error}</div>}
      {helperText && !showError && <div className="form-helper">{helperText}</div>}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';

export default Checkbox;
