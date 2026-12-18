"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export type ActionButtonVariant = "magnetic-fill" | "outline-slide" | "lets-talk";
export type ActionButtonSurface = "light" | "dark";

interface ActionButtonBaseProps {
  variant?: ActionButtonVariant;
  surface?: ActionButtonSurface;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

type LinkActionProps = ActionButtonBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  download?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

type NativeButtonActionProps = ActionButtonBaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export type ActionButtonProps = LinkActionProps | NativeButtonActionProps;

export default function ActionButton(props: ActionButtonProps) {
  const {
    variant = "magnetic-fill",
    surface = "dark",
    children,
    icon,
    className,
    "aria-label": ariaLabel,
  } = props;

  const rootRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const circleRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = rootRef.current;
      const inner = innerRef.current;
      const circle = circleRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const isMagnetic = variant === "magnetic-fill" || variant === "lets-talk";
          const pullStrength = variant === "lets-talk" ? 0.2 : 0.28;

          const xTo = isMagnetic
            ? gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" })
            : null;
          const yTo = isMagnetic
            ? gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" })
            : null;
          const innerXTo =
            isMagnetic && inner
              ? gsap.quickTo(inner, "x", { duration: 0.45, ease: "power3.out" })
              : null;
          const innerYTo =
            isMagnetic && inner
              ? gsap.quickTo(inner, "y", { duration: 0.45, ease: "power3.out" })
              : null;

          let tl: gsap.core.Timeline | null = null;
          if (circle) {
            gsap.set(circle, { yPercent: 0, scale: 0.85 });
            tl = gsap.timeline({ paused: true });
            tl.to(
              circle,
              {
                yPercent: -68,
                scale: 1.25,
                duration: 0.44,
                ease: "power3.out",
              },
              0
            );
          }

          const onEnter = () => {
            tl?.play();
          };

          const onMove = (e: MouseEvent) => {
            if (!isMagnetic || !xTo || !yTo) return;
            const rect = el.getBoundingClientRect();
            const relX = e.clientX - rect.left - rect.width / 2;
            const relY = e.clientY - rect.top - rect.height / 2;
            xTo(relX * pullStrength);
            yTo(relY * pullStrength);
            innerXTo?.(relX * (pullStrength * 0.45));
            innerYTo?.(relY * (pullStrength * 0.45));
          };

          const onLeave = () => {
            tl?.reverse();
            xTo?.(0);
            yTo?.(0);
            innerXTo?.(0);
            innerYTo?.(0);
          };

          el.addEventListener("mouseenter", onEnter);
          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);

          return () => {
            el.removeEventListener("mouseenter", onEnter);
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
            tl?.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [variant] }
  );

  const variantClasses =
    variant === "magnetic-fill"
      ? surface === "dark"
        ? "bg-[#F7FCFE] text-[#273B52] hover:text-[#F7FCFE] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.45)]"
        : "bg-[#212321] text-[#F7FCFE] hover:text-[#F7FCFE] shadow-[0_10px_28px_-14px_rgba(39,59,82,0.4)]"
      : variant === "lets-talk"
        ? "bg-[#273B52] text-[#F7FCFE] hover:text-[#F7FCFE] shadow-[0_10px_24px_-12px_rgba(39,59,82,0.45)] ring-1 ring-[#273B52]/15"
        : surface === "dark"
          ? "border border-[#F7FCFE]/30 text-[#F7FCFE] hover:border-[#D5502D]/80 hover:bg-[#D5502D]/14"
          : "border border-[#273B52]/22 bg-[#F7FCFE] text-[#273B52] hover:border-[#273B52]/65 hover:bg-[#273B52]/[0.08] hover:text-[#212321]";

  const fillCircleColor =
    variant === "lets-talk"
      ? "bg-[#D5502D]"
      : surface === "dark"
        ? "bg-[#D5502D]"
        : "bg-[#273B52]";

  const sharedClasses = cn(
    "group relative inline-flex cursor-pointer select-none items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 font-sans text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-300 will-change-transform",
    variantClasses,
    className
  );

  const innerContent = (
    <>
      {(variant === "magnetic-fill" || variant === "lets-talk") && (
        <span
          ref={circleRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -left-[20%] top-full h-[220%] w-[140%] rounded-[50%] will-change-transform",
            fillCircleColor
          )}
        />
      )}

      <span
        ref={innerRef}
        className="relative z-10 inline-flex items-center gap-2 will-change-transform"
      >
        {variant === "lets-talk" && (
          <span
            aria-hidden="true"
            className="relative flex h-2.5 w-2.5 items-center justify-center"
          >
            <span className="h-2 w-2 rounded-full bg-[#D5502D] ring-[3px] ring-[#D5502D]/30 transition-all duration-300 group-hover:bg-[#F7FCFE] group-hover:ring-[#F7FCFE]/40" />
          </span>
        )}

        {variant === "outline-slide" || variant === "lets-talk" ? (
          <span className="relative inline-block h-[1.25em] overflow-hidden leading-[1.25em]">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              {children}
            </span>
            <span
              aria-hidden="true"
              className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
            >
              {children}
            </span>
          </span>
        ) : (
          <span>{children}</span>
        )}

        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              variant === "lets-talk"
                ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12"
                : variant === "outline-slide"
                  ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  : "group-hover:scale-110 group-hover:translate-x-0.5"
            )}
          >
            {icon}
          </span>
        )}
      </span>
    </>
  );

  if (typeof props.href === "string") {
    if (props.download) {
      return (
        <a
          ref={rootRef}
          href={props.href}
          download={props.download}
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <Link
        ref={rootRef}
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={ariaLabel}
        onClick={props.onClick}
        className={sharedClasses}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={rootRef}
      type={props.type ?? "button"}
      aria-label={ariaLabel}
      onClick={props.onClick}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}
