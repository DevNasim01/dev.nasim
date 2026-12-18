"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { formatLoaderPercent, getLoaderPhase } from "@/lib/portfolio-helpers";

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  { label: "INIT", threshold: 0 },
  { label: "MOTION", threshold: 34 },
  { label: "GRID", threshold: 68 },
  { label: "READY", threshold: 100 },
] as const;

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const primaryCurtainRef = useRef<HTMLDivElement>(null);
  const secondaryCurtainRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const ghostBarRef = useRef<HTMLDivElement>(null);
  const counterWrapRef = useRef<HTMLDivElement>(null);
  const echoNumRef = useRef<HTMLSpanElement>(null);

  const [percent, setPercent] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let removeLoadListener: (() => void) | null = null;
    const notifyReady = () => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("portfolio:ready"));
    };

    if (params.get("autostart") === "1" || reducedMotion) {
      setDismissed(true);
      if (document.readyState === "complete") {
        notifyReady();
      } else {
        const onLoad = () => notifyReady();
        window.addEventListener("load", onLoad, { once: true });
        removeLoadListener = () =>
          window.removeEventListener("load", onLoad);
      }
      return () => removeLoadListener?.();
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const state = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setDismissed(true);
        ScrollTrigger.refresh();
      },
    });

    const syncProgress = () => {
      const current = Math.round(state.value);
      setPercent(current);
      const scale = Math.max(0, Math.min(1, state.value / 100));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${scale})`;
      }
      if (ghostBarRef.current) {
        ghostBarRef.current.style.transform = `scaleX(${scale})`;
      }
      if (echoNumRef.current) {
        const shift = (1 - scale) * 18;
        echoNumRef.current.style.transform = `translate3d(${shift}px, ${-shift * 0.5}px, 0)`;
      }
    };

    // Choreographed kinetic bursts: 000 -> 36 -> 74 -> 100
    tl.to(state, {
      value: 36,
      duration: 0.4,
      ease: "power2.out",
      onUpdate: syncProgress,
    })
      .to(state, {
        value: 74,
        duration: 0.45,
        ease: "power1.inOut",
        onUpdate: syncProgress,
      })
      .add(() => {
        if (document.readyState === "complete") return;

        tl.pause();
        const onLoad = () => {
          window.removeEventListener("load", onLoad);
          removeLoadListener = null;
          tl.play();
        };
        window.addEventListener("load", onLoad, { once: true });
        removeLoadListener = () =>
          window.removeEventListener("load", onLoad);
      })
      .to(state, {
        value: 100,
        duration: 0.4,
        ease: "power3.inOut",
        onUpdate: syncProgress,
      })
      .to(
        counterWrapRef.current,
        {
          scale: 1.04,
          duration: 0.16,
          ease: "power2.out",
        },
        "-=0.14"
      )
      .add(() => {
        setExiting(true);
        notifyReady();
      }, "+=0.12")
      .to(
        counterWrapRef.current,
        {
          y: -36,
          opacity: 0,
          duration: 0.32,
          ease: "power3.in",
        },
        "<"
      )
      .to(
        primaryCurtainRef.current,
        {
          yPercent: -100,
          duration: 0.68,
          ease: "power4.inOut",
        },
        "-=0.12"
      )
      .to(
        secondaryCurtainRef.current,
        {
          yPercent: -100,
          duration: 0.68,
          ease: "power4.inOut",
        },
        "-=0.58"
      );

    return () => {
      document.body.style.overflow = prevOverflow;
      removeLoadListener?.();
      tl.kill();
    };
  }, []);

  if (dismissed) return null;

  const formatted = formatLoaderPercent(percent);
  const phaseLabel = getLoaderPhase(percent);

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio: ${percent}%`}
      data-testid="portfolio-preloader"
      className={`fixed inset-0 z-[100] ${
        exiting ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Trailing Navy Reveal Curtain */}
      <div
        ref={secondaryCurtainRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[#273B52] will-change-transform"
      >
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#D5502D]" />
      </div>

      {/* Primary Charcoal Architectural Curtain */}
      <div
        ref={primaryCurtainRef}
        className="bg-grain relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#212321] px-6 py-7 text-[#F7FCFE] sm:px-10 sm:py-9 lg:px-14 will-change-transform"
      >
        {/* Expanding Navy Progress Backdrop */}
        <div
          ref={ghostBarRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#273B52]/32 will-change-transform"
        />

        {/* Subtle Architectural Grid Hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1px] -translate-x-1/2 bg-[#F7FCFE]/[0.05] sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-[#F7FCFE]/[0.05]"
        />

        {/* Top Studio Bar */}
        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#F7FCFE]/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#D5502D]" />
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#F7FCFE]">
              {PORTFOLIO_DATA.brand.wordmark}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 font-mono text-[10px] tracking-[0.18em]">
            {MILESTONES.map((step) => {
              const reached = percent >= step.threshold;
              return (
                <span
                  key={step.label}
                  className={`inline-flex items-center gap-1.5 transition-colors duration-200 ${
                    reached ? "text-[#F7FCFE]" : "text-[#D8D8D8]/35"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                      reached ? "bg-[#D5502D]" : "bg-[#D8D8D8]/20"
                    }`}
                  />
                  {step.label}
                </span>
              );
            })}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D8D8]/70 whitespace-nowrap">
            {PORTFOLIO_DATA.brand.fullName}
          </span>
        </div>

        {/* Centerpiece Kinetic Dual-Layer Counter */}
        <div
          ref={counterWrapRef}
          className="relative z-10 flex flex-col items-start justify-center sm:items-center will-change-transform"
        >
          <div className="relative flex items-baseline gap-2.5 sm:gap-5">
            {/* Ghost Echo Outline Numeral */}
            <span
              ref={echoNumRef}
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-2 select-none font-display text-[6rem] sm:text-[10rem] lg:text-[13.5rem] font-extrabold leading-[0.84] tracking-[-0.05em] tabular-nums text-transparent will-change-transform"
              style={{ WebkitTextStroke: "1.5px rgba(213, 80, 45, 0.35)" }}
            >
              {formatted}
            </span>

            <span className="relative font-display text-[6rem] sm:text-[10rem] lg:text-[13.5rem] font-extrabold leading-[0.84] tracking-[-0.05em] tabular-nums text-[#F7FCFE]">
              {formatted}
            </span>
            <span className="relative font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#D5502D]">
              %
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8D8D8]/80">
            <span className="inline-block h-[2px] w-8 bg-[#D5502D]" />
            <span>{phaseLabel}</span>
          </div>
        </div>

        {/* Bottom Progress Rail */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#D8D8D8]/65">
            <span className="truncate">{PORTFOLIO_DATA.brand.tagline}</span>
            <span className="tabular-nums text-[#D5502D] font-medium whitespace-nowrap shrink-0">
              {formatted} / 100
            </span>
          </div>

          <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#F7FCFE]/12">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-[#D5502D] will-change-transform"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
