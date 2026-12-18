"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useLenisScroll } from "@/components/providers/LenisProvider";

export default function Footer() {
  const { scrollTo } = useLenisScroll();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#F7FCFE]/12 px-7 py-6 sm:px-12 lg:px-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-xs sm:text-sm text-[#D8D8D8]/75">
          &copy; {currentYear} {PORTFOLIO_DATA.brand.fullName} ·{" "}
          {PORTFOLIO_DATA.brand.location}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          {PORTFOLIO_DATA.socials.slice(0, 3).map((social) => (
            <Link
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer font-sans text-xs sm:text-sm font-medium text-[#D8D8D8]/80 whitespace-nowrap transition-colors hover:text-[#D5502D]"
            >
              {social.label}
            </Link>
          ))}

          {PORTFOLIO_DATA.footer.legalLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer font-sans text-xs sm:text-sm text-[#D8D8D8]/55 whitespace-nowrap transition-colors hover:text-[#F7FCFE]"
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => scrollTo("#top")}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F7FCFE]/20 px-3.5 py-1.5 font-mono text-xs text-[#D8D8D8] whitespace-nowrap transition-all duration-200 hover:border-[#D5502D]/60 hover:bg-[#D5502D]/15 hover:text-[#F7FCFE]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
