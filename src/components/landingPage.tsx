import Link from "next/link";
import Illastration from "./illastration";
import { TextUpParallex } from "./text-up-parallex";
import NavLinks from "@/components/NavLinks";
import FadeIn from "./fade-in";

export default function LandingPage() {
  return (
    <>
      <main id="top" className="h-svh w-full relative overflow-hidden flex">
        <div className="left-0 bg-[#273B52] h-full w-[130%] rounded-tr-3xl rounded-br-3xl relative z-10">
        <div className="ml-[12vw] mt-[10vw] w-fit">
          <FadeIn rev y={false} className="text-[1.6vw] font-2 font-semibold text-[#F7FCFE] leading-snug tracking-tighte lowercase">
            Hay there,
          </FadeIn>
          <FadeIn y={false} delay={0.2} className="text-[5vw] font-1 text-[#F7FCFE] leading-none flex items-start gap-2 ml-[0.5vw] opacity-90 text-nowrap">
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


          <div className="text-[5.2vw] font-1 flex flex-col leading-none uppercase text-[#D8D8D8] absolute bottom-[3vw] left-[3vw] mix-blend-difference text-nowrap">
          <FadeIn>Turning Ideas</FadeIn>
          <FadeIn>into</FadeIn>
          <FadeIn>Interactive Realities</FadeIn>

        </div>
          <div className="absolute z-10 top-0 left-0 w-full h-full pointer-white"></div>
        </div>

          
        </div>

        <div className="w-full h-full bg-[#212321] relative -left-8 rounded-tr-3xl rounded-br-3xl grid place-items-center pl-8 pointer-org-s">
        <div className="text-[1.2vw] font-bold font-2 text-white leading-snug mix-blend-difference">
            <div className=" pointer-inner-none-s w-fit">
              <FadeIn className="text-center">Unleash the potential of your business with</FadeIn>
              <FadeIn className="text-center">
                expert design, captivating your audience{" "}
              </FadeIn>
              <FadeIn className="text-center">and maximizing engagement.</FadeIn>
            </div>
          </div>
        </div>


        <div className="w-[80%] flex items-center justify-center relative">
             <NavLinks />
        <FadeIn y={false} className="w-full -z-10 flex flex-col items-center justify-center">
          <Illastration />
          <div className="hidden">
            <a href="https://storyset.com/people">
              People illustrations by Storyset
            </a>
          </div>
        </FadeIn>

        </div>
        
    
        

        <Link href={'/'} className="fixed cursor-none top-0 left-0 m-[0.7vw] shadow-md hover:shadow-lg transition-shadow rounded-sm duration-300 px-[0.8vw] py-[0.6vw] z-50 bg-white mix-blend-difference pointer-inner-none-2">
          <h1 className="text-[2vw] font-1 leading-none opacity-85 mix-blend-difference text-white">
            devNasim
          </h1>
          <p className="font-2 text-left w-full lowercase text-[0.7vw] leading-none mix-blend-difference text-white opacity-70">
            WEB DEVELOPER & <br /> SOFTWARE ENGINEER
          </p>
        </Link>

        

        
      </main>
    </>
  );
}
