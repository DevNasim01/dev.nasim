import Link from "next/link";
import React from "react";
import Illastration from "./illastration";
import NavLinks from "./NavLinks";
import { TextUpParallex } from "./text-up-parallex";
import dynamic from "next/dynamic";

const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });

const MobileLandingPage = () => {
  return (
    <div id="top" className="h-svh w-full relative">
    <NavLinks />
      <Link
        href={"/"}
        className="fixed cursor-none top-3 md:top-5 left-3 md:left-5 shadow-md hover:shadow-lg transition-shadow rounded-sm duration-300 px-[1.5vw] py-[2vw] z-40 bg-white mix-blend-difference"
      >
        <h2 className="text-[5vw] font-1 leading-none opacity-85 mix-blend-difference text-white">
          devNasim
        </h2>
        <p className="font-2 text-left w-full lowercase text-[1.5vw] leading-none mix-blend-difference text-white opacity-70">
          WEB DEVELOPER & <br /> SOFTWARE ENGINEER
        </p>
      </Link>

        <div className="h-[60%] w-full bg-[#273B52] flex items-center px-7 md:px-20" style={{borderRadius: "0% 100% 100% 0% / 100% 0% 100% 0% "}}>
        <div className="w-fit relative -top-5">
          <FadeIn y={false}>
          <p className="text-[5vw] md:text-[4vw] font-2 font-semibold text-[#F7FCFE] leading-snug tracking-tighte lowercase">
            Hey there,
          </p>
          </FadeIn>
          <FadeIn delay={0.2} y={false}>
          <h1 className="text-[14vw] md:text-[10vw] font-1 text-[#F7FCFE] leading-none flex items-start gap-2 ml-[2vw] opacity-90">
            <span className="font-2 text-[5vw] mt-[1vw] text-[#D8D8D8]">
              I&apos;m
            </span>
            Sk Nasim Ali
          </h1>
          </FadeIn>
          
          <FadeIn y={false} delay={0.2}>
          <div className="flex font-2 gap-3 text-slate-200 ml-[4vw] text-[4vw] mt-[1vw]">
            into-
            <div className="flex flex-col">
              <FadeIn delay={0.4}>animation</FadeIn>
              <FadeIn delay={0.4}>MERN stack</FadeIn>
            </div>
            <div className="flex flex-col">
              <FadeIn delay={0.4}>java</FadeIn>
              <FadeIn delay={0.4}>python</FadeIn>
            </div>
          </div>
          </FadeIn>
        </div>

        
        </div>
        

        
      <div className="absolute bottom-0 left-0 w-full flex flex-col justify-center items-center">
      <div className="text-[9vw] md:text-[8.2vw] font-1 flex flex-col items-end w-full leading-none uppercase text-[#D8D8D8] mix-blend-difference px-1">
          <span>Turning Ideas</span>
          <span>into</span>
          <span>Interactive Realities</span>
        </div>
      <TextUpParallex
            text=". web Dev"
            default_velocity={3}
            className="bg-[#F7FCFE] border-y-2 border-black will-change-transform text-5xl md:text-6xl my-0.5 md:my-1"
          />
        <Illastration />
        
        </div>
      <div className="absolute bottom-0 left-0 -z-10 w-full">
      
      </div>
    </div>
  );
};

export default MobileLandingPage;
