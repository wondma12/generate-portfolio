import React from 'react';

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`glass-card p-6 rounded-xl ${className}`}>
      {children}
    </div>
  );
};