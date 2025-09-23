"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import useIsMobile from "@/hooks/useIsMobile";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedLineProps {
  color?: string;
  height?: number;
  padding?: boolean;
  animation?: boolean; // New prop
  scrub?: number; // New prop
}

const AnimatedLine: React.FC<AnimatedLineProps> = ({
  color = "black",
  height, // We will set this based on isMobile
  padding = true,
  animation = true, // Default to true
  scrub = 2,
}) => {
  const lineRef = useRef<SVGLineElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useIsMobile(); // Hook must be inside the component

  const calculatedHeight = height !== undefined ? height : isMobile ? 1.4 : 2;

  useGSAP(() => {
    const line = lineRef.current;
    const container = containerRef.current;

    // Delay the whole animation setup using setTimeout
    const timeoutId = setTimeout(() => {
      if (animation && line && container) { // Check if animation is true
        gsap.fromTo(
          line,
          { attr: { x2: "0%" } },
          {
            attr: { x2: "100%" },
            duration: 2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom 10%",
              scrub: scrub,
            },
          }
        );
      }
    }, 2700); // Set the delay for the whole animation setup

    // Cleanup function to clear the timeout when the component is unmounted or dependencies change
    return () => clearTimeout(timeoutId);
  }, [animation, scrub]); // Adding dependencies to ensure the effect re-runs if these props change

  // Effect to handle full-width line when animation is false
  useGSAP(() => {
    const line = lineRef.current;

    if (!animation && line) {
      gsap.set(line, { attr: { x2: "0%" } });
      gsap.to(line, {
        attr: { x2: "100%" },
        duration: 2,
        ease: "power3.inOut",
      });
    }
  }, [animation]);

  return (
    <div ref={containerRef} style={{ width: "100%" }} className={`${padding && 'px-[8vw]'}`}>
      <svg width="100%" height={calculatedHeight}>
        <line
          ref={lineRef}
          x1="0"
          y1={calculatedHeight / 2}
          x2="0%" // Set x2 based on animation prop
          y2={calculatedHeight / 2}
          stroke={color}
          strokeWidth={calculatedHeight}
          className="will-change-transform transform-gpu"
        />
      </svg>
    </div>
  );
};

export default AnimatedLine;
