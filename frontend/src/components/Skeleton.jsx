import React from 'react';

/**
 * Reusable Skeleton component for loading states
 * @param {string} variant - Skeleton variant: 'text', 'circle', 'rect', 'card', 'avatar'
 * @param {number} width - Width in pixels or percentage (string)
 * @param {number} height - Height in pixels
 * @param {boolean} animated - Whether to show animation
 * @param {string} className - Additional CSS classes
 */
const Skeleton = ({
  variant = 'text',
  width,
  height,
  animated = true,
  className = '',
  ...props
}) => {
  // Determine the appropriate class based on variant
  const getVariantClass = () => {
    switch (variant) {
      case 'text':
        return 'skeleton-text';
      case 'circle':
        return 'skeleton-circle';
      case 'rect':
        return 'skeleton-rect';
      case 'card':
        return 'skeleton-card';
      case 'avatar':
        return 'skeleton-avatar';
      default:
        return 'skeleton-text';
    }
  };

  // Combine all classes
  const skeletonClasses = [
    'skeleton',
    getVariantClass(),
    animated ? 'skeleton-animated' : '',
    className
  ].filter(Boolean).join(' ');

  // Inline styles for width and height
  const style = {
    width: width || undefined,
    height: height || undefined,
    ...props.style
  };

  return (
    <div className={skeletonClasses} style={style} {...props} aria-hidden="true" />
  );
};

/**
 * Skeleton Text component for text placeholders
 */
Skeleton.Text = ({ lines = 1, lastLineWidth = '100%', ...props }) => {
  return (
    <div className="skeleton-text-container">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          width={index === lines - 1 && lastLineWidth !== '100%' ? lastLineWidth : '100%'}
          {...props}
        />
      ))}
    </div>
  );
};

/**
 * Skeleton Card component for card placeholders
 */
Skeleton.Card = ({ imageHeight = 200, lines = 3, ...props }) => {
  return (
    <div className="skeleton-card-container" {...props}>
      <Skeleton variant="rect" height={imageHeight} />
      <div className="skeleton-card-content">
        <Skeleton variant="text" height={24} className="skeleton-card-title" />
        <Skeleton.Text lines={lines} lastLineWidth="60%" />
      </div>
    </div>
  );
};

/**
 * Skeleton Avatar with Text component for user placeholders
 */
Skeleton.AvatarWithText = ({ lines = 2, ...props }) => {
  return (
    <div className="skeleton-avatar-with-text" {...props}>
      <Skeleton variant="avatar" width={40} height={40} />
      <div className="skeleton-text-content">
        <Skeleton variant="text" width="120px" />
        {lines > 1 && <Skeleton variant="text" width="80px" />}
      </div>
    </div>
  );
};

export default Skeleton;
