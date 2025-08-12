import React, { useState, useRef, useEffect } from 'react';

/**
 * Accordion Item Component
 * @param {string} title - Title of the accordion item
 * @param {React.ReactNode} children - Content of the accordion item
 * @param {boolean} isOpen - Whether the accordion is initially open
 * @param {function} onToggle - Function to call when accordion is toggled
 * @param {string} className - Additional CSS classes
 */
export const AccordionItem = ({
  title,
  children,
  isOpen = false,
  onToggle,
  className = '',
  ...props
}) => {
  const [open, setOpen] = useState(isOpen);
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  // Update height when content changes or when open state changes
  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(open ? contentRef.current.scrollHeight : 0);
    }
  }, [open, children]);

  // Handle toggle
  const handleToggle = () => {
    const newOpenState = !open;
    setOpen(newOpenState);
    
    if (onToggle) {
      onToggle(newOpenState);
    }
  };

  return (
    <div 
      className={`accordion-item ${open ? 'accordion-open' : ''} ${className}`}
      {...props}
    >
      <button
        className="accordion-header"
        onClick={handleToggle}
        aria-expanded={open}
        type="button"
      >
        <span className="accordion-title">{title}</span>
        <span className="accordion-icon">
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
        </span>
      </button>
      <div 
        className="accordion-content"
        style={{ height: `${contentHeight}px` }}
        aria-hidden={!open}
      >
        <div className="accordion-body" ref={contentRef}>
          {children}
        </div>
      </div>
    </div>
  );
};

/**
 * Accordion Component
 * @param {Array} items - Array of accordion items with title and content
 * @param {boolean} allowMultiple - Whether multiple items can be open at once
 * @param {string} className - Additional CSS classes
 */
const Accordion = ({
  items = [],
  allowMultiple = false,
  className = '',
  ...props
}) => {
  const [openItems, setOpenItems] = useState([]);

  // Handle item toggle
  const handleItemToggle = (index, isOpen) => {
    if (allowMultiple) {
      // For multiple open items
      setOpenItems(prev => 
        isOpen 
          ? [...prev, index] 
          : prev.filter(i => i !== index)
      );
    } else {
      // For single open item
      setOpenItems(isOpen ? [index] : []);
    }
  };

  return (
    <div className={`accordion ${className}`} {...props}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          isOpen={openItems.includes(index)}
          onToggle={(isOpen) => handleItemToggle(index, isOpen)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};

export default Accordion;
