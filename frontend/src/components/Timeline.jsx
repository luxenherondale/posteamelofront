import React from 'react';

/**
 * Reusable Timeline component for displaying chronological events
 * @param {Array} items - Array of timeline items
 * @param {string} orientation - Timeline orientation: 'vertical' or 'horizontal'
 * @param {boolean} alternating - Whether items should alternate sides (vertical only)
 * @param {string} className - Additional CSS classes
 */
const Timeline = ({
  items = [],
  orientation = 'vertical',
  alternating = false,
  className = '',
  ...props
}) => {
  // Combine all classes
  const timelineClasses = [
    'timeline',
    `timeline-${orientation}`,
    alternating && orientation === 'vertical' ? 'timeline-alternating' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={timelineClasses} {...props}>
      {items.map((item, index) => (
        <TimelineItem 
          key={item.id || index}
          title={item.title}
          date={item.date}
          content={item.content}
          icon={item.icon}
          status={item.status}
          position={alternating && orientation === 'vertical' ? (index % 2 === 0 ? 'left' : 'right') : undefined}
        />
      ))}
    </div>
  );
};

/**
 * Timeline Item component
 * @param {string} title - Item title
 * @param {string|Date} date - Item date
 * @param {string|React.ReactNode} content - Item content
 * @param {string|React.ReactNode} icon - Custom icon
 * @param {string} status - Item status: 'completed', 'current', 'pending'
 * @param {string} position - Item position: 'left' or 'right' (for alternating timeline)
 */
const TimelineItem = ({
  title,
  date,
  content,
  icon,
  status = 'completed',
  position
}) => {
  // Format date if it's a Date object
  const formattedDate = date instanceof Date 
    ? date.toLocaleDateString() 
    : date;
  
  // Default icon based on status
  const defaultIcon = () => {
    switch (status) {
      case 'completed':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        );
      case 'current':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="4"></circle>
          </svg>
        );
      case 'pending':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
          </svg>
        );
      default:
        return null;
    }
  };

  // Combine all classes
  const itemClasses = [
    'timeline-item',
    `timeline-item-${status}`,
    position ? `timeline-item-${position}` : ''
  ].filter(Boolean).join(' ');

  return (
    <div className={itemClasses}>
      <div className="timeline-marker">
        <div className="timeline-marker-icon">
          {icon || defaultIcon()}
        </div>
      </div>
      
      <div className="timeline-content">
        <div className="timeline-header">
          {title && <h3 className="timeline-title">{title}</h3>}
          {formattedDate && <span className="timeline-date">{formattedDate}</span>}
        </div>
        
        {content && <div className="timeline-body">{content}</div>}
      </div>
    </div>
  );
};

export default Timeline;
