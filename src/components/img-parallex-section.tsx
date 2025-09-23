"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ImageProp {
  children: React.ReactNode;
  className?: string;
}

const ImageParallex: React.FC<ImageProp> = ({ children, className }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const timeoutId = setTimeout(() => {
      if (!sectionRef.current) return;

      const element = sectionRef.current.querySelector(
        ".parallax-content"
      ) as HTMLElement | null;

      if (!element || !element.parentElement) return;

      const parentElement = element.parentElement as HTMLElement;
      const heightDiff = element.scrollHeight - parentElement.clientHeight;

      if (heightDiff > 0) {
        gsap.fromTo(
          element,
          { y: -heightDiff, willChange: "transform", force3D: true },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1, // smoother scrubbing
              invalidateOnRefresh: true, // recalculates on resize/rotate
            },
          }
        );
      }
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section className={`${className || ""} transform-gpu`}  ref={sectionRef}>
      {children}
    </section>
  );
};

export default ImageParallex;
