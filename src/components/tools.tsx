import { AnimatedBeam } from "@/components/magicui/animated-beam";
import React, { useRef, useMemo } from "react";
import { GlobeDemo } from "./glob";
import Circle from "./circale";
import Image from "next/image";

const toolsData = [
  { src: "/git.svg", alt: "Git", label: "Git", className: "relative left-20 lg:left-60" },
  { src: "/vscode.svg", alt: "VS Code", label: "vsCode" },
  { src: "/vercel.svg", alt: "Vercel", label: "Vercel", className: "relative left-0 sm:left-40" },
  { src: "/postman.svg", alt: "Postman", label: "Postman", className: "relative lg:top-8" },
  { src: "/intellij.svg", alt: "IntelliJ", label: "IntelliJ", className: "relative left-20 lg:left-64 pl-4" },
];

export default function Tools() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  
  // Create refs using useMemo
  const toolRefs = useMemo(() => 
    toolsData.map(() => React.createRef<HTMLDivElement>()), 
    [toolsData.length] // Recreate only if toolsData length changes
  );

  return (
    <div className="relative flex h-[80vh] lg:h-screen w-full overflow-hidden lg:px-20" ref={containerRef}>
      <div className="flex h-full w-full flex-row justify-between gap-5 lg:gap-10 bg-transparent!">
        <div className="flex flex-col justify-around items-start gap-12 lg:gap-2 w-full my-16 pl-5 lg:pl-0 bg-transparent!">
          {toolsData.map((tool, i) => (
            <Circle key={tool.label} ref={toolRefs[i]} className={tool.className || ""}>
              <Image
                height={200}
                width={200}
                src={tool.src}
                alt={tool.alt}
                className="lg:h-[3vw] lg:w-[3.2vw] h-8 w-8 border-r-2 px-1"
              />
              <p className="font-mono capitalize text-xs lg:text-sm 2xl:text-base">{tool.label}</p>
            </Circle>
          ))}
        </div>

        <div className="h-full w-full relative flex justify-center items-center ">
          <GlobeDemo />
          <div className="h-2 w-2 absolute" ref={centerRef}></div>
        </div>
      </div>

      {toolRefs.map((ref, i) => (
        <AnimatedBeam key={i} containerRef={containerRef} fromRef={ref} toRef={centerRef} />
      ))}
    </div>
  );
}