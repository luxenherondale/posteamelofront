import React, { useState, useRef, useEffect } from 'react';

/**
 * Reusable Tooltip component to display additional information on hover
 * @param {React.ReactNode} children - Element that triggers the tooltip
 * @param {string} content - Tooltip content
 * @param {string} position - Tooltip position: 'top', 'bottom', 'left', 'right'
 * @param {string} className - Additional CSS classes
 */
const Tooltip = ({
  children,
  content,
  position = 'top',
  className = '',
  delay = 300,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const tooltipRef = useRef(null);
  const triggerRef = useRef(null);
  const timerRef = useRef(null);

  // Position the tooltip based on trigger element position
  useEffect(() => {
    if (isVisible && tooltipRef.current && triggerRef.current) {
      const trigger = triggerRef.current.getBoundingClientRect();
      const tooltip = tooltipRef.current;
      
      // Reset position to calculate proper dimensions
      tooltip.style.top = '0';
      tooltip.style.left = '0';
      
      const tooltipRect = tooltip.getBoundingClientRect();
      
      // Calculate position based on specified position
      switch (position) {
        case 'top':
          tooltip.style.bottom = `${window.innerHeight - trigger.top + 8}px`;
          tooltip.style.left = `${trigger.left + (trigger.width / 2) - (tooltipRect.width / 2)}px`;
          break;
        case 'bottom':
          tooltip.style.top = `${trigger.bottom + 8}px`;
          tooltip.style.left = `${trigger.left + (trigger.width / 2) - (tooltipRect.width / 2)}px`;
          break;
        case 'left':
          tooltip.style.top = `${trigger.top + (trigger.height / 2) - (tooltipRect.height / 2)}px`;
          tooltip.style.right = `${window.innerWidth - trigger.left + 8}px`;
          break;
        case 'right':
          tooltip.style.top = `${trigger.top + (trigger.height / 2) - (tooltipRect.height / 2)}px`;
          tooltip.style.left = `${trigger.right + 8}px`;
          break;
        default:
          tooltip.style.bottom = `${window.innerHeight - trigger.top + 8}px`;
          tooltip.style.left = `${trigger.left + (trigger.width / 2) - (tooltipRect.width / 2)}px`;
      }
      
      // Keep tooltip within viewport
      const tooltipUpdatedRect = tooltip.getBoundingClientRect();
      
      if (tooltipUpdatedRect.left < 0) {
        tooltip.style.left = '8px';
      }
      
      if (tooltipUpdatedRect.right > window.innerWidth) {
        tooltip.style.left = `${window.innerWidth - tooltipUpdatedRect.width - 8}px`;
      }
      
      if (tooltipUpdatedRect.top < 0) {
        tooltip.style.top = '8px';
      }
      
      if (tooltipUpdatedRect.bottom > window.innerHeight) {
        tooltip.style.top = `${window.innerHeight - tooltipUpdatedRect.height - 8}px`;
      }
    }
  }, [isVisible, position]);

  // Show tooltip with delay
  const showTooltip = () => {
    timerRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  // Hide tooltip and clear timer
  const hideTooltip = () => {
    clearTimeout(timerRef.current);
    setIsVisible(false);
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <>
      <div 
        className="tooltip-trigger"
        ref={triggerRef}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
      >
        {children}
      </div>
      
      {isVisible && content && (
        <div 
          className={`tooltip tooltip-${position} ${className}`}
          ref={tooltipRef}
          role="tooltip"
          {...props}
        >
          {content}
        </div>
      )}
    </>
  );
};

export default Tooltip;
