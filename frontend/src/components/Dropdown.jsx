import React, { useState, useRef, useEffect } from 'react';

/**
 * Reusable Dropdown component for menus and navigation
 * @param {React.ReactNode} trigger - Element that triggers the dropdown
 * @param {Array} items - Array of dropdown items
 * @param {string} position - Dropdown position: 'bottom-left', 'bottom-right', 'top-left', 'top-right'
 * @param {string} className - Additional CSS classes
 */
const Dropdown = ({
  trigger,
  items = [],
  position = 'bottom-left',
  className = '',
  width = 200,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close dropdown when pressing escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className={`dropdown ${className}`} {...props}>
      <div 
        className="dropdown-trigger" 
        onClick={toggleDropdown}
        ref={triggerRef}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {trigger}
      </div>
      
      {isOpen && (
        <div 
          className={`dropdown-menu dropdown-${position}`} 
          ref={dropdownRef}
          style={{ width: `${width}px` }}
          role="menu"
        >
          <div className="dropdown-content">
            {items.map((item, index) => (
              <React.Fragment key={index}>
                {item.divider ? (
                  <div className="dropdown-divider"></div>
                ) : item.header ? (
                  <div className="dropdown-header">{item.header}</div>
                ) : (
                  <div 
                    className={`dropdown-item ${item.disabled ? 'disabled' : ''}`}
                    onClick={() => {
                      if (!item.disabled && item.onClick) {
                        item.onClick();
                        setIsOpen(false);
                      }
                    }}
                  >
                    {item.icon && <span className="dropdown-item-icon">{item.icon}</span>}
                    <span className="dropdown-item-text">{item.label}</span>
                    {item.badge && <span className="dropdown-item-badge">{item.badge}</span>}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
