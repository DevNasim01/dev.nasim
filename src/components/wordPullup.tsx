"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import useIsMobile from "@/hooks/useIsMobile";

interface WordPullupProps {
  className?: string;
  text: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  centered?: boolean; // Prop to control horizontal alignment
}

const WordPullup: React.FC<WordPullupProps> = ({
  className,
  text,
  stagger = 0.02, // Adjusted stagger for words
  duration = 0.5,
  delay = 0,
  centered = false, // Default to left-aligned
}) => {
  const isMobile = useIsMobile();
  const words = text.split(" ");
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const controls = useAnimation();
  const { ref, inView, entry } = useInView({
    triggerOnce: isMobile,
    rootMargin: "0px",
    threshold: 1.0,
  });

  const [prevY, setPrevY] = useState<number | null>(null);

  useEffect(() => {
    if (entry) {
      if (inView && entry.boundingClientRect.top > 0) {
        controls.start((i) => ({
          y: 0,
          opacity: 1,
          transition: {
            duration,
            ease: "easeOut",
            delay: delay + i * stagger,
          },
        }));
      } else if (!inView && prevY !== null && prevY < entry.boundingClientRect.top) {
        controls.start({ y: 20, opacity: 0 });
      }
      setPrevY(entry.boundingClientRect.top);
    }
  }, [controls, inView, stagger, duration, delay, entry, prevY]);

  // Function to assign refs
  const handleRef = (el: HTMLSpanElement | null, index: number) => {
    wordRefs.current[index] = el;
  };

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center flex-wrap overflow-hidden",
        centered && "justify-center", // Conditionally apply justify-center class
      )}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          ref={(el) => handleRef(el, i)}
          className={cn(
            "inline-block text-black drop-shadow-sm dark:text-white font-2 will-change-transform",
            className
          )}
          animate={controls} // Always animate using controls
          initial={{ y: 20, opacity: 0 }}
          custom={i} // Optional custom prop for potential customization
        >
          {word}
          {i !== words.length - 1 && "\u00A0" /* Add space between words */}
        </motion.span>
      ))}
    </div>
  );
};

export default WordPullup;
