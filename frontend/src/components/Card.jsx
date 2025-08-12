import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, truncateText } from '../utils/helpers';

/**
 * Reusable Card component for displaying content in a card format
 * @param {Object} props - Component props
 */
const Card = ({ 
  title, 
  content, 
  image, 
  author, 
  date, 
  category,
  likes = 0,
  comments = 0,
  id,
  linkTo,
  className = '',
  onClick,
  compact = false
}) => {
  const cardClasses = `card ${compact ? 'card-compact' : ''} ${className}`;
  
  // Card wrapper - either a link or a div depending on if linkTo is provided
  const CardWrapper = ({ children }) => {
    if (linkTo) {
      return (
        <Link to={linkTo} className={cardClasses}>
          {children}
        </Link>
      );
    }
    
    return (
      <div className={cardClasses} onClick={onClick}>
        {children}
      </div>
    );
  };

  return (
    <CardWrapper>
      {image && (
        <div className="card-image">
          <img src={image} alt={title} loading="lazy" />
        </div>
      )}
      
      <div className="card-content">
        {category && (
          <Link to={`/category/${category}`} className="card-category">
            {category}
          </Link>
        )}
        
        <h3 className="card-title">{title}</h3>
        
        {content && (
          <p className="card-text">
            {truncateText(content, compact ? 80 : 150)}
          </p>
        )}
        
        <div className="card-meta">
          {author && (
            <Link to={`/user/${author.id}`} className="card-author">
              <img 
                src={author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&background=random`} 
                alt={author.name} 
                className="author-avatar" 
              />
              <span>{author.name}</span>
            </Link>
          )}
          
          {date && (
            <span className="card-date">
              {formatDate(date)}
            </span>
          )}
        </div>
        
        {(likes > 0 || comments > 0) && (
          <div className="card-stats">
            {likes > 0 && (
              <span className="card-likes">
                <i className="icon-heart"></i> {likes}
              </span>
            )}
            
            {comments > 0 && (
              <span className="card-comments">
                <i className="icon-comment"></i> {comments}
              </span>
            )}
          </div>
        )}
      </div>
    </CardWrapper>
  );
};

export default Card;
