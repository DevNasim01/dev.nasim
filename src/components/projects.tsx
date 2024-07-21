"use client";

import { useRef } from "react";
import LetterPullup from "./LetterPullup";
import WordPullup from "./wordPullup";
import gsap from "gsap";
import Button from "./button";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HoverEffect } from "./ui/card-hover-effect";

gsap.registerPlugin(ScrollTrigger);

export default function Project() {
  const sectionsContainerRef = useRef<HTMLDivElement | null>(null);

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
      <div className="w-full flex justify-center flex-col overflow-hidden items-center text-center gap-[1vw] z-20"
      >
        <div className="mt-[10vw]">
          <LetterPullup
            words="FEATURED"
            className="font-bold text-[12vw] text-[#273B52]"
          />
          <LetterPullup
            words="PROJECTS"
            className="font-bold text-[12vw] relative -top-[2.7vw] text-[#273B52]"
          />
        </div>

        <div className="w-[35%] text-[#273B52]">
          <WordPullup
            text="Learn more about the projects I&apos;ve successfully builded with latest teachnology and featurs."
            className="!text-center text-[1.5vw]"
            centered
          />
        </div>

        <Button text="discover all projects" className="hover:text-[#F5F5F5] mt-[2vw]" href="https://github.com/DevNasim01?tab=repositories" />
      </div>

      <section className="w-full my-[6vw] h-[75dvh]">
        <HoverEffect/>
      </section>

      <section
        className="w-full rounded-t-3xl mt-[2vw] mb-[5vw] px-[3vw] flex gap-[1.5vw] relative"
        ref={sectionsContainerRef}
      >
        <div className="h-dvh w-full overflow-hidden  relative rounded-xl ">
          <img
            src="/pr-1.jpg"
            alt=""
            className="absolute h-[120%] w-[120%] object-cover top-0 left-0 parallax-content"
          />
        </div>

        <div className="h-dvh w-full flex flex-col gap-[1.5vw]">
          <div className="h-full w-full overflow-hidden  relative rounded-xl ">
            <img
              src="/p-1.jpg"
              alt=""
              className="absolute h-[120%] w-[120%] object-cover top-0 left-0 parallax-content"
            />
          </div>

          <div className="h-full w-full overflow-hidden  relative rounded-xl ">
            <img
              src="/p-3.jpg"
              alt=""
              className="absolute h-[120%] w-[120%] object-cover top-0 left-0 parallax-content"
            />
          </div>
        </div>
      </section>
    </>
  );
}
