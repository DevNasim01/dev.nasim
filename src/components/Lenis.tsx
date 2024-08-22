"use client";
import useIsMobile from '@/hooks/useIsMobile';
import { ReactLenis } from 'lenis/react';
import { ReactNode, useLayoutEffect } from 'react';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function Lenis({ children }: SmoothScrollProps) {
  const isMobile = useIsMobile();
  const lerp = !isMobile ? 0.3 : 0.5;
  useLayoutEffect(() => {
    const preventRightClick = (e: MouseEvent) => {
      e.preventDefault();
    };
    window.scrollTo(0, 0);

    document.addEventListener('contextmenu', preventRightClick);

    return () => {
      document.removeEventListener('contextmenu', preventRightClick);
    };
  }, []);

  return (
    <ReactLenis root options={{ lerp: lerp }}>
      {children}
    </ReactLenis>
  );
}
