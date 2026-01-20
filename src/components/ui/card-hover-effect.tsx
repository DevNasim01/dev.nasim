"use client";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Button from "../button";
import AnimatedLine from "../AnimatedLine";
import useIsMobile from "@/hooks/useIsMobile";
import FadeIn from "../fade-in";

export const projects = [
  {
    title: "Jobsy",
    description:
      "A full-stack platform for posting and finding jobs with advanced filtering functionality. Built a custom back-end using query strings for client-server communication. Features include user authentication, job posting, management, and search capabilities",
    link: "https://jobsy-mauve.vercel.app",
    github: "https://github.com/DevNasim01/Jobsy.git",
  },
  {
  title: "BuzzIQ",
  description:
    "BuzzIQ: A full-stack quiz application built with React, Express.js, and MongoDB. It enables timed, subject-wise assessments with secure authentication, instant visual feedback, performance analytics, and digital certificate generation.",
  link: "https://buzz-iq.vercel.app/",
  github: "https://github.com/solanki03/BuzzIQ.git",
},
  {
    title: "Colors",
    description:
      "A color palette generator application allows you to create different and wonderful colors for your projects. Easily obtain hex codes for every color generated. Perfect for designers and developers looking to enhance their applications with beautiful and cohesive color schemes.",
    link: "https://colors-ten-beta.vercel.app/",
    github: "https://github.com/DevNasim01/Colors.git",
  },
];

export const HoverEffect = ({ className }: { className?: string }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "flex py-10 h-full w-full px-[3vw] flex-col lg:flex-row",
        className
      )}
    >
      {projects.map((project, index) => (
        <div
          key={project.title}
          className="relative group block p-2 md:p-3 lg:p-2 h-full w-full"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === index && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-[#273B52] dark:bg-slate-800/[0.8] block rounded-lg md:rounded-3xl lg:rounded-2xl transform-gpu will-change-transform"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.15 } }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <Card project={project}>
            <CardTitle>{project.title}</CardTitle>
            <CardDescription>{project.description}</CardDescription>
          </Card>
        </div>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
  project,
}: {
  className?: string;
  children: React.ReactNode;
  project: (typeof projects)[0];
}) => {
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const isMobile = useIsMobile();
  return (
    <div
      className={cn(
        "rounded-lg transform-gpu will-change-transform md:rounded-3xl lg:rounded-2xl h-full w-full p-[5vw] lg:p-[2vw] overflow-hidden border-2 border-[#273B52] hover:border-[#F5F5F5] relative z-20 group transition-colors duration-150",
        className
      )}
    >
      <div className="flex w-full p-[5vw] lg:p-[2vw] justify-end gap-[1vw] h-full items-end group absolute top-0 left-0 z-40 pointer-white">
        <Button
          text="Live link"
          className="group-hover:text-[#273B52] group-hover:border-[#F5F5F5] bg-transparent"
          innerDiv="bg-[#F5F5F5]"
          duration={0.8}
          parent
          href={project.link}
        />
        <Button
          text="Github"
          className={`group-hover:border-[#F5F5F5] pointer-none ${
            isButtonHovered ? "text-[#273B52]" : "group-hover:text-white"
          }`}
          innerDiv="bg-[#F5F5F5]"
          setIsButtonHovered={setIsButtonHovered}
          href={project.github}
        />
      </div>
      <div className="relative z-30 flex flex-col h-full w-full gap-[2vw] lg:gap-[2vw] md:gap-[3vw]">
        {children}
      </div>
      {isMobile && (
        <div className="flex w-full lg:p-4 mt-4 justify-end gap-[1vw] h-full items-end top-0 left-0 z-40">
          <Button
            text="Live link"
            className="bg-transparent"
            innerDiv="bg-[#F5F5F5]"
            duration={0.8}
            parent
            href={project.link}
          />
          <Button
            text="Github"
            className={`group-hover:border-[#F5F5F5] pointer-none ${
              isButtonHovered ? "text-[#273B52]" : "group-hover:text-white"
            }`}
            innerDiv="bg-[#F5F5F5]"
            setIsButtonHovered={setIsButtonHovered}
            href={project.github}
          />
        </div>
      )}
    </div>
  );
};

export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4
      className={cn(
        "text-[#273B52] font-bold text-[9.5vw] lg:text-[4vw] w-[70%] leading-tight font-1 group-hover:text-[#F5F5F5] transition-colors duration-150",
        className
      )}
    >
      <FadeIn y={false}>{children}</FadeIn>
      <AnimatedLine padding={false} color="#273B52" />
    </h4>
  );
};

export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "text-zinc-500 font-semibold group-hover:text-[#F5F5F5] tracking-wide leading-relaxed text-[3.4vw] lg:text-[1.25vw] !h-full font-2 transition-colors duration-150",
        className
      )}
    >
      <FadeIn>
      {children}
      </FadeIn>
    </div>
  );
};
