import React, { forwardRef } from 'react';

/**
 * Reusable Textarea component for forms
 */
const Textarea = forwardRef(({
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
  rows = 4,
  maxLength,
  ...props
}, ref) => {
  // Generate unique ID for textarea-label association
  const id = `textarea-${name}-${Math.random().toString(36).substr(2, 9)}`;
  
  // Determine if error should be shown
  const showError = error && touched;
  
  // Character count display
  const showCharCount = maxLength && typeof value === 'string';
  const charCount = value?.length || 0;
  
  return (
    <div className={`form-group ${showError ? 'has-error' : ''} ${className}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      
      <textarea
        ref={ref}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className="form-textarea"
        rows={rows}
        maxLength={maxLength}
        aria-invalid={showError ? 'true' : 'false'}
        {...props}
      />
      
      {showError && <div className="form-error">{error}</div>}
      {helperText && !showError && <div className="form-helper">{helperText}</div>}
      
      {showCharCount && (
        <div className={`char-count ${charCount > maxLength * 0.9 ? 'char-count-warning' : ''}`}>
          {charCount}/{maxLength}
        </div>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
