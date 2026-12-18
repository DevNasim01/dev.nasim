"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, type MotionStyle, useReducedMotion } from "framer-motion";
import { PORTFOLIO_DATA, SkillItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FilterOption = "All" | SkillItem["category"];
const FILTERS: FilterOption[] = [
  "All",
  "Language",
  "Framework",
  "Backend",
  "Styling",
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardShellRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const prefersReducedMotion = useReducedMotion();

  const visibleSkills = useMemo(() => {
    if (activeFilter === "All") return PORTFOLIO_DATA.skillsSection.skills;
    return PORTFOLIO_DATA.skillsSection.skills.filter(
      (s) => s.category === activeFilter
    );
  }, [activeFilter]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (cardShellRef.current) {
          gsap.fromTo(
            cardShellRef.current,
            { scale: 0.9, y: 28 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                end: "top 28%",
                scrub: 0.6,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleTilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      <div
        ref={cardShellRef}
        className="rounded-3xl border border-[#273B52]/12 bg-[#F7FCFE] p-7 sm:p-10 lg:p-14 shadow-[0_8px_32px_-18px_rgba(39,59,82,0.16)] will-change-transform"
      >
        <div className="grid grid-cols-1 items-end gap-5 border-b border-[#273B52]/10 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-2">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#535852]">
              {PORTFOLIO_DATA.skillsSection.eyebrow}
            </span>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase leading-none tracking-[-0.03em] text-[#273B52]"
            >
              {PORTFOLIO_DATA.skillsSection.title}
            </h2>
          </div>

          <p className="lg:col-span-5 font-sans text-sm sm:text-base leading-relaxed text-[#535852] lg:text-right">
            {PORTFOLIO_DATA.skillsSection.description}
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(filter)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 font-sans text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  selected
                    ? "text-[#F7FCFE]"
                    : "text-[#535852] hover:bg-[#273B52]/[0.07] hover:text-[#273B52]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[#273B52]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Languages & Frameworks Grid — Dim Purple Hover Theme */}
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-2 gap-3 py-6 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4"
        >
          {visibleSkills.map((skill) => (
            <motion.div
              key={skill.label}
              layout={!prefersReducedMotion}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.25 }}
              onPointerMove={handleTilePointerMove}
              style={
                {
                  "--mx": "50%",
                  "--my": "50%",
                } as MotionStyle
              }
              className="group relative flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border border-[#273B52]/10 bg-[#F2F4F7]/80 px-4 py-3.5 transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#273B52]/35 hover:bg-[rgba(39,59,82,0.09)] hover:shadow-[0_14px_30px_-14px_rgba(39,59,82,0.28)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(190px circle at var(--mx) var(--my), rgba(39, 59, 82, 0.16), transparent 72%)",
                }}
              />
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#273B52]/8 bg-white p-1.5 transition-all duration-300 group-hover:scale-105 group-hover:border-[#273B52]/30 group-hover:shadow-[0_4px_12px_-4px_rgba(39,59,82,0.22)]">
                <Image
                  src={skill.src}
                  alt={skill.label}
                  width={26}
                  height={26}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="relative z-10 min-w-0">
                <p className="truncate font-sans text-sm sm:text-[15px] font-semibold text-[#212321] transition-colors duration-200 group-hover:text-[#273B52]">
                  {skill.label}
                </p>
                <p className="font-mono text-[11px] text-[#535852] transition-colors duration-200 group-hover:text-[#273B52]/80">
                  {skill.category}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tools & Motion Divider Sub-section — Dim Purple Hover Theme */}
        <div className="border-t border-[#273B52]/10 pt-8">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#273B52]">
              {PORTFOLIO_DATA.skillsSection.toolsTitle}
            </h3>
            <span className="font-mono text-xs text-[#535852]">
              Workflow · Deployment · Scroll &amp; Physics
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PORTFOLIO_DATA.skillsSection.tools.map((tool) => (
              <div
                key={tool.label}
                onPointerMove={handleTilePointerMove}
                style={
                  {
                    "--mx": "50%",
                    "--my": "50%",
                  } as React.CSSProperties
                }
                className="group relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-[#273B52]/10 bg-[#F2F4F7]/75 px-3.5 py-2.5 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#273B52]/35 hover:bg-[rgba(39,59,82,0.09)] hover:shadow-[0_12px_24px_-12px_rgba(39,59,82,0.26)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(150px circle at var(--mx) var(--my), rgba(39, 59, 82, 0.14), transparent 72%)",
                  }}
                />
                <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#273B52]/8 bg-white p-1 transition-all duration-300 group-hover:scale-105 group-hover:border-[#273B52]/30">
                  <Image
                    src={tool.src}
                    alt={tool.alt}
                    width={18}
                    height={18}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="relative z-10 font-sans text-xs sm:text-sm font-medium text-[#212321] transition-colors duration-200 group-hover:text-[#273B52]">
                  {tool.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
