"use client";
import React, { ReactNode, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: ReactNode;
  threshold?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  y?: boolean;
  rev?: boolean;
  className?: string;
  triggerDirection?: "up" | "down"; // 👈 control when to animate
}

export default function FadeIn({
  children,
  threshold = 0.2,
  duration = 0.8,
  delay = 0,
  stagger = 0.2,
  y = true,
  rev = false,
  className,
  triggerDirection = "up", // default: animate on scroll down
}: FadeInProps) {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: false,
  });

  const [animateState, setAnimateState] = useState<"hidden" | "visible">("hidden");

  const lastScrollY = useRef(0);
  const scrollDir = useRef<"up" | "down">("down");

  // detect scroll direction
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current) {
        scrollDir.current = "down";
      } else if (currentY < lastScrollY.current) {
        scrollDir.current = "up";
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // control animation
  useEffect(() => {
    if (inView) {
      if (scrollDir.current === triggerDirection) {
        setAnimateState("visible"); // animate only if matches triggerDirection
      } else {
        setAnimateState("visible"); // appear instantly otherwise
      }
    } else {
      // reset only if leaving in the triggerDirection
      if (scrollDir.current === triggerDirection) {
        setAnimateState("hidden");
      }
    }
  }, [inView, triggerDirection]);

  const direction = y ? "y" : "x";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, [direction]: rev ? -20 : 20 },
    visible: { opacity: 1, [direction]: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={animateState}
      variants={containerVariants}
      className={cn(className)}
    >
      {React.Children.map(children, (child) => (
        <motion.div
          variants={childVariants}
          transition={{ duration, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
