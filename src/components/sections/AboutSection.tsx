"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import ActionButton from "@/components/ui/InteractiveButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ADJECTIVES = ["fast", "safe", "scalable", "fluid"];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const eduCardRef = useRef<HTMLDivElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ADJECTIVES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (lineRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: lineRef.current,
                start: "top 92%",
                end: "top 55%",
                scrub: 0.5,
              },
            }
          );
        }

        if (eduCardRef.current) {
          gsap.fromTo(
            eduCardRef.current,
            { scale: 0.92, y: 26 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: eduCardRef.current,
                start: "top 95%",
                end: "top 52%",
                scrub: 0.55,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const primarySocials = PORTFOLIO_DATA.socials.slice(0, 3);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 space-y-4">
          <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#535852]">
            {PORTFOLIO_DATA.about.eyebrow}
          </span>

          <h2
            id="about-heading"
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-[#273B52]"
          >
            Build{" "}
            <span className="relative inline-grid min-w-[5.2ch] overflow-hidden align-bottom text-[#273B52]">
              {prefersReducedMotion ? (
                <span className="col-start-1 row-start-1 w-fit border-b-2 border-[#D5502D]">
                  fast
                </span>
              ) : (
                <AnimatePresence initial={false}>
                  <motion.span
                    key={ADJECTIVES[wordIndex]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="col-start-1 row-start-1 inline-block w-fit border-b-2 border-[#D5502D]"
                  >
                    {ADJECTIVES[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              )}
            </span>
            <br />
            &amp; scalable websites
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-7">
          <p className="font-sans text-base sm:text-lg leading-[1.75] text-[#535852]">
            {PORTFOLIO_DATA.about.bio}
          </p>

          <div
            ref={eduCardRef}
            className="rounded-2xl border border-[#273B52]/12 bg-[#F7FCFE] p-6 sm:p-7 shadow-[0_4px_24px_-12px_rgba(39,59,82,0.12)] will-change-transform"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-5">
                <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#273B52] shrink-0">
                  {PORTFOLIO_DATA.about.education.degreeCode}
                </div>

                <div className="border-l border-[#273B52]/15 pl-5">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[#212321]">
                    {PORTFOLIO_DATA.about.education.institution}
                  </h3>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs sm:text-sm text-[#535852]">
                    <span>{PORTFOLIO_DATA.about.education.degreeTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#273B52]" aria-hidden="true" />
                      {PORTFOLIO_DATA.about.education.location}
                    </span>
                  </p>
                </div>
              </div>

              <ActionButton
                variant="outline-slide"
                surface="light"
                href={PORTFOLIO_DATA.about.education.url}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-center px-4 py-1.5 font-mono text-xs"
                icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                nit.ac.in
              </ActionButton>
            </div>

            <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-[#273B52]/12">
              <div
                ref={lineRef}
                className="h-full w-full origin-left bg-[#D5502D] will-change-transform"
              />
            </div>

            <p className="pt-4 font-sans text-sm leading-relaxed text-[#535852]">
              {PORTFOLIO_DATA.about.education.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <ActionButton
              variant="magnetic-fill"
              surface="light"
              href={PORTFOLIO_DATA.about.resumeHref}
              download={PORTFOLIO_DATA.about.resumeDownloadName}
              icon={<ArrowDownToLine className="h-4 w-4" aria-hidden="true" />}
            >
              Download Resume
            </ActionButton>

            <div className="flex flex-wrap items-center gap-5">
              {primarySocials.map((social) => (
                <Link
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex cursor-pointer items-center gap-1 font-sans text-sm font-medium text-[#535852] whitespace-nowrap transition-colors hover:text-[#273B52]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#273B52] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
