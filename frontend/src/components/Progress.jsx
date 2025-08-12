import React from 'react';

/**
 * Reusable Progress Bar component
 * @param {number} value - Current progress value (0-100)
 * @param {string} variant - Progress bar variant: 'default', 'success', 'warning', 'danger'
 * @param {boolean} striped - Whether to show striped pattern
 * @param {boolean} animated - Whether to animate the stripes
 * @param {boolean} showLabel - Whether to show percentage label
 * @param {string} size - Progress bar size: 'sm', 'md', 'lg'
 * @param {string} className - Additional CSS classes
 */
export const ProgressBar = ({
  value = 0,
  variant = 'default',
  striped = false,
  animated = false,
  showLabel = false,
  size = 'md',
  className = '',
  ...props
}) => {
  // Ensure value is between 0 and 100
  const progressValue = Math.min(Math.max(0, value), 100);
  
  // Combine all classes
  const progressClasses = [
    'progress',
    `progress-${size}`,
    className
  ].filter(Boolean).join(' ');
  
  const barClasses = [
    'progress-bar',
    `progress-bar-${variant}`,
    striped ? 'progress-bar-striped' : '',
    animated ? 'progress-bar-animated' : ''
  ].filter(Boolean).join(' ');

  return (
    <div className={progressClasses} {...props}>
      <div 
        className={barClasses} 
        role="progressbar" 
        style={{ width: `${progressValue}%` }}
        aria-valuenow={progressValue} 
        aria-valuemin="0" 
        aria-valuemax="100"
      >
        {showLabel && <span className="progress-label">{Math.round(progressValue)}%</span>}
      </div>
    </div>
  );
};

/**
 * Reusable Steps component for multi-step processes
 * @param {Array} steps - Array of step objects with label and optional description
 * @param {number} currentStep - Index of current active step (0-based)
 * @param {string} orientation - Steps orientation: 'horizontal', 'vertical'
 * @param {string} className - Additional CSS classes
 */
export const Steps = ({
  steps = [],
  currentStep = 0,
  orientation = 'horizontal',
  className = '',
  ...props
}) => {
  // Combine all classes
  const stepsClasses = [
    'steps',
    `steps-${orientation}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={stepsClasses} {...props}>
      {steps.map((step, index) => {
        // Determine step status
        let status = 'pending';
        if (index < currentStep) status = 'completed';
        if (index === currentStep) status = 'current';
        
        return (
          <div 
            key={index} 
            className={`step step-${status}`}
            aria-current={index === currentStep ? 'step' : undefined}
          >
            <div className="step-indicator">
              {status === 'completed' ? (
                <span className="step-check">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
              ) : (
                <span className="step-number">{index + 1}</span>
              )}
            </div>
            <div className="step-content">
              <div className="step-title">{step.label}</div>
              {step.description && (
                <div className="step-description">{step.description}</div>
              )}
            </div>
            {index < steps.length - 1 && <div className="step-connector" />}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Progress component that exports both ProgressBar and Steps
 */
const Progress = {
  Bar: ProgressBar,
  Steps: Steps
};

export default Progress;
