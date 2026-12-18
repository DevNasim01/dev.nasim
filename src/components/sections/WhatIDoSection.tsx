"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  formatIndexNumber,
  formatTechSummary,
} from "@/lib/portfolio-helpers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function CapabilityArtifact({
  index,
  active,
}: {
  index: number;
  active: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (index === 0) {
    return (
      <div
        aria-hidden="true"
        data-float-layer
        className={`mt-6 rounded-xl border p-3.5 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.65)] transition-colors duration-300 will-change-transform ${
          active
            ? "border-[#D5502D]/45 bg-[#191B19]"
            : "border-[#F7FCFE]/12 bg-[#212321]/90"
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
          <span className="flex items-center gap-1.5 text-[#D8D8D8]/75">
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                active ? "bg-[#D5502D]" : "bg-[#D8D8D8]/45"
              }`}
            />
            DOM · Layout Tree
          </span>
          <span
            className={`tabular-nums transition-colors duration-300 ${
              active ? "text-[#D5502D]" : "text-[#D8D8D8]/50"
            }`}
          >
            {active ? "60fps Ready" : "SSR + CSR"}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-12 gap-1.5">
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scaleX: active ? 1 : 0.96, opacity: active ? 1 : 0.65 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 flex h-3.5 origin-left items-center justify-between rounded bg-[#2B2F2B] px-2"
          >
            <span className="h-1 w-8 rounded-full bg-[#F7FCFE]/35" />
            <span
              className={`h-1 w-3 rounded-full transition-colors duration-300 ${
                active ? "bg-[#D5502D]" : "bg-[#F7FCFE]/25"
              }`}
            />
          </motion.div>

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: active ? 2 : 0 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`col-span-4 h-7 rounded border transition-colors duration-300 ${
              active
                ? "border-[#D5502D]/40 bg-[#D5502D]/12"
                : "border-[#F7FCFE]/8 bg-[#2B2F2B]/70"
            }`}
          />

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: active ? -2 : 0 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-8 flex h-7 flex-col justify-center gap-1 rounded border border-[#F7FCFE]/8 bg-[#2B2F2B]/70 px-2"
          >
            <span
              className={`h-1 w-3/4 rounded-full transition-colors duration-300 ${
                active ? "bg-[#D5502D]/85" : "bg-[#F7FCFE]/30"
              }`}
            />
            <span className="h-1 w-1/2 rounded-full bg-[#F7FCFE]/20" />
          </motion.div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div
        aria-hidden="true"
        data-float-layer
        className={`mt-6 rounded-xl border p-3.5 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.65)] transition-colors duration-300 will-change-transform ${
          active
            ? "border-[#D5502D]/45 bg-[#191B19]"
            : "border-[#F7FCFE]/12 bg-[#212321]/90"
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
          <span className="text-[#D8D8D8]/75">Cubic-Bezier</span>
          <span
            className={`tabular-nums transition-colors duration-300 ${
              active ? "text-[#D5502D]" : "text-[#D8D8D8]/50"
            }`}
          >
            0.22, 1, 0.36, 1
          </span>
        </div>

        <div className="relative mt-2.5 h-11 w-full">
          <svg
            viewBox="0 0 200 52"
            fill="none"
            className="h-full w-full overflow-visible"
          >
            <line
              x1="8"
              y1="44"
              x2="192"
              y2="44"
              stroke="rgba(247,252,254,0.12)"
              strokeWidth="1"
            />
            <line
              x1="8"
              y1="8"
              x2="192"
              y2="8"
              stroke="rgba(247,252,254,0.08)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <line
              x1="8"
              y1="44"
              x2="48"
              y2="8"
              stroke="rgba(247,252,254,0.22)"
              strokeWidth="1"
            />
            <path
              d="M 8 44 C 48 44, 52 8, 192 8"
              stroke="rgba(247,252,254,0.2)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <motion.path
              d="M 8 44 C 48 44, 52 8, 192 8"
              pathLength={1}
              strokeDasharray="1"
              stroke="#D5502D"
              strokeWidth="2.25"
              strokeLinecap="round"
              initial={false}
              animate={{
                strokeDashoffset: prefersReducedMotion
                  ? 0
                  : active
                    ? 0
                    : 0.68,
                opacity: active ? 1 : 0.45,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle
              cx="8"
              cy="44"
              r="3"
              fill={active ? "#D5502D" : "rgba(247,252,254,0.45)"}
            />
            <circle
              cx="192"
              cy="8"
              r={active ? "3.5" : "2.5"}
              fill={active ? "#D5502D" : "rgba(247,252,254,0.35)"}
            />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      data-float-layer
      className={`mt-6 rounded-xl border p-3.5 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.65)] transition-colors duration-300 will-change-transform ${
        active
          ? "border-[#D5502D]/45 bg-[#191B19]"
          : "border-[#F7FCFE]/12 bg-[#212321]/90"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
        <span className="text-[#D8D8D8]/75">POST /api/v1</span>
        <span
          className={`tabular-nums transition-colors duration-300 ${
            active ? "text-[#D5502D]" : "text-[#D8D8D8]/50"
          }`}
        >
          {active ? "200 OK · TLS" : "REST · Schema"}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[11px]">
        {["REQ", "AUTH", "DB"].map((node, idx) => (
          <React.Fragment key={node}>
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: active ? -1.5 : 0 }
              }
              transition={{
                duration: 0.28,
                delay: active ? idx * 0.06 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`rounded-md border px-2 py-1 transition-colors duration-300 ${
                active
                  ? "border-[#D5502D]/50 bg-[#D5502D]/14 text-[#F7FCFE]"
                  : "border-[#F7FCFE]/10 bg-[#2B2F2B]/80 text-[#D8D8D8]/70"
              }`}
            >
              {node}
            </motion.span>
            {idx < 2 && (
              <span className="relative h-[1px] flex-1 overflow-hidden bg-[#F7FCFE]/15">
                <motion.span
                  initial={false}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleX: active ? 1 : 0 }
                  }
                  transition={{
                    duration: 0.35,
                    delay: active ? idx * 0.1 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block h-full w-full origin-left bg-[#D5502D]"
                />
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default function WhatIDoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const expandBoxRef = useRef<HTMLDivElement>(null);
  const primaryImgRef = useRef<HTMLDivElement>(null);
  const secondaryImgRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const box = expandBoxRef.current;
        if (box) {
          gsap.fromTo(
            box,
            { scale: 0.85, y: 44, borderRadius: "2.75rem" },
            {
              scale: 1,
              y: 0,
              borderRadius: "1.5rem",
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                end: "top 22%",
                scrub: 0.6,
              },
            }
          );
        }

        const capGrid = sectionRef.current?.querySelector("[data-cap-grid]");
        if (capGrid) {
          gsap.fromTo(
            capGrid,
            { y: 30, scale: 0.95 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 88%",
                end: "top 32%",
                scrub: 0.55,
              },
            }
          );
        }

        const floatLayers =
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-float-layer]");
        if (floatLayers && floatLayers.length > 0) {
          floatLayers.forEach((layer, idx) => {
            gsap.fromTo(
              layer,
              { y: 12 + idx * 4 },
              {
                y: -(8 + idx * 3),
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 85%",
                  end: "bottom 20%",
                  scrub: 0.75,
                },
              }
            );
          });
        }

        if (primaryImgRef.current) {
          gsap.fromTo(
            primaryImgRef.current,
            { yPercent: -10, scale: 1.08 },
            {
              yPercent: 10,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: primaryImgRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }

        if (secondaryImgRef.current) {
          gsap.fromTo(
            secondaryImgRef.current,
            { yPercent: 16 },
            {
              yPercent: -14,
              ease: "none",
              scrollTrigger: {
                trigger: secondaryImgRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards =
            sectionRef.current?.querySelectorAll<HTMLElement>("[data-cap-card]");
          if (!cards) return;

          const cleanups: Array<() => void> = [];

          cards.forEach((card) => {
            const floatLayer =
              card.querySelector<HTMLElement>("[data-float-layer]");

            const cardX = gsap.quickTo(card, "x", {
              duration: 0.55,
              ease: "power3.out",
            });
            const cardY = gsap.quickTo(card, "y", {
              duration: 0.55,
              ease: "power3.out",
            });
            const floatX = floatLayer
              ? gsap.quickTo(floatLayer, "x", {
                  duration: 0.6,
                  ease: "power3.out",
                })
              : null;

            const onEnter = () => {
              cardY(-6);
            };

            const onMove = (e: MouseEvent) => {
              const rect = card.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              cardX(nx * 5);
              cardY(-6 + ny * 4);
              floatX?.(nx * 9);
              card.style.setProperty("--card-mx", `${e.clientX - rect.left}px`);
              card.style.setProperty("--card-my", `${e.clientY - rect.top}px`);
            };

            const onLeave = () => {
              cardX(0);
              cardY(0);
              floatX?.(0);
            };

            card.addEventListener("mouseenter", onEnter);
            card.addEventListener("mousemove", onMove);
            card.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              card.removeEventListener("mouseenter", onEnter);
              card.removeEventListener("mousemove", onMove);
              card.removeEventListener("mouseleave", onLeave);
            });
          });

          return () => cleanups.forEach((fn) => fn());
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="what-i-do"
      ref={sectionRef}
      aria-labelledby="what-i-do-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      <div
        ref={expandBoxRef}
        className="bg-grain origin-center overflow-hidden rounded-3xl bg-[#212321] p-7 text-[#F7FCFE] sm:p-11 lg:p-14 shadow-[0_24px_60px_-24px_rgba(33,35,33,0.48)] will-change-transform"
      >
        {/* Section Header */}
        <div className="relative z-10 grid grid-cols-1 items-end gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-2">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#D8D8D8]/60">
              {PORTFOLIO_DATA.whatIDoSection.eyebrow}
            </span>
            <h2
              id="what-i-do-heading"
              className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-[#F7FCFE] [text-wrap:balance]"
            >
              {PORTFOLIO_DATA.whatIDoSection.headline}
            </h2>
          </div>

          <p className="lg:col-span-5 font-sans text-sm sm:text-base leading-relaxed text-[#D8D8D8]/75 lg:text-right">
            {PORTFOLIO_DATA.whatIDoSection.subheadline}
          </p>
        </div>

        {/* 3 Interactive Dark-Orange Capability Cards */}
        <div
          data-cap-grid
          className="relative z-10 mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5 will-change-transform"
        >
          {PORTFOLIO_DATA.whatIDoSection.capabilities.map((cap, index) => {
            const isActive = activeCard === index;

            return (
              <article
                key={cap.title}
                data-cap-card
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                onFocus={() => setActiveCard(index)}
                onBlur={() => setActiveCard(null)}
                onClick={() => setActiveCard(index)}
                style={
                  {
                    "--card-mx": "50%",
                    "--card-my": "50%",
                  } as React.CSSProperties
                }
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-[color,background-color,border-color,box-shadow] duration-300 will-change-transform ${
                  isActive
                    ? "border-[#D5502D]/50 bg-[#2B2724] shadow-[0_22px_45px_-20px_rgba(0,0,0,0.65)]"
                    : "border-[#F7FCFE]/10 bg-[#2C2F2C] hover:border-[#D5502D]/35"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(250px circle at var(--card-mx) var(--card-my), rgba(213, 80, 45, 0.16), transparent 75%)",
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isActive ? "text-[#D5502D]" : "text-[#D8D8D8]/60"
                      }`}
                    >
                      {formatIndexNumber(index)}
                    </span>
                    {cap.link && (
                      <Link
                        href={cap.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Explore ${cap.title} documentation`}
                        onClick={(e) => e.stopPropagation()}
                        className="rounded-full p-1 text-[#D8D8D8]/60 transition-colors hover:bg-[#D5502D]/15 hover:text-[#D5502D]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#F7FCFE]">
                    {cap.title}
                  </h3>

                  <p className="mt-3 font-sans text-sm sm:text-[15px] leading-relaxed text-[#D8D8D8]/85">
                    {cap.description}
                  </p>

                  <CapabilityArtifact index={index} active={isActive} />
                </div>

                <p className="relative z-10 mt-6 border-t border-[#F7FCFE]/10 pt-4 font-mono text-xs text-[#D8D8D8]/65">
                  {formatTechSummary(cap.stack)}
                </p>
              </article>
            );
          })}
        </div>

        {/* Craft Statement & Dual-Layer Parallax Showcase */}
        <div
          id="dedication"
          className="relative z-10 mt-10 grid grid-cols-1 items-center gap-8 border-t border-[#F7FCFE]/12 pt-9 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 space-y-3">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#F7FCFE]">
              {PORTFOLIO_DATA.whatIDoSection.craftTitle}
            </h3>
            <p className="max-w-xl font-sans text-sm sm:text-base leading-relaxed text-[#D8D8D8]/80">
              {PORTFOLIO_DATA.whatIDoSection.craftBody}
            </p>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#D5502D] bg-[#1A1C1A]">
              <div
                ref={primaryImgRef}
                className="relative h-[122%] w-full -top-[11%] will-change-transform"
              >
                <Image
                  src={PORTFOLIO_DATA.whatIDoSection.craftImage}
                  alt={PORTFOLIO_DATA.whatIDoSection.craftImageAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="object-cover object-center opacity-90"
                />
              </div>
            </div>

            <div
              ref={secondaryImgRef}
              className="hidden sm:block absolute -bottom-5 -left-6 h-28 w-40 overflow-hidden rounded-xl border-2 border-[#D5502D] bg-[#1A1C1A] shadow-2xl will-change-transform"
            >
              <Image
                src="/img-3.webp"
                alt="Code and architecture detail"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
