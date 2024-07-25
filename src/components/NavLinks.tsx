"use client";

import React from "react";
import { Link } from "react-scroll";

const NavLinks = () => {
  return (
    <nav className="w-1/2 absolute top-[30%] rotate-45 flex font-2 justify-between text-[1.1vw] lowercase tracking-wide text-[#D8D8D8]">
      <Link
        to="about"
        spy={true}
        smooth={true}
        offset={50}
        duration={500}
        className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125"
      >
        About
      </Link>
      <Link
        to="skills"
        spy={true}
        smooth={true}
        offset={50}
        duration={700}
        className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
      >
        Skills
      </Link>
      <Link
        to="what-i-do"
        spy={true}
        smooth={true}
        offset={0}
        duration={1200}
        className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
      >
        What i do
      </Link>
      <Link
        to="project"
        spy={true}
        smooth={true}
        offset={50}
        duration={2700}
        className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
      >
        Project
      </Link>
      <Link
        to="contact"
        spy={true}
        smooth={true}
        offset={0}
        duration={3500}
        className="pointer-inner-none-2 hover:text-white transition-all duration-300 hover:scale-125 cursor-none"
      >
        Contact
      </Link>
    </nav>
  );
};

export default NavLinks;
