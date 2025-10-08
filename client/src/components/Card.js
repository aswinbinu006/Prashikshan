import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  variant = 'default',
  hover = false,
  gradient = false,
  glass = false,
  padding = 'default'
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'elevated':
        return 'shadow-2xl border-0';
      case 'outlined':
        return 'shadow-none border-2';
      case 'flat':
        return 'shadow-none border-0 bg-gray-50';
      default:
        return 'shadow-xl border border-white/20';
    }
  };

  const getPaddingClasses = () => {
    switch (padding) {
      case 'sm':
        return 'p-4';
      case 'lg':
        return 'p-10';
      case 'xl':
        return 'p-12';
      default:
        return 'p-8';
    }
  };

  const baseClasses = 'rounded-2xl transition-all duration-300';
  const variantClasses = getVariantClasses();
  const paddingClasses = getPaddingClasses();
  
  let backgroundClasses = 'bg-white/80 backdrop-blur-sm';
  
  if (gradient) {
    backgroundClasses = 'bg-gradient-to-br from-white via-blue-50/50 to-indigo-50/50 backdrop-blur-sm';
  }
  
  if (glass) {
    backgroundClasses = 'bg-white/10 backdrop-blur-lg border border-white/20';
  }

  const hoverClasses = hover ? 'hover:scale-105 hover:-translate-y-1 hover:shadow-2xl' : '';

  return (
    <div className={`${baseClasses} ${variantClasses} ${backgroundClasses} ${paddingClasses} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
