import React from 'react';

/**
 * Reusable Badge component for displaying status indicators
 * @param {string} variant - Badge style variant: 'primary', 'success', 'warning', 'danger', 'info'
 * @param {string} size - Badge size: 'small', 'medium', 'large'
 * @param {boolean} pill - Whether badge should have pill shape (more rounded)
 * @param {boolean} outline - Whether badge should have outline style
 * @param {React.ReactNode} children - Badge content
 * @param {string} className - Additional CSS classes
 */
const Badge = ({
  variant = 'primary',
  size = 'medium',
  pill = false,
  outline = false,
  children,
  className = '',
  ...props
}) => {
  // Combine all classes
  const badgeClasses = [
    'badge',
    `badge-${variant}`,
    `badge-${size}`,
    pill ? 'badge-pill' : '',
    outline ? 'badge-outline' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  );
};

export default Badge;
