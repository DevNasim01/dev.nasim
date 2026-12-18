"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface LenisContextValue {
  scrollTo: (target: string | number) => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
});

export function useLenisScroll() {
  return useContext(LenisContext);
}

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", handleMotionChange);

    if (motionQuery.matches) {
      return () => {
        motionQuery.removeEventListener("change", handleMotionChange);
      };
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleLenisScroll);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    const refreshTriggers = () => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }
    window.addEventListener("load", refreshTriggers);

    return () => {
      cancelled = true;
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("load", refreshTriggers);
      lenis.off("scroll", handleLenisScroll);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (prefersReducedMotion || !lenisRef.current) {
        if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: "auto" });
        } else if (target === "#top" || target === "top") {
          window.scrollTo({ top: 0, behavior: "auto" });
        } else {
          const id = target.startsWith("#") ? target.slice(1) : target;
          document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
        }
        return;
      }

      if (target === "#top" || target === "top") {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
        return;
      }

      const normalized =
        typeof target === "string" && !target.startsWith("#")
          ? `#${target}`
          : target;
      lenisRef.current.scrollTo(normalized, { duration: 1.2, offset: -16 });
    },
    [prefersReducedMotion]
  );

  return (
    <LenisContext.Provider value={{ scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
