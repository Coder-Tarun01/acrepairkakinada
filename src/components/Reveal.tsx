import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Renders content immediately visible in SSR HTML without hiding behind opacity-0
 * or requiring IntersectionObserver / JS hydration to read.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};
