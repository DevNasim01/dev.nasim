"use client";
import { useRef, useEffect } from "react";
import LetterPullup from "./LetterPullup";
import WordPullup from "./wordPullup";
import Project from "./projects";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Footer from "./footer";
import Lenis from "lenis";

const ParallaxOverlap = () => {
  const sectionsContainerRef = useRef<HTMLDivElement | null>(null);
  const container = useRef<HTMLDivElement | null>(null);


  // GSAP code for img parallax
  useGSAP(() => {
    if (sectionsContainerRef.current) {
      const sections = gsap.utils.toArray(
        sectionsContainerRef.current.querySelectorAll(".parallax-content")
      );

      sections.forEach((section) => {
        const element = section as HTMLElement;
        const parentElement = element.parentElement as HTMLElement;
        const heightDiff = element.offsetHeight - parentElement.offsetHeight;

        gsap.fromTo(
          element,
          { y: -heightDiff },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              scrub: true,
            },
          }
        );
      });
    }
  });

  return (
    <>
      <section
        ref={container}
        className="section1 min-h-dvh bg-[#7A7D79] py-[12vw] relative flex flex-col justify-center -top-1 items-center overflow-hidden"
      >
        <div className="w-3/4 flex h-[95vh]" ref={sectionsContainerRef}>
          <div className="h-full w-full flex justify-center items-start mt-[10vw] relative">
            <div className="h-[35%] w-1/2 rounded-3xl relative overflow-hidden">
              <img
                src="/img-3.jpg"
                alt="img"
                className="h-[120%] w-full object-cover pointer absolute top-0 left-0 parallax-content"
              />
            </div>

            <h1 className="absolute bottom-0 left-0 z-50">
              <LetterPullup
                words="INSPIRED BY"
                className="text-white font-bold text-[12.5vw] leading-none"
                stagger={0.04}
                duration={0.5}
              />
              <LetterPullup
                words="NATURE"
                className="text-white font-bold text-[12.5vw] relative -top-5"
                stagger={0.04}
                duration={0.5}
              />
            </h1>
          </div>

          <div className="h-full w-full relative overflow-hidden rounded-3xl">
            <img
              src="/img-4.jpg"
              alt="img"
              className="h-[120%] w-full pointer absolute top-0 left-0 parallax-content aspect-square"
            />
          </div>
        </div>

        <div className="w-[35%] mt-[24vw]">
          <WordPullup
            text="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo consequatur deleniti ducimus hic saepe id, nostrum beatae fugit ea vitae molestias officia nesciunt voluptatem libero? Facere alias fuga atque voluptatibus."
            className="text-white text-[1.2vw]"
          />
        </div>
      </section>

       
    </>
  );
};

export default ParallaxOverlap;
