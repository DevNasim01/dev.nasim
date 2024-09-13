"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

// Define the Circle component
const Circle = forwardRef<HTMLDivElement, { className?: string; children?: React.ReactNode }>(
  ({ className, children }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-white z-10 flex py-2 pl-2 pr-4 items-center gap-2 justify-center rounded-md border-2 border-border hover:shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)] transition-shadow duration-300 pointer",
          className
        )}
      >
        {children}
      </div>
    );
  }
);

Circle.displayName = 'Circle';

export default Circle;
