"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Github, ShieldCheck } from "lucide-react";
import { PORTFOLIO_DATA, ProjectItem } from "@/data/portfolio";
import {
  formatIndexNumber,
  formatTechSummary,
} from "@/lib/portfolio-helpers";
import ActionButton from "@/components/ui/InteractiveButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  highlighted: boolean;
  isHovered: boolean;
  onEnter: () => void;
  onLeave: () => void;
}

function ProjectCard({
  project,
  index,
  highlighted,
  isHovered,
  onEnter,
  onLeave,
}: ProjectCardProps) {
  return (
    <article
      data-project-card
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={
        {
          "--proj-mx": "50%",
          "--proj-my": "50%",
        } as React.CSSProperties
      }
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 transition-[color,background-color,border-color,box-shadow] duration-300 will-change-transform ${
        highlighted
          ? `bg-grain bg-[#212321] text-[#F7FCFE] ${
              isHovered
                ? "border-[#D5502D]/50 shadow-[0_28px_60px_-24px_rgba(33,35,33,0.65)]"
                : "border-[#F7FCFE]/12 shadow-[0_20px_50px_-26px_rgba(33,35,33,0.5)]"
            }`
          : `bg-[#F7FCFE] text-[#212321] ${
              isHovered
                ? "border-[#273B52]/35 bg-[#F7FCFE] shadow-[0_24px_52px_-22px_rgba(39,59,82,0.28)]"
                : "border-[#273B52]/12 shadow-[0_8px_28px_-16px_rgba(39,59,82,0.16)]"
            }`
      }`}
    >
      {/* Subtle radial spotlight under cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: highlighted
            ? "radial-gradient(320px circle at var(--proj-mx) var(--proj-my), rgba(213, 80, 45, 0.14), transparent 72%)"
            : "radial-gradient(300px circle at var(--proj-mx) var(--proj-my), rgba(39, 59, 82, 0.08), transparent 72%)",
        }}
      />

      <div className="relative z-10">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`font-mono text-xs tabular-nums ${
                highlighted ? "text-[#D5502D]" : "text-[#273B52]"
              }`}
            >
              {formatIndexNumber(index)}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                highlighted
                  ? "border-[#D5502D]/35 bg-[#D5502D]/12 text-[#F7FCFE]"
                  : "border-[#273B52]/15 bg-[#273B52]/[0.06] text-[#273B52]"
              }`}
            >
              {highlighted && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#D5502D]" />
              )}
              {project.roleBadge}
            </span>
          </div>

          <span
            className={`font-mono text-xs tabular-nums ${
              highlighted ? "text-[#D8D8D8]/65" : "text-[#535852]"
            }`}
          >
            {project.year}
          </span>
        </div>

        {/* Title + Description */}
        <div className="mt-5">
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
              highlighted ? "text-[#D8D8D8]/65" : "text-[#535852]"
            }`}
          >
            {project.subtitle}
          </p>
          <h3
            className={`mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.02em] ${
              highlighted ? "text-[#F7FCFE]" : "text-[#273B52]"
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`mt-3 font-sans text-sm sm:text-[15px] leading-relaxed ${
              highlighted ? "text-[#D8D8D8]/85" : "text-[#535852]"
            }`}
          >
            {project.description}
          </p>
        </div>

        {/* Architectural Preview Panel + Smooth Floating Inset Card (screenshot theme) */}
        <div className="relative mt-6 pb-4">
          <div
            className={`relative overflow-hidden rounded-2xl border p-4 sm:p-5 ${
              highlighted
                ? "border-[#F7FCFE]/12 bg-[#181A18]"
                : "border-[#273B52]/12 bg-[#F2F4F7]"
            }`}
          >
            <p
              className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                highlighted ? "text-[#D8D8D8]/55" : "text-[#535852]"
              }`}
            >
              Core Deliverables
            </p>
            <ul className="mt-2.5 space-y-1.5 pr-4 sm:pr-44">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className={`flex items-center gap-2 font-sans text-xs sm:text-[13px] ${
                    highlighted ? "text-[#D8D8D8]/90" : "text-[#212321]/85"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      highlighted ? "bg-[#D5502D]" : "bg-[#273B52]"
                    }`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Smooth Floating Inset Card (replaces static bend with dual-layer scroll + pointer float) */}
          <div
            data-project-float
            className={`mt-3 sm:mt-0 sm:absolute sm:bottom-0 sm:right-4 w-full sm:w-44 rounded-xl border p-3.5 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.45)] will-change-transform transition-colors duration-300 ${
              highlighted
                ? isHovered
                  ? "border-[#D5502D]/55 bg-[#273B52]"
                  : "border-[#F7FCFE]/18 bg-[#273B52]/95"
                : isHovered
                  ? "border-[#D5502D]/50 bg-[#212321]"
                  : "border-[#F7FCFE]/14 bg-[#212321]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D8D8D8]/75">
              <span>{project.floatMetric.label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D5502D]" />
            </div>
            <p className="mt-1.5 font-display text-lg font-bold uppercase tracking-tight text-[#F7FCFE]">
              {project.floatMetric.value}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[#D8D8D8]/70">
              {project.floatMetric.detail}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Stack & Actions */}
      <div className="relative z-10 mt-5 space-y-4">
        <p
          className={`border-t pt-4 font-mono text-xs ${
            highlighted
              ? "border-[#F7FCFE]/12 text-[#D8D8D8]/75"
              : "border-[#273B52]/10 text-[#273B52]/85"
          }`}
        >
          {formatTechSummary(project.tech)}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {project.link ? (
            <>
              <ActionButton
                variant="magnetic-fill"
                surface={highlighted ? "dark" : "light"}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-xs sm:text-sm"
                icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Live demo
              </ActionButton>
              <ActionButton
                variant="outline-slide"
                surface={highlighted ? "dark" : "light"}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-xs sm:text-sm"
                icon={<Github className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                GitHub
              </ActionButton>
            </>
          ) : (
            <>
              <ActionButton
                variant="magnetic-fill"
                surface={highlighted ? "dark" : "light"}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-xs sm:text-sm"
                icon={<Github className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                View on GitHub
              </ActionButton>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] ${
                  highlighted
                    ? "border-[#F7FCFE]/15 bg-[#2A2D2A] text-[#D8D8D8]/80"
                    : "border-[#273B52]/15 bg-[#F2F4F7] text-[#535852]"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#D5502D]" aria-hidden="true" />
                Admin-Only Client App
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const freelanceProjects = PORTFOLIO_DATA.projectsSection.projects.filter(
    (p) => p.highlighted
  );
  const cvProjects = PORTFOLIO_DATA.projectsSection.projects.filter(
    (p) => !p.highlighted
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards =
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-project-card]");
        if (cards && cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 28, scale: 0.96 },
            {
              y: 0,
              scale: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 92%",
                end: "top 38%",
                scrub: 0.55,
              },
            }
          );
        }

        // Smooth scroll-linked floating inset card depth (matching "Develop with passion" theme)
        const floats =
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-project-float]");
        if (floats && floats.length > 0) {
          floats.forEach((floatEl) => {
            gsap.fromTo(
              floatEl,
              { yPercent: 18 },
              {
                yPercent: -14,
                ease: "none",
                scrollTrigger: {
                  trigger: floatEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          });
        }
      });

      // Smooth pointer dual-layer float (no card bend)
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards =
            sectionRef.current?.querySelectorAll<HTMLElement>("[data-project-card]");
          if (!cards) return;

          const cleanups: Array<() => void> = [];

          cards.forEach((card) => {
            const floatEl =
              card.querySelector<HTMLElement>("[data-project-float]");

            const cardX = gsap.quickTo(card, "x", {
              duration: 0.55,
              ease: "power3.out",
            });
            const cardY = gsap.quickTo(card, "y", {
              duration: 0.55,
              ease: "power3.out",
            });
            const floatX = floatEl
              ? gsap.quickTo(floatEl, "x", {
                  duration: 0.65,
                  ease: "power3.out",
                })
              : null;

            const onEnter = () => {
              cardY(-5);
            };

            const onMove = (e: MouseEvent) => {
              const rect = card.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              cardX(nx * 5);
              cardY(-5 + ny * 4);
              floatX?.(nx * 10);
              card.style.setProperty("--proj-mx", `${e.clientX - rect.left}px`);
              card.style.setProperty("--proj-my", `${e.clientY - rect.top}px`);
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
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Header Row */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#535852]">
            {PORTFOLIO_DATA.projectsSection.eyebrow}
          </span>
          <h2
            id="projects-heading"
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#273B52]"
          >
            {PORTFOLIO_DATA.projectsSection.title}
          </h2>
          <p className="max-w-xl font-sans text-sm sm:text-base leading-relaxed text-[#535852]">
            {PORTFOLIO_DATA.projectsSection.subtitle}
          </p>
        </div>

        <ActionButton
          variant="outline-slide"
          surface="light"
          href={PORTFOLIO_DATA.projectsSection.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start md:self-auto px-5 py-2.5"
          icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
        >
          {PORTFOLIO_DATA.projectsSection.ctaText}
        </ActionButton>
      </div>

      {/* Group 1: Highlighted Freelance Client Deliveries (First 2) */}
      <div className="mt-10 space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#D5502D]" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#273B52] font-medium">
            Freelance
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {freelanceProjects.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={idx}
              highlighted={true}
              isHovered={hoveredIndex === idx}
              onEnter={() => setHoveredIndex(idx)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>
      </div>

      {/* Group 2: Core Full-Stack CV Projects (Next 2) */}
      <div className="mt-10 space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#273B52]" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#535852]">
            Full-Stack Projects
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {cvProjects.map((project, idx) => {
            const globalIndex = freelanceProjects.length + idx;
            return (
              <ProjectCard
                key={project.title}
                project={project}
                index={globalIndex}
                highlighted={false}
                isHovered={hoveredIndex === globalIndex}
                onEnter={() => setHoveredIndex(globalIndex)}
                onLeave={() => setHoveredIndex(null)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
