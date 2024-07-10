import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";

interface LetterPullupProps {
  className?: string;
  words: string;
  delay?: number;
}

const LetterPullup: React.FC<LetterPullupProps> = ({
  className,
  words,
  delay,
}) => {
  const letters = words.split("");
  const letterRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
  
    letterRefs.current.forEach((letter, index) => {
      if (letter) {
        gsap.fromTo(
          letter,
          {
            y: 30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "sine.out",
            delay: index * (delay ? delay : 0.02),
            scrollTrigger: {
              trigger: letter,
              start: "top bottom",
              toggleActions: "play none none reset", // Play when entering, reset when leaving
            },
          }
        );
      }
    });
  }, [delay]);
  

  // Function to assign refs
  const handleRef = (el: HTMLHeadingElement | null, index: number) => {
    letterRefs.current[index] = el;
  };

  return (
    <div className="flex justify-center overflow-hidden">
      {letters.map((letter, i) => (
        <h1
          key={i}
          ref={(el) => handleRef(el, i)}
          className={cn(
            "text-center font-bold tracking-[-0.02em] text-black drop-shadow-sm dark:text-white leading-none",
            className
          )}
        >
          
          {letter === " " ? <span>&nbsp;</span> : letter}
      
        </h1>
      ))}
    </div>
  );
};

export default LetterPullup;
