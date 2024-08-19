"use client";
import { forwardRef, useRef, useEffect } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ButtonProps {
  className?: string;
  text: string;
  innerDiv?: string;
  parent?: boolean;
  setIsButtonHovered?: (hovered: boolean) => void;
  duration?: number;
  href: string;
  not?: boolean; // New prop to disable animation
}

const Button = forwardRef<HTMLAnchorElement, ButtonProps>(({
  className,
  text,
  innerDiv,
  parent = false,
  setIsButtonHovered,
  duration = 0.5,
  href,
  not = false // Default to false
}, ref) => {
  const innerDivRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const handleMouseEnter = () => {
    if (not) return; // Skip animation if disabled
    if (setIsButtonHovered) setIsButtonHovered(true);
    gsap.to(innerDivRef.current, {
      x: '100%',
      ease: 'power3.inOut',
      duration: duration,
    });
  };

  const handleMouseLeave = () => {
    if (not) return; // Skip animation if disabled
    if (setIsButtonHovered) setIsButtonHovered(false);
    gsap.to(innerDivRef.current, {
      x: '-100%',
      ease: 'power3.inOut',
      duration: duration,
    });
  };

  useEffect(() => {
    if (parent && buttonRef.current) {
      const parentElement = buttonRef.current.parentElement;

      if (parentElement) {
        parentElement.addEventListener('mouseenter', handleMouseEnter);
        parentElement.addEventListener('mouseleave', handleMouseLeave);

        return () => {
          parentElement.removeEventListener('mouseenter', handleMouseEnter);
          parentElement.removeEventListener('mouseleave', handleMouseLeave);
        };
      }
    }
  }, [parent, not]);

  return (
    <Link 
      href={href}
      target="_blank"
      rel="nonoopener noreferrer"
      ref={buttonRef}
      className={cn(
        "!px-[2.4vw] !py-[1.2vw] lg:!px-[1.5vw] lg:!py-[0.8vw] rounded lg:rounded-md text-[3vw] lg:text-[1.1vw] text-[#273B52] border border-[#273B52] relative overflow-hidden transition-colors duration-[500ms] cursor-none flex items-center gap-2 font-2 font-bold tracking-wide button",
        className
      )}
      onMouseEnter={!parent ? handleMouseEnter : undefined}
      onMouseLeave={!parent ? handleMouseLeave : undefined}
    >
      <div
        ref={innerDivRef}
        className={cn(
          "h-full w-full bg-[#273B52] absolute top-0 -left-[100%] -z-10",
          innerDiv
        )}
      >
      </div>
      <i className="fa-solid fa-arrow-right -rotate-45 transition-transform duration-500"></i> {text}
    </Link>
  );
});

Button.displayName = 'Button';

export default Button;
