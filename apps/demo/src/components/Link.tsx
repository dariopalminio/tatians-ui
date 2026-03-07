import React from 'react';

interface LinkProps {
  href: string;
  children: React.ReactNode;
  isExternal?: boolean;
  showAnchorIcon?: boolean;
  className?: string;
}

export const Link: React.FC<LinkProps> = ({ 
  href, 
  children, 
  isExternal, 
  showAnchorIcon, 
  className = '' 
}) => {
  return (
    <a 
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`text-brand-500 hover:text-brand-600 font-medium inline-flex items-center gap-1 transition-colors ${className}`}
    >
      {children}
      {showAnchorIcon && (
        <svg 
          width="12" 
          height="12" 
          viewBox="0 0 12 12" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-70"
        >
          <path d="M3.5 2H10V8.5M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </a>
  );
};
