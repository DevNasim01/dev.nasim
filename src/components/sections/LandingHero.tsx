"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import ActionButton from "@/components/ui/InteractiveButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function LandingHero() {
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useLenisScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const maskedLines =
          heroRef.current?.querySelectorAll("[data-hero-mask]");
        const items = heroRef.current?.querySelectorAll("[data-hero-reveal]");

        const playHeroEntrance = () => {
          if (maskedLines && maskedLines.length > 0) {
            gsap.fromTo(
              maskedLines,
              { yPercent: 65 },
              {
                yPercent: 0,
                duration: 0.78,
                stagger: 0.08,
                ease: "power4.out",
              }
            );
          }

          if (items && items.length > 0) {
            gsap.fromTo(
              items,
              { y: 16 },
              {
                y: 0,
                duration: 0.65,
                stagger: 0.06,
                ease: "power3.out",
              }
            );
          }
        };

        playHeroEntrance();
        window.addEventListener("portfolio:ready", playHeroEntrance, {
          once: true,
        });

        if (gridRef.current) {
          gsap.to(gridRef.current, {
            scale: 0.96,
            y: 12,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "bottom 85%",
              end: "bottom 15%",
              scrub: 0.6,
            },
          });
        }

        return () => {
          window.removeEventListener("portfolio:ready", playHeroEntrance);
        };
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const card = portraitCardRef.current;
          const img = portraitImgRef.current;
          if (!card || !img) return;

          const cardX = gsap.quickTo(card, "x", {
            duration: 0.55,
            ease: "power3.out",
          });
          const cardY = gsap.quickTo(card, "y", {
            duration: 0.55,
            ease: "power3.out",
          });
          const imgX = gsap.quickTo(img, "x", {
            duration: 0.55,
            ease: "power3.out",
          });
          const imgY = gsap.quickTo(img, "y", {
            duration: 0.55,
            ease: "power3.out",
          });

          const onCardMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            cardX(nx * 6);
            cardY(ny * 6 - 4);
            imgX(-nx * 14);
            imgY(-ny * 14);
            card.style.setProperty("--hero-mx", `${e.clientX - rect.left}px`);
            card.style.setProperty("--hero-my", `${e.clientY - rect.top}px`);
          };

          const onCardLeave = () => {
            cardX(0);
            cardY(0);
            imgX(0);
            imgY(0);
          };

          card.addEventListener("mousemove", onCardMove);
          card.addEventListener("mouseleave", onCardLeave);

          return () => {
            card.removeEventListener("mousemove", onCardMove);
            card.removeEventListener("mouseleave", onCardLeave);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Hero introduction"
      className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-14 lg:px-8 lg:pt-10 lg:pb-16"
    >
      <div
        ref={gridRef}
        style={{ perspective: "1200px" }}
        className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6 will-change-transform"
      >
        {/* Left Navy Editorial Card */}
        <div className="bg-grain relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#273B52] p-7 sm:p-10 lg:col-span-7 lg:min-h-[520px] lg:p-12 shadow-[0_20px_50px_-24px_rgba(39,59,82,0.45)]">
          <div className="relative z-10 space-y-4">
            <p
              data-hero-reveal
              className="font-sans text-sm sm:text-base font-medium text-[#D8D8D8]/85"
            >
              {PORTFOLIO_DATA.brand.greeting}
            </p>

            <div className="overflow-hidden">
              <h1
                data-hero-mask
                className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-[#F7FCFE] will-change-transform"
              >
                {PORTFOLIO_DATA.brand.fullName}
              </h1>
            </div>

            <p
              data-hero-reveal
              className="max-w-lg font-sans text-base sm:text-lg leading-relaxed text-[#D8D8D8]/90"
            >
              {PORTFOLIO_DATA.brand.heroSummary}
            </p>
          </div>

          <div className="relative z-10 mt-8 border-t border-[#F7FCFE]/12 pt-7 space-y-6">
            <div className="overflow-hidden">
              <p
                data-hero-mask
                className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold uppercase leading-[1.04] tracking-[-0.02em] text-[#F7FCFE] [text-wrap:balance] will-change-transform"
              >
                Turning ideas into{" "}
                <span className="text-[#D8D8D8]">interactive realities</span>
              </p>
            </div>

            <div
              data-hero-reveal
              className="flex flex-wrap items-center gap-3"
            >
              <ActionButton
                variant="magnetic-fill"
                surface="dark"
                onClick={() => scrollTo("projects")}
                icon={<ArrowDownRight className="h-4 w-4" aria-hidden="true" />}
              >
                View projects
              </ActionButton>

              <ActionButton
                variant="outline-slide"
                surface="dark"
                onClick={() => scrollTo("contact")}
                icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              >
                Contact me
              </ActionButton>
            </div>
          </div>
        </div>

        {/* Right Charcoal 3D Portrait Card */}
        <div
          ref={portraitCardRef}
          data-hero-reveal
          style={
            {
              "--hero-mx": "50%",
              "--hero-my": "50%",
            } as React.CSSProperties
          }
          className="bg-grain group relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl bg-[#212321] p-5 sm:p-6 lg:col-span-5 lg:min-h-[520px] shadow-[0_20px_50px_-24px_rgba(33,35,33,0.45)] will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(280px circle at var(--hero-mx) var(--hero-my), rgba(213, 80, 45, 0.13), transparent 75%)",
            }}
          />

          <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] lg:min-h-0 overflow-hidden rounded-2xl bg-[#2B2E2B] ring-1 ring-inset ring-[#F7FCFE]/10">
            <div
              ref={portraitImgRef}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src={PORTFOLIO_DATA.brand.portraitSrc}
                alt={PORTFOLIO_DATA.brand.portraitAlt}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="object-cover object-top scale-[1.1] transition-transform duration-700 ease-out group-hover:scale-[1.14]"
              />
            </div>
          </div>

          <div className="relative z-10 space-y-2 px-1 pb-0.5">
            <p className="font-sans text-sm leading-relaxed text-[#D8D8D8]/90">
              {PORTFOLIO_DATA.brand.portraitCaption}
            </p>
            <p className="font-mono text-xs text-[#D8D8D8]/55">
              {PORTFOLIO_DATA.brand.location} · MERN &amp; Next.js
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
