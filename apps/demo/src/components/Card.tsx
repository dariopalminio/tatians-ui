import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'neutral' | 'dark';
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, className = '', variant = 'default', style }) => {
  const variants = {
    default: 'bg-white border-neutral-200',
    neutral: 'bg-neutral-50 border-neutral-200',
    dark: 'bg-neutral-900 border-neutral-800 text-white'
  };

  return (
    <div 
      className={`rounded-3xl border overflow-hidden transition-all duration-300 ${variants[variant]} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  );
};

export const CardBody: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`p-6 pt-0 ${className}`}>
      {children}
    </div>
  );
};

export const CardFooter: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`p-6 pt-0 ${className}`}>
      {children}
    </div>
  );
};
