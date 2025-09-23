"use client";
import useIsMobile from "@/hooks/useIsMobile";
import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const textData = [
  {
    text: "GSAP",
    src: "/gsap.svg",
  },
  {
    text: "Framer Motion",
    src: "/framer-motion.svg",
  },
  {
    text: "Lenis Scroll",
    src: "/lenis.png",
  },
  {
    text: "Locomotive Scroll",
    src: "/locomotive.jpeg",
  },
];

export default function TextParallex() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  return (
    <main className="overflow-hidden pt-7 md:pb-20 md:pt-10 2xl:pb-24 pb-10">
      <div ref={container} className="relative flex flex-col gap-2 md:gap-5">
        {textData.slice(0, -1).map((item, index) => (
          <Slide
            key={index}
            direction={index % 2 === 0 ? "left" : "right"}
            left={index % 2 === 0 ? "-18%" : "-10%"}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </main>
  );
}

const Slide = ({ direction, left, progress }: any) => {
  const directionFactor = direction === "left" ? -1 : 1;
  const isMobile = useIsMobile();
  const speed = isMobile ? 60 : 30;
  const position = isMobile? -70 : -200;
  const translateX = useTransform(
    progress,
    [0, 1],
    [ speed * directionFactor, position * directionFactor]
  );

  return (
    <motion.div
      style={{ x: translateX, left: left }}
      className="relative flex whitespace-nowrap will-change-transform transform-gpu"
    >
      {textData.map((item, index) => (
        <Phrase key={index} src={item.src} text={item.text} />
      ))}
    </motion.div>
  );
};

const Phrase = ({ src, text }: any) => {
  return (
    <div className={"flex gap-4 md:gap-6 2xl:gap-7 pl-4 md:pl-6 2xl:pl-7 items-center uppercase"}>
      <h1 className="lg:text-[5vw] 2xl:text-[6vw] text-[10vw] font-1 px-1 text-zinc-700 border-y md:border-y-2 border-[#273B52] leading-tight">{text}</h1>
      <span className="relative h-[12vw] lg:h-[6vw] 2xl:h-[7vw] aspect-[1/1] overflow-hidden">
        <Image
          height={400}
          width={400}
          src={src}
          alt="image"
          className="md:rounded-3xl rounded-sm object-contain pointer h-full w-full"
        />
      </span>
    </div>
  );
};
