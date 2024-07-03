"use client";

import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import React, { forwardRef, useRef } from "react";
import { GlobeDemo } from "./glob";
import Image from "next/image"; // Import Image from next/image

const Circle = forwardRef<HTMLDivElement, { className?: string; children?: React.ReactNode }>(
  ({ className, children }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "z-10 flex py-2 pl-1 pr-4 items-center gap-2 justify-center rounded-md border-2 border-border bg-white hover:shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)] transition-shadow duration-300 cursor-pointer",
          className
        )}
      >
        {children}
      </div>
    );
  }
);
Circle.displayName = 'Circle';
export function Tools() {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);
  const div4Ref = useRef<HTMLDivElement>(null);
  const div5Ref = useRef<HTMLDivElement>(null);
  const div6Ref = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex h-dvh w-full  overflow-hidden px-20 my-16" ref={containerRef}>
      <div className="flex h-full w-full flex-row justify-between gap-10">
        <div className="flex flex-col justify-around items-start gap-2 w-full my-16">
          <Circle ref={div1Ref} className="relative left-0 sm:left-52">
            <Image
              src="/git.svg"
              alt="Git"
              width={40}
              height={40}
              className="h-10 w-10 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-sm">Git</p>
          </Circle>

          <Circle ref={div2Ref} className="relative sm:top-0">
            <Image
              src="/vscode.svg"
              alt="vsCode"
              width={40}
              height={40}
              className="h-10 w-10 border-r-2 px-1"
            />
            <p className="font-mono text-sm">vsCode</p>
          </Circle>

          <Circle ref={div3Ref} className="relative left-0 sm:left-40">
            <Image
              src="/vercel.svg"
              alt="Vercel"
              width={40}
              height={40}
              className="h-10 w-10 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-sm">Vercel</p>
          </Circle>

          <Circle ref={div4Ref} className="relative sm:top-8">
            <Image
              src="/vim.svg"
              alt="Vim"
              width={40}
              height={40}
              className="h-10 w-10 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-sm">Vim</p>
          </Circle>

          <Circle ref={div5Ref} className="relative left-0 sm:left-64">
            <Image
              src="/intellij.svg"
              alt="IntelliJ"
              width={40}
              height={40}
              className="h-10 w-10 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-sm">IntelliJ</p>
          </Circle>
        </div>
        <div className="h-full w-full flex items-center justify-center">
          <GlobeDemo />
          <div className="h-2 w-2 absolute" ref={div6Ref}></div>
        </div>
      </div>

      <AnimatedBeam containerRef={containerRef} fromRef={div1Ref} toRef={div6Ref} />
      <AnimatedBeam containerRef={containerRef} fromRef={div2Ref} toRef={div6Ref} />
      <AnimatedBeam containerRef={containerRef} fromRef={div3Ref} toRef={div6Ref} />
      <AnimatedBeam containerRef={containerRef} fromRef={div4Ref} toRef={div6Ref} />
      <AnimatedBeam containerRef={containerRef} fromRef={div5Ref} toRef={div6Ref} />
    </div>
  );
}
