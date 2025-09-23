"use client"
import Button from "./button";
import { HoverEffect } from "./ui/card-hover-effect";
import Contact from "./contact";
import ImageParallex from "./img-parallex-section";
import dynamic from "next/dynamic";
import useIsMobile from "@/hooks/useIsMobile";
import Image from "next/image";


const LetterPullup = dynamic(() => import("./LetterPullup"), { ssr: false });
const WordPullup = dynamic(() => import("./wordPullup"), { ssr: false });
const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });

export default function Projects() {
  const isMobile = useIsMobile();
  return (
    <>
      <div id="project" className="w-full flex justify-center flex-col overflow-hidden items-center text-center gap-[1vw] z-20">
        <div className="mt-[10vw]">
          {isMobile ? <>
          <FadeIn y={false} className="font-1 text-[15vw] leading-none text-[#273B52]">FEATURED</FadeIn>
          <FadeIn y={false} className="font-1 text-[15vw] leading-none relative -top-[2.7vw] text-[#273B52]">PROJECTS</FadeIn>
          </> : <>
            <LetterPullup
            words="FEATURED"
            className="text-[12vw] text-[#273B52]"
          />
          <LetterPullup
            words="PROJECTS"
            className="text-[12vw] relative -top-[2.7vw] text-[#273B52]"
          />
          </>}
        </div>

        <div className="lg:w-[35%] w-2/3">
          {isMobile ? <FadeIn className="!text-center text-[3.5vw] text-[#273B52] font-bold font-2 leading-snug mt-5">Learn more about the projects I&apos;ve successfully builded with latest teachnology and featurs.</FadeIn> : <WordPullup
            text="Learn more about the projects I&apos;ve successfully builded with latest teachnology and featurs."
            className="!text-center text-[1.5vw] text-[#273B52] font-bold "
            centered
          />}
        </div>

        <Button
          text="discover all projects"
          className="hover:text-[#F5F5F5] mt-[2vw] pointer-none md:text-[3vw]"
          href="https://github.com/DevNasim01?tab=repositories"
        />
      </div>

      <section className="w-full my-[6vw] lg:h-[80vh]">
        <HoverEffect />
      </section>

      <section className="w-full h-screen rounded-t-3xl mt-[2vw] mb-[5vw] px-[3vw] flex gap-[1.5vw] flex-col lg:flex-row">
      <ImageParallex className="h-full w-full overflow-hidden relative rounded-lg md:rounded-2xl lg:rounded-xl pointer">
          <Image
            height={400}
            width={400}
            src="/pr-1.webp"
            alt="img"
            className="absolute h-[140%] lg:h-[120%] w-full left-0 parallax-content object-cover"
            loading="lazy"
          />
        </ImageParallex>

        
      <Contact />
      </section>
    </>
  );
}
