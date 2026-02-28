/**
 * Content Component
 * 
 * Main content area that grows to fill available space.
 * Scrolls independently when content exceeds viewport height.
 * 
 * Feature: 007-layout-system
 */

"use client";

import type { ReactNode } from 'react';
import './Content.css';

export interface ContentProps {
  /** Main content to display */
  children: ReactNode;
  
  /** 
   * Apply padding using semantic spacing tokens
   * - String: Token name ('none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl')
   * - Number: Scale index (0='none', 1='xs', 2='sm', 3='md', 4='lg', 5='xl')
   */
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 0 | 1 | 2 | 3 | 4 | 5;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID for E2E testing (default: 'content') */
  testId?: string;
}

/**
 * Map padding values to token names
 */
const PADDING_MAP: Record<number, string> = {
  0: 'none',
  1: 'xs',
  2: 'sm',
  3: 'md',
  4: 'lg',
  5: 'xl',
};

/**
 * Content component - main content area
 */
export function Content({
  children,
  padding,
  className = '',
  testId,
}: ContentProps) {
  // Normalize padding to token name
  const paddingToken = typeof padding === 'number' 
    ? PADDING_MAP[padding] || 'md'
    : padding;
  
  const classes = [
    'ui-content',
    paddingToken && `ui-content--padding-${paddingToken}`,
    className,
  ].filter(Boolean).join(' ');
  
  const defaultTestId = `generated-ui-content-layout`;

  return (
    <main className={classes} data-testid={testId || defaultTestId}>
      {children}
    </main>
  );
}
