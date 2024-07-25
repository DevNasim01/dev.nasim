"use client";
import { ReactLenis } from 'lenis/react';
import { ReactNode, useLayoutEffect } from 'react';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function Lenis({ children }: SmoothScrollProps) {
  useLayoutEffect(() => {
    const preventRightClick = (e: MouseEvent) => {
      e.preventDefault();
    };

    document.addEventListener('contextmenu', preventRightClick);
    window.scrollTo(0, 0);

    return () => {
      document.removeEventListener('contextmenu', preventRightClick);
    };
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.04 }}>
      {children}
    </ReactLenis>
  );
}
