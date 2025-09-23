"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode, useLayoutEffect, useRef, useEffect } from "react";
import gsap from "gsap";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function Lenis({ children }: SmoothScrollProps) {
  const lenisRef = useRef<any>(null);

  useLayoutEffect(() => {
    // Disable right click
    const preventRightClick = (e: MouseEvent) => {
      e.preventDefault();
    };

    window.scrollTo(0, 0);
    document.addEventListener("contextmenu", preventRightClick);

    return () => {
      document.removeEventListener("contextmenu", preventRightClick);
    };
  }, []);

  useEffect(() => {
    // Sync Lenis with GSAP’s ticker
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,       // 🔑 disable Lenis’ internal RAF
        lerp: 0.04,           // smooth easing
        syncTouch: true,      
        syncTouchLerp: 0.1,  
        touchMultiplier: 0.7,
        touchInertiaExponent: 1.4
      }}
    >
      {children}
    </ReactLenis>
  );
}
