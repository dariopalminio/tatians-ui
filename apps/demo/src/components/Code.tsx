import React from 'react';

interface CodeProps {
  filename: string;
  code: string;
  className?: string;
  children?: React.ReactNode;
}

export const Code: React.FC<CodeProps> = ({ filename, code, className = '', children }) => {
  return (
    <div className={`relative z-10 glass-card rounded-3xl p-8 shadow-2xl border-neutral-200 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-error-500" />
          <div className="w-3 h-3 rounded-full bg-warning-500" />
          <div className="w-3 h-3 rounded-full bg-success-500" />
        </div>
        <div className="text-xs font-mono text-neutral-400">{filename}</div>
      </div>
      <pre className="code-block">
        <code>{code}</code>
      </pre>
      {children}
    </div>
  );
};
