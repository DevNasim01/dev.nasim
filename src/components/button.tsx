"use client";
import { useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface ButtonProps {
  className?: string;
  text: string;
  innerDiv?: string;
}

const Button: React.FC<ButtonProps> = ({
  className,
  text,
  innerDiv,
}: ButtonProps) => {
  const innerDivRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    gsap.to(innerDivRef.current, { x: '100%', ease: 'power3.inOut', duration: 0.5 });
  };

  const handleMouseLeave = () => {
    gsap.to(innerDivRef.current, { x: '-100%', ease: 'power3.inOut', duration: 0.5 });
  };

  return (
    <button
      className={cn(
        "px-[1.5vw] py-[0.8vw] rounded-md text-[1vw] text-[#273B52] border border-[#273B52] relative overflow-hidden hover:text-white transition-colors duration-[500ms] cursor-none pointer flex items-center gap-2",
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={innerDivRef}
        className={cn(
          "h-full w-full bg-[#273B52] absolute top-0 -left-[100%] -z-10",
          innerDiv
        )}
      >
        {" "}
      </div>
      <i className="fa-solid fa-arrow-right -rotate-45 transition-transform duration-500"></i> {text}
    </button>
  );
};

export default Button;
