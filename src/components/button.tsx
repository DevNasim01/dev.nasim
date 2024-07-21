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
}

const Button = forwardRef<HTMLAnchorElement, ButtonProps>(({
  className,
  text,
  innerDiv,
  parent = false,
  setIsButtonHovered,
  duration = 0.5,
  href
}, ref) => {
  const innerDivRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const handleMouseEnter = () => {
    if (setIsButtonHovered) setIsButtonHovered(true);
    gsap.to(innerDivRef.current, {
      x: '100%',
      ease: 'power3.inOut',
      duration: duration,
    });
  };

  const handleMouseLeave = () => {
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
  }, [parent]);

  return (
    <Link 
      href={href}
      target="_blank"
      rel="nonoopener noreferrer"
      ref={buttonRef}
      className={cn(
        "px-[1.5vw] py-[0.8vw] rounded-md text-[1.1vw] text-[#273B52] border border-[#273B52] relative overflow-hidden transition-colors duration-[500ms] cursor-none pointer flex items-center gap-2 font-2 font-bold tracking-wide button",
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
