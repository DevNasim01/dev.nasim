"use client";

import React from "react";
import { Link } from "react-scroll";
import dynamic from "next/dynamic";
import useIsMobile from "@/hooks/useIsMobile";

const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });

const menuItems = [
  { id: "about", label: "About", duration: 700, offset: 0 },
  { id: "skills", label: "Skills", duration: 1000, offset: 0 },
  { id: "what-i-do", label: "What i do", duration: 1700, offset: 0 },
  { id: "project", label: "Project", duration: 4500, offset: 50 },
  { id: "contact", label: "Contact", duration: 4500, offset: -10 },
];

const NavLinks = () => {
  const isMobile = useIsMobile();

  const renderLinks = (items: typeof menuItems) =>
    items.map((item) => (
      <Link
        key={item.id}
        to={item.id}
        spy={true}
        smooth={true}
        duration={item.duration}
        offset={item.offset}
        className={`transition-all duration-300 hover:scale-125 cursor-none ${
          isMobile ? "hover:text-white" : "hover:text-zinc-950 pointer-inner-none-2"
        }`}
      >
        <FadeIn rev>{item.label}</FadeIn>
      </Link>
    ));

  return (
    <nav
      className={`absolute top-7 md:top-10 w-full flex ${
        isMobile
          ? "justify-end pr-10 md:pr-14 gap-5 md:gap-10 text-base md:text-3xl font-2 text-white"
          : "justify-end pr-[2.5vw] gap-[2.5vw] text-[1.2vw] font-2 font-bold text-zinc-700 top-5"
      }`}
    >
      {isMobile ? (
        <div className="flex flex-col gap-y-0.5 md:gap-y-4">{renderLinks(menuItems)}</div>
      ) : (
        <>
          <div className="flex flex-col gap-y-[1vw]">{renderLinks(menuItems.slice(0, 2))}</div>
          <div className="flex flex-col gap-y-[1vw]">{renderLinks(menuItems.slice(2, 4))}</div>
          {renderLinks([menuItems[4]])}
        </>
      )}
    </nav>
  );
};

export default NavLinks;
