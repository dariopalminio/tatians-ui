/**
 * Footer Component
 * 
 * Footer bar for copyright, legal links, social icons, etc.
 * 
 * Feature: 007-layout-system
 */

"use client";

import type { ReactNode } from 'react';
import './Footer.css';

export interface FooterProps {
  /** Footer content (links, text, icons) */
  children: ReactNode;
  
  /** Override default height (default: 48px) */
  height?: number | string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID (default: 'footer') */
  testId?: string;
}

/**
 * Footer - Footer bar component
 */
export function Footer({
  children,
  height,
  className = '',
  testId,
}: FooterProps) {
  const customStyles = {} as React.CSSProperties & {
    '--footer-height'?: string;
  };
  if (height) {
    customStyles['--footer-height'] = typeof height === 'number' ? `${height}px` : height;
  }
  
  const defaultTestId = `generated-ui-footer-layout`;

  return (
    <footer className={`ui-footer ${className}`} style={customStyles} data-testid={testId || defaultTestId}>
      <div className="ui-footer__content">
        {children}
      </div>
    </footer>
  );
}
