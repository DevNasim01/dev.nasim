"use client"
import React from "react";
import { Link } from "react-scroll";

const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });
import useIsMobile from "@/hooks/useIsMobile";
import dynamic from "next/dynamic";

const NavLinks = () => {
  const isMobile = useIsMobile();
  return (
    <>
      {isMobile ? <nav className="absolute top-7 md:top-10 text-white w-full flex justify-end pr-10 md:pr-14 gap-5 md:gap-10 text-base md:text-3xl font-2">
        <div className="flex flex-col gap-y-0.5 md:gap-y-4">
          <Link
            to="about"
            spy={true}
            smooth={true}
            duration={700}
            className="hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
          >
            <FadeIn rev>
            About
              
            </FadeIn>
          </Link>
          <Link
            to="skills"
            spy={true}
            smooth={true}
            duration={1000}
            className="hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
          >
            <FadeIn rev>
            Skills
              
            </FadeIn>
          </Link>
          <Link
            to="what-i-do"
            spy={true}
            smooth={true}
            duration={1700}
            className="hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
          >
            <FadeIn rev>
            What i do
              
            </FadeIn>
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            to="project"
            spy={true}
            smooth={true}
            offset={50}
            duration={4500}
            className="hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
          >
            <FadeIn rev>
            Project
              
            </FadeIn>
          </Link>
          <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-10}
            duration={4500}
            className="hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
          >
            <FadeIn rev>
            Contact
              
            </FadeIn>
          </Link>
        </div>
      </nav> : <nav className="absolute top-5 text-zinc-700 w-full flex justify-end pr-[2.5vw] gap-[2.5vw] text-[1.2vw] font-2 font-bold">
        <div className="flex flex-col gap-y-[1vw]">
          <Link
            to="about"
            spy={true}
            smooth={true}
            duration={700}
            className="hover:text-zinc-950 transition-all duration-300 hover:scale-125 cursor-none pointer-inner-none-2"
          >
            <FadeIn rev className="">
            About
              
            </FadeIn>
          </Link>
          <Link
            to="skills"
            spy={true}
            smooth={true}
            duration={1000}
            className="hover:text-zinc-950 transition-all duration-300 hover:scale-125 cursor-none pointer-inner-none-2"
          >
            <FadeIn rev className="">
            Skills
              
            </FadeIn>
          </Link>
          
        </div>
        <div className="flex flex-col gap-y-[1vw]">
        <Link
            to="what-i-do"
            spy={true}
            smooth={true}
            duration={1700}
            className="hover:text-zinc-950 transition-all duration-300 hover:scale-125 cursor-none pointer-inner-none-2"
          >
            <FadeIn rev className="">
            What i do
              
            </FadeIn>
          </Link>

          <Link
            to="project"
            spy={true}
            smooth={true}
            offset={50}
            duration={4500}
            className="hover:text-zinc-950 transition-all duration-300 hover:scale-125 cursor-none pointer-inner-none-2"
          >
            <FadeIn rev className="">
            Project
              
            </FadeIn>
          </Link>
          
        </div>

        <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-10}
            duration={4500}
            className="hover:text-zinc-950 transition-all duration-300 hover:scale-125 cursor-none pointer-inner-none-2"
          >
            <FadeIn rev className="">
            Contact
              
            </FadeIn>
          </Link>
      </nav>}

      
    </>
  );
};

export default NavLinks;
