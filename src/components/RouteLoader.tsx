'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export const RouteLoader: React.FC = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState<number>(0);
  const [active, setActive] = useState(false);

  // Complete progress bar smoothly when route changes
  useEffect(() => {
    if (!active) return;
    setProgress(100);
    const doneTimer = setTimeout(() => {
      setActive(false);
      setProgress(0);
    }, 240);
    return () => clearTimeout(doneTimer);
  }, [pathname, searchParams, active]);

  // Listen for internal link clicks to trigger instant subtle top progress bar
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('tel:') ||
        href.startsWith('mailto:') ||
        href.startsWith('http') ||
        anchor.target === '_blank'
      ) {
        return;
      }

      const [nextPath] = href.split('#');
      const cleanNextPath = nextPath.split('?')[0] || '/';
      if (cleanNextPath === pathname) return;

      setActive(true);
      setProgress(68);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [pathname]);

  if (!active && progress === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none"
    >
      <div
        style={{
          width: `${progress}%`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="h-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#14B8A6] transition-all duration-300 shadow-[0_0_8px_rgba(14,165,233,0.65)]"
      />
    </div>
  );
};
