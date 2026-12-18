"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ContactFooterShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!boxRef.current) return;

        gsap.fromTo(
          boxRef.current,
          { scale: 0.87, y: 36, borderRadius: "2.75rem" },
          {
            scale: 1,
            y: 0,
            borderRadius: "1.5rem",
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 95%",
              end: "top 50%",
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div
      ref={wrapRef}
      className="mx-auto max-w-7xl px-4 pt-4 pb-8 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div
        ref={boxRef}
        className="bg-grain origin-bottom overflow-hidden rounded-3xl bg-[#273B52] text-[#F7FCFE] shadow-[0_24px_60px_-24px_rgba(39,59,82,0.5)] will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
