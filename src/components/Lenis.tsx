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
    window.scrollTo(0, 0);

    document.addEventListener('contextmenu', preventRightClick);

    return () => {
      document.removeEventListener('contextmenu', preventRightClick);
    };
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.03, syncTouch: true, syncTouchLerp: 0.5 }}>
      {children}
    </ReactLenis>
  );
}
