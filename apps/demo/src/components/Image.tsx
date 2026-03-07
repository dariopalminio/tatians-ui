import React from 'react';

interface ImageProps {
  alt: string;
  height?: number | string;
  radius?: 'sm' | 'md' | 'lg' | 'full';
  src: string;
  width?: number | string;
  className?: string;
}

export const Image: React.FC<ImageProps> = ({ 
  alt, 
  height, 
  radius = 'md', 
  src, 
  width, 
  className = '' 
}) => {
  const radiusClasses = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`${radiusClasses[radius]} object-cover ${className}`}
      referrerPolicy="no-referrer"
    />
  );
};
