"use client";
import { useScroll, useTransform, motion } from "framer-motion";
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
    <main className="overflow-hidden pt-5 pb-20">
      <div ref={container} className="relative flex flex-col gap-5">
        {textData.slice(0, -1).map((item, index) => (
          <Slide
            key={index}
            src={item.src}
            direction={index % 2 === 0 ? "left" : "right"}
            left={index % 2 === 0 ? "-18%" : "-10%"}
            progress={scrollYProgress}
            text={item.text}
          />
        ))}
      </div>
    </main>
  );
}

const Slide = ({ src, direction, left, progress, text }: any) => {
  const directionFactor = direction === "left" ? -1 : 1;
  const translateX = useTransform(
    progress,
    [0, 1],
    [150 * directionFactor, -250 * directionFactor]
  );

  return (
    <motion.div
      style={{ x: translateX, left: left }}
      className="relative flex whitespace-nowrap"
    >
      {textData.map((item, index) => (
        <Phrase key={index} src={item.src} text={item.text} />
      ))}
    </motion.div>
  );
};

const Phrase = ({ src, text }: any) => {
  return (
    <div className={"flex gap-6 pl-6 items-center uppercase"}>
      <h1 className="text-[5vw] font-1 px-1 text-zinc-700 border-y-2 border-[#273B52] leading-tight">{text}</h1>
      <span className="relative h-[6vw] aspect-[1/1] overflow-hidden">
        <img
          src={src}
          alt="image"
          className="rounded-3xl object-contain pointer h-full w-full"
        />
      </span>
    </div>
  );
};
