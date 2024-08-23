import Link from "next/link";
import Illastration from "./illastration";
import { TextUpParallex } from "./text-up-parallex";
import NavLinks from "@/components/NavLinks";
import FadeIn from "./fade-in";

export default function LandingPage() {
  return (
    <>
      <main id="top" className="h-lvh w-full relative overflow-hidden">
        <div className="left-0 bg-[#273B52] absolute  top-0 rotate-45 h-full -z-10 w-[32vw] overflow-hidden"></div>
        <div className="left-0 absolute  top-0 rotate-45 h-full z-10 w-[32vw] pointer-white overflow-x-hidden "></div>
        <div className="right-0 bg-[#273B52] absolute -top-[42%] h-[40vw] w-[50vw] -rotate-45 pointer-inner-none-white">
          <NavLinks />
        </div>

        <Link href={'/'} className="fixed cursor-none top-0 left-0 m-[0.7vw] shadow-md hover:shadow-lg transition-shadow rounded-sm duration-300 px-[0.8vw] py-[0.6vw] z-40 bg-white mix-blend-difference pointer-inner-none-2">
          <h1 className="text-[2vw] font-1 leading-none opacity-85 mix-blend-difference text-white">
            devNasim
          </h1>
          <p className="font-2 text-left w-full lowercase text-[0.7vw] leading-none mix-blend-difference text-white opacity-70">
            WEB DEVELOPER & <br /> SOFTWARE ENGINEER
          </p>
        </Link>

        <div className="absolute bottom-[20vw] -right-[30vw] w-full -rotate-45">
          <TextUpParallex
            text=". web Dev"
            default_velocity={3}
            className="bg-[#F7FCFE] border-y-2 border-black will-change-transform"
          />
          <div className="text-[1.2vw] font-bold font-2 text-[#273B52] leading-snug absolute h-full rotate-45 left-0 w-full">
            <div className=" pointer-inner-none -z-10 w-fit">
              <FadeIn>Unleash the potential of your business with</FadeIn>
              <FadeIn className="relative -left-[0.8vw]">
                expert design, captivating your audience{" "}
              </FadeIn>
              <FadeIn className="relative left-[3vw]">and maximizing engagement.</FadeIn>
            </div>
          </div>
        </div>

        <div className="ml-[12vw] mt-[10vw] w-fit">
          <FadeIn rev y={false} className="text-[1.6vw] font-2 font-semibold text-[#F7FCFE] leading-snug tracking-tighte lowercase">
            Hay there,
          </FadeIn>
          <FadeIn y={false} delay={0.2} className="text-[5vw] font-1 text-[#F7FCFE] leading-none flex items-start gap-2 ml-[0.5vw] opacity-90">
            <span className="font-2 text-[2vw] mt-[0.5vw] text-[#D8D8D8]">
              I&apos;m
            </span>
            Sk Nasim Ali
          </FadeIn>
          <FadeIn y={false} className="flex font-2 gap-3 text-slate-200 ml-[2vw] text-[1.2vw] mt-[0.2vw]">
            into-
            <div className="flex flex-col">
              <FadeIn delay={0.6}>animation</FadeIn>
              <FadeIn delay={0.7}>MERN stack</FadeIn>
            </div>
            <div className="flex flex-col">
              <FadeIn delay={0.8}>java</FadeIn>
              <FadeIn delay={0.9}>Python</FadeIn>
            </div>
          </FadeIn>
        </div>

        <FadeIn y={false} className="w-[22vw] absolute bottom-0 right-0 -z-10 flex flex-col items-end">
          <Illastration />
          <div className="hidden">
            <a href="https://storyset.com/people">
              People illustrations by Storyset
            </a>
          </div>
        </FadeIn>

        <div className="text-[5vw] font-1 flex flex-col leading-none uppercase text-[#D8D8D8] absolute bottom-[3vw] left-[3vw] mix-blend-difference">
          <FadeIn>Turning Ideas</FadeIn>
          <FadeIn>into</FadeIn>
          <FadeIn>Interactive Realities</FadeIn>
        </div>
      </main>
    </>
  );
}
