import React from 'react';

interface SkeletonProps {
  children?: React.ReactNode;
  isLoaded?: boolean;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  children, 
  isLoaded = false, 
  className = '' 
}) => {
  if (isLoaded) {
    return <>{children}</>;
  }

  const hasBg = className.includes('bg-');
  const bgClass = hasBg ? '' : 'bg-neutral-200';

  return (
    <div className={`animate-pulse ${bgClass} ${className}`}>
      {children ? (
        <div className="opacity-0 pointer-events-none">
          {children}
        </div>
      ) : (
        <div className="h-full w-full" />
      )}
    </div>
  );
};
