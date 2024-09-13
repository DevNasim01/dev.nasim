import { AnimatedBeam } from "@/components/magicui/animated-beam";
import React, { useRef } from "react";
import { GlobeDemo } from "./glob";
import Circle from "./circale";

export default function Tools() {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);
  const div4Ref = useRef<HTMLDivElement>(null);
  const div5Ref = useRef<HTMLDivElement>(null);
  const div6Ref = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex h-[80vh] lg:h-screen w-full overflow-hidden lg:px-20" ref={containerRef}>
      <div className="flex h-full w-full flex-row justify-between gap-5 lg:gap-10 ">
        <div className="flex flex-col justify-around items-start gap-12 lg:gap-2 w-full my-16 pl-5 lg:pl-0">
          <Circle ref={div1Ref} className="relative left-20 lg:left-60">
            <img
              src="/git.svg"
              alt="Git"
              className="lg:h-[3vw] lg:w-[3.2vw] h-8 w-8 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-xs lg:text-sm 2xl:text-base">Git</p>
          </Circle>

          <Circle ref={div2Ref}>
            <img
              src="/vscode.svg"
              alt="vsCode"
              className="lg:h-[3vw] lg:w-[3.2vw] h-8 w-8 border-r-2 px-1"
            />
            <p className="font-mono text-xs lg:text-sm 2xl:text-base">vsCode</p>
          </Circle>

          <Circle ref={div3Ref} className="relative left-0 sm:left-40">
            <img
              src="/vercel.svg"
              alt="Vercel"
              className="lg:h-[3vw] lg:w-[3.2vw] h-8 w-8 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-xs lg:text-sm 2xl:text-base">Vercel</p>
          </Circle>

          <Circle ref={div4Ref} className="relative lg:top-8">
            <img
              src="/postman.svg"
              alt="netlify"
              className="lg:h-[3vw] lg:w-[3.2vw] h-8 w-8 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-xs lg:text-sm 2xl:text-base">Postman</p>
          </Circle>

          <Circle ref={div5Ref} className="relative left-20 lg:left-64 pl-4">
            <img
              src="/intellij.svg"
              alt="IntelliJ"
              className="lg:h-[3vw] lg:w-[3.2vw] h-8 w-8 border-r-2 px-1"
            />
            <p className="font-mono capitalize text-xs lg:text-sm 2xl:text-base">IntelliJ</p>
          </Circle>
        </div>
        <div className="h-full w-full relativ flex justify-center items-center">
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