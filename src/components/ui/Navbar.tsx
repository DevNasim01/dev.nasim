"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { cn } from "@/lib/utils";
import ActionButton from "@/components/ui/InteractiveButton";

export default function Navbar() {
  const { scrollTo } = useLenisScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navLinks.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    setActiveNav(id);
    scrollTo(id);
  };

  const indicatorId = hoveredNav ?? activeNav;

  return (
    <header className="sticky top-0 left-0 right-0 z-50 border-b border-[#273B52]/10 bg-[#F2F4F7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Animated Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNavigate("#top")}
          aria-label="devNasim — Back to top"
          className="group flex cursor-pointer items-center gap-2.5 text-left whitespace-nowrap shrink-0"
        >
          <span className="h-2 w-2 rounded-full bg-[#D5502D] transition-transform duration-300 group-hover:scale-125" />
          <span className="relative inline-block h-[1.15em] overflow-hidden font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-[1.15em] text-[#273B52]">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              {PORTFOLIO_DATA.brand.wordmark}
            </span>
            <span
              aria-hidden="true"
              className="block text-[#212321] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
            >
              {PORTFOLIO_DATA.brand.wordmark}
            </span>
          </span>
          <span className="hidden lg:inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[#535852] transition-colors group-hover:text-[#212321]">
            / {PORTFOLIO_DATA.brand.role}
          </span>
        </button>

        {/* Zone 2: Animated Desktop Navigation Buttons */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden md:flex items-center gap-1 rounded-full border border-[#273B52]/10 bg-[#F7FCFE]/80 p-1 shadow-[0_4px_16px_-10px_rgba(39,59,82,0.18)]"
        >
          {PORTFOLIO_DATA.navLinks.map((item) => {
            const isHighlighted = indicatorId === item.id;
            const isActive = activeNav === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                onMouseEnter={() => setHoveredNav(item.id)}
                onFocus={() => setHoveredNav(item.id)}
                onBlur={() => setHoveredNav(null)}
                className={cn(
                  "group relative cursor-pointer rounded-full px-4 py-1.5 font-sans text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200",
                  isHighlighted
                    ? "text-[#273B52]"
                    : isActive
                      ? "text-[#273B52]"
                      : "text-[#535852] hover:text-[#273B52]"
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navHoverPill"
                    aria-hidden="true"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[#273B52]/[0.09] ring-1 ring-inset ring-[#273B52]/18"
                  />
                )}
                <span className="relative z-10 inline-block h-[1.25em] overflow-hidden leading-[1.25em]">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="block font-semibold text-[#273B52] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                  >
                    {item.label}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Special Signature CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <ActionButton
              variant="lets-talk"
              surface="dark"
              onClick={() => handleNavigate("contact")}
              className="px-5 py-2.5"
              icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Let&apos;s talk
            </ActionButton>
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex md:hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#273B52]/20 bg-[#F7FCFE] text-[#273B52] transition-colors hover:border-[#273B52]/50 hover:bg-[#273B52]/[0.08] hover:text-[#273B52]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={cn(
          "md:hidden overflow-hidden border-t border-[#273B52]/10 bg-[#F7FCFE] transition-all duration-300",
          menuOpen
            ? "max-h-96 opacity-100 px-4 py-4"
            : "max-h-0 opacity-0 pointer-events-none px-4 py-0 border-t-transparent"
        )}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {PORTFOLIO_DATA.navLinks.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className="flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-sans text-base font-semibold text-[#212321] transition-colors hover:bg-[#273B52]/[0.08] hover:text-[#273B52]"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-[#535852]">
                0{idx + 1}
              </span>
            </button>
          ))}
          <ActionButton
            variant="lets-talk"
            surface="dark"
            onClick={() => handleNavigate("contact")}
            className="mt-2 w-full justify-center py-3"
            icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          >
            Let&apos;s talk
          </ActionButton>
        </nav>
      </div>
    </header>
  );
}
