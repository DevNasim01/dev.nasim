"use client";
import useIsMobile from "@/hooks/useIsMobile";
import { ReactLenis } from "@studio-freight/react-lenis";
import { ReactNode, useLayoutEffect } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function Lenis({ children }: SmoothScrollProps) {
  const isMobile = useIsMobile();
  const lerp = isMobile ? 0.04 : 0.02;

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
    <ReactLenis root options={{ lerp: lerp, smoothTouch: true,
      touchMultiplier: 2,
      touchInertiaMultiplier: 1  }}>
      {children}
    </ReactLenis>
  );
}
