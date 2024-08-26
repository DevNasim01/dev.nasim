"use client";
import { ReactLenis } from "@studio-freight/react-lenis";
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
    <ReactLenis root options={{ lerp: 0.02, syncTouch: true, syncTouchLerp: 0.02, touchMultiplier: 0.78, touchInertiaMultiplier: 28}}>
      {children}
    </ReactLenis>
  );
}
