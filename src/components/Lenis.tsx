"use client";

import { ReactLenis } from "lenis/react"; // ✅ updated import
import { ReactNode, useLayoutEffect } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function Lenis({ children }: SmoothScrollProps) {
  useLayoutEffect(() => {
    const preventRightClick = (e: MouseEvent) => {
      e.preventDefault();
    };

    window.scrollTo(0, 0);
    document.addEventListener("contextmenu", preventRightClick);

    return () => {
      document.removeEventListener("contextmenu", preventRightClick);
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.07,          // higher = smoother easing
        syncTouch: true,     
        syncTouchLerp: 0.1,  // tweak to smooth out touch scroll
        touchMultiplier: 1.2 // increase for more inertia feel
      }}
    >
      {children}
    </ReactLenis>
  );
}
