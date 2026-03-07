import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 shadow-xl shadow-brand-500/25",
    secondary: "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50",
    success: "bg-success-500 text-white hover:bg-success-600 shadow-xl shadow-success-500/25",
    ghost: "text-neutral-500 hover:text-brand-600 hover:bg-neutral-50",
    dark: "bg-neutral-800 text-white border border-neutral-700 hover:bg-neutral-700"
  };

  const sizes = {
    sm: "px-3 py-1.5 rounded-lg text-xs",
    md: "px-4 py-2 rounded-xl text-sm",
    lg: "px-8 py-4 rounded-2xl text-lg"
  };

  const variantStyles = variants[variant] || variants.primary;
  const sizeStyles = sizes[size] || sizes.md;

  return (
    <button 
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
