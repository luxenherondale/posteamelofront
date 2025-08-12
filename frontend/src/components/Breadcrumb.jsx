import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable Breadcrumb component for navigation
 * @param {Array} items - Array of breadcrumb items with label and to (path)
 * @param {string} separator - Custom separator character or element
 * @param {string} className - Additional CSS classes
 */
const Breadcrumb = ({
  items = [],
  separator = '/',
  className = '',
  ...props
}) => {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <nav 
      className={`breadcrumb ${className}`} 
      aria-label="breadcrumb"
      {...props}
    >
      <ol className="breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li 
              key={index} 
              className={`breadcrumb-item ${isLast ? 'active' : ''}`}
              aria-current={isLast ? 'page' : undefined}
            >
              {isLast || !item.to ? (
                <span className="breadcrumb-text">{item.label}</span>
              ) : (
                <Link to={item.to} className="breadcrumb-link">
                  {item.icon && <span className="breadcrumb-icon">{item.icon}</span>}
                  {item.label}
                </Link>
              )}
              
              {!isLast && (
                <span className="breadcrumb-separator">{separator}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
