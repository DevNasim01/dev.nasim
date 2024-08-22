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
      {isMobile ? <nav className="absolute top-7 text-white w-full flex justify-end pr-10 gap-5 text-base font-2">
        <div className="flex flex-col gap-y-0.5">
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
      </nav> : <nav className="flex w-1/2 absolute top-[30%] rotate-45 font-2 justify-between text-[1.1vw] lowercase tracking-wide text-[#D8D8D8]">
        <Link
          to="about"
          spy={true}
          smooth={true}
          duration={700}
          className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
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
          className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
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
          className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
        >
          <FadeIn rev>
          What i do
            
          </FadeIn>
        </Link>
        <Link
          to="project"
          spy={true}
          smooth={true}
          offset={0}
          duration={4500}
          className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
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
          className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
        >
          <FadeIn rev>
          Contact
            
          </FadeIn>
        </Link>
      </nav>}

      
    </>
  );
};

export default NavLinks;
