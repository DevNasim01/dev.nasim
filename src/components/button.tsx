"use client";
import { forwardRef, useRef, useEffect } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useGSAP } from "@gsap/react";

interface ButtonProps {
  className?: string;
  text: string;
  innerDiv?: string;
  parent?: boolean;
  setIsButtonHovered?: (hovered: boolean) => void;
  duration?: number;
  href: string;
  download?: boolean; // Prop to enable download functionality
}

const Button = forwardRef<HTMLAnchorElement, ButtonProps>(({
  className,
  text,
  innerDiv,
  parent = false,
  setIsButtonHovered,
  duration = 0.8,
  href,
  download = false, // Default to false
}, ref) => {
  const innerDivRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const handleMouseEnter = () => {
    if (setIsButtonHovered) setIsButtonHovered(true);
    gsap.to(innerDivRef.current, {
      x: '100%',
      ease: 'expo.inOut',
      duration: duration,
    });
  };

  const handleMouseLeave = () => {
    if (setIsButtonHovered) setIsButtonHovered(false);
    gsap.to(innerDivRef.current, {
      x: '-100%',
      ease: 'expo.inOut',
      duration: duration,
    });
  };

  useGSAP(() => {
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

  // Conditionally use Next.js Link or <a> tag based on download prop
  if (download) {
    // Use <a> for download links
    return (
      <a
        href={href}
        ref={buttonRef}
        download={'Nasim__ resume.pdf'}
        className={cn(
          "px-[2.4vw] py-[1.5vw] lg:px-[1.5vw] lg:py-[0.8vw] rounded md:rounded-lg lg:rounded-md text-[3vw] md:text-[2.5vw] lg:text-[1.1vw] text-[#273B52] border md:border-2 border-[#273B52] relative overflow-hidden transition-colors duration-[800ms] cursor-none flex items-center gap-2 font-2 font-bold tracking-wide button",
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
        />
        <i className="fa-solid fa-arrow-right -rotate-45 transition-transform duration-500"></i> {text}
      </a>
    );
  } else {
    // Use Next.js Link for navigation
    return (
      <Link 
      href={href}
      target="_blank"
      rel="nonoopener noreferrer"
      ref={buttonRef}
      className={cn(
        "px-[2.4vw] py-[1.5vw] lg:px-[1.5vw] lg:py-[0.8vw] rounded md:rounded-xl lg:rounded-md text-[3vw] md:text-[3vw] lg:text-[1.1vw] text-[#273B52] border md:border-2 border-[#273B52] relative overflow-hidden transition-colors duration-[800ms] cursor-none flex items-center gap-2 md:gap-4 font-2 font-bold tracking-wide button ",
        className
      )}
      onMouseEnter={!parent ? handleMouseEnter : undefined}
      onMouseLeave={!parent ? handleMouseLeave : undefined}
    >
      <div
        ref={innerDivRef}
        className={cn(
          "h-full w-full bg-[#273B52] absolute top-0 -left-[100%] -z-10 will-change-transform transform-gpu",
          innerDiv
        )}
      >
      </div>
      <i className="fa-solid fa-arrow-right -rotate-45 transition-transform duration-500 will-change-transform transform-gpu"></i> {text}
    </Link>
    );
  }
});

Button.displayName = 'Button';

export default Button;
