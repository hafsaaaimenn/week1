import React from 'react';

/**
 * Reusable Button Component
 * @param {'primary' | 'secondary' | 'outline' | 'danger'} variant - Visual button variant
 * @param {'sm' | 'md' | 'lg'} size - Button size modifier
 * @param {function} onClick - Click handler callback
 * @param {boolean} disabled - Disabled state
 * @param {React.ReactNode} children - Button text or icon children
 */
export function Button({ 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  disabled = false, 
  type = 'button',
  children 
}) {
  return (
    <button
      type={type}
      className={`react-btn btn-${variant} btn-${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
