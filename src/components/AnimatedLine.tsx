"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedLineProps {
  color?: string;
  height?: number;
  padding?: boolean;
}

const AnimatedLine: React.FC<AnimatedLineProps> = ({
  color = "black",
  height = 2,
  padding = true,
}) => {
  const lineRef = useRef<SVGLineElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  
  useGSAP(() => {
    const line = lineRef.current;
    const container = containerRef.current;

    if (line && container) {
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
            scrub: 3,
          },
        }
      );
    }
  });

  return (
    <div ref={containerRef} style={{ width: "100%" }} className={`${padding && 'px-[8vw]'}`}>
      <svg width="100%" height={height}>
        <line
          ref={lineRef}
          x1="0"
          y1={height / 2}
          x2="0"
          y2={height / 2}
          stroke={color}
          strokeWidth={height}
        />
      </svg>
    </div>
  );
};

export default AnimatedLine;
