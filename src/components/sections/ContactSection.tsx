"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Mail, MessageCircle, ArrowDownToLine } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import ActionButton from "@/components/ui/InteractiveButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = sectionRef.current?.querySelectorAll("[data-contact-reveal]");
        if (items && items.length > 0) {
          gsap.fromTo(
            items,
            { y: 20 },
            {
              y: 0,
              stagger: 0.06,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                end: "top 58%",
                scrub: 0.5,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const whatsapp = PORTFOLIO_DATA.contactSection.contacts.find(
    (c) => c.id === "whatsapp"
  );
  const email = PORTFOLIO_DATA.contactSection.contacts.find(
    (c) => c.id === "email"
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative z-10 px-7 pt-12 pb-10 sm:px-12 sm:pt-16 sm:pb-12 lg:px-14 lg:pt-20 lg:pb-14"
    >
      <div className="max-w-4xl space-y-5">
        <span
          data-contact-reveal
          className="block font-mono text-xs uppercase tracking-[0.2em] text-[#D8D8D8]/70"
        >
          {PORTFOLIO_DATA.contactSection.eyebrow}
        </span>

        <h2
          id="contact-heading"
          data-contact-reveal
          className="font-display text-4xl sm:text-6xl lg:text-[4.4rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[#F7FCFE]"
        >
          {PORTFOLIO_DATA.contactSection.headline}
        </h2>

        <p
          data-contact-reveal
          className="max-w-xl font-sans text-base sm:text-lg leading-relaxed text-[#D8D8D8]/85"
        >
          {PORTFOLIO_DATA.contactSection.subtext}
        </p>

        <div
          data-contact-reveal
          className="flex flex-wrap items-center gap-3 pt-3"
        >
          {whatsapp && (
            <ActionButton
              variant="magnetic-fill"
              surface="dark"
              href={whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{whatsapp.label}</span>
              </span>
            </ActionButton>
          )}

          {email && (
            <ActionButton
              variant="outline-slide"
              surface="dark"
              href={email.link}
              icon={<Mail className="h-4 w-4" aria-hidden="true" />}
            >
              {email.text}
            </ActionButton>
          )}

          <ActionButton
            variant="outline-slide"
            surface="dark"
            href={PORTFOLIO_DATA.about.resumeHref}
            download={PORTFOLIO_DATA.about.resumeDownloadName}
            className="px-5"
            icon={<ArrowDownToLine className="h-4 w-4" aria-hidden="true" />}
          >
            Resume
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
