"use client";
import React, { ReactNode } from "react";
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
}

export default function FadeIn({
  children,
  threshold = 0.2,
  duration = 1,
  delay = 0.2,
  stagger = 0.2,
  y = true,
  rev = false,
  className,
}: FadeInProps) {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: false, // Ensure it triggers multiple times
  });

  const direction = y ? 'y' : 'x';

  // Define the parent container variants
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

  // Define the child variants
  const childVariants = {
    hidden: { opacity: 0, [direction]: rev ? 0 : 20 },
    visible: { opacity: 1, [direction]: rev ? 20 : 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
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
