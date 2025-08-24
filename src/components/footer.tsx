"use client";

import { useTransform, useScroll, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Link as ScrollLink  } from "react-scroll";
import Link from "next/link";
import SocialLink from "./social-link";
import dynamic from "next/dynamic";

const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });
export default function Footer() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  // Define the transformations
  const width = useTransform(scrollYProgress, [0.8, 1], ["94.5%", "101%"]);
  const borderRadius = useTransform(
    scrollYProgress,
    [0.7, 1],
    ["2rem", "0rem"]
  );

  useEffect(() => {
  }, [borderRadius]);

  return (
    <footer className="flex justify-center items-center overflow-hidden">
      <motion.div
        ref={ref}
        className="footer-content h-svh items-center flex justify-center overflow-hidden relative"
        style={{
          width,
          borderRadius,
        }}
      >
        <div className="lg:w-[60%] w-[80%] h-full flex justify-end items-center flex-col">
          <div className="w-full h-[30%] lg:pt-[3.2vw] px-[2.2vw] font-2 flex flex-col justify-end gap-3 pb-4 lg:gap-0">
            <p className="lg:text-[1.7vw] md:text-[2.6vw] text-[4vw] font-semibold  lg:ml-[8vw] lg:leading-relaxed leading-none lg:text-nowrap">
              Ready to bring your vision to life?
            </p>
            <p className="lg:text-[1.2vw] md:text-[2.5vw] text-[2.8vw] leading-none lg:leading-normal">
              Let&apos;s start building something incredible together! Reach out to
              us today and let&apos;s kickstart your next project into high gear.
            </p>
          </div>
          <div className="bg-[#212321] h-full w-full rounded-tl-3xl flex justify-end lg:items-end items-center pointer-org">
            <div className="px-[1.7vw] py-[7vw] lg:pb-[5.8vw] text-white mb-[7vw] border-r h-fit flex flex-col items-end">
              <FadeIn>
              <h2 className="lg:text-[7vw] text-[12vw] font-1 leading-none opacity-85">
                devNasim
              </h2>
              </FadeIn>
              <FadeIn y={false} rev className="font-2 text-right w-[80%] lg:w-full lowercase lg:text-[1.2vw] text-[2.8vw] leading-none">
                WEB DEVELOPER & SOFTWARE ENGINEER
              </FadeIn>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#212321] h-full rounded-tl-3xl pointer-org flex gap-[2.5vw] pl-[5vw] items-start pb-[12vw] lg:text-[1.4vw] md:text-[3.2vw] text-[4vw] flex-col">
          <div className="h-[30%]"> </div>
          <div className="h-full flex flex-col justify-center lg:flex-row lg:items-end">
          <div className=" lg:p-[2vw] p-[4vw] lg:gap-[1.2vw] gap-[2vw] font-2 text-white flex flex-col">
            <ScrollLink
              to="top"
              spy={true}
              smooth={true}
              duration={5000}
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              Back to top
            </FadeIn>
            </ScrollLink>
            <ScrollLink
              to="about"
              spy={true}
              smooth={true}
              duration={4500}
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              About
            </FadeIn>
            </ScrollLink>
            <ScrollLink
              to="what-i-do"
              spy={true}
              smooth={true}
              duration={3200}
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              What i do
            </FadeIn>
            </ScrollLink>
          </div>
          <div className=" lg:p-[2vw] p-[4vw] lg:gap-[1.2vw] gap-[2vw] font-2 text-white flex flex-col">
            <ScrollLink
              to="project"
              spy={true}
              smooth={true}
              offset={20}
              duration={1000}
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              Project
            </FadeIn>
            </ScrollLink>
            <ScrollLink
              to="contact"
              spy={true}
              smooth={true}
              duration={700}
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              Contact
            </FadeIn>
            </ScrollLink>
            <ScrollLink
              to="detication"
              spy={true}
              smooth={true}
              duration={1500}
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              Detication
            </FadeIn>
            </ScrollLink>
          </div>
          <div className="lg:p-[2vw] p-[4vw] lg:gap-[1.2vw] gap-[1.5vw] font-2 text-white flex flex-col">
            <Link
              target="_blank"
              href="https://www.termsfeed.com/live/77520890-966b-435b-a2a4-fc31ec31788b"
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              Privacy Policy
            </FadeIn>
            </Link>
            <Link
             target="_blank"
              href="https://www.termsfeed.com/live/d78acd19-159c-49bc-96c2-cd2359ebf098"
              className="pointer-inner-none-2 lg:hover:drop-shadow-lg cursor-none hover:opacity-100 lg:hover:scale-110 transition-all duration-300 opacity-80"
            > <FadeIn>
              Terms and Conditions
            </FadeIn>
            </Link>
          </div>
          </div>
        </div>

        <div className="w-[90%] lg:w-[80%] border-t absolute bottom-[7vw] flex pl-1 lg:pl-[5vw] lg:pr-[8vw] text-white lg:pt-[0.5vw] pt-[2vw] items-center justify-between z-0 pointer-org">
          <SocialLink />
          <div className="opacity-80 hover:opacity-100 100 transition-opacity duration-300 flex gap-2 items-center font-2 lg:text-[1.2vw] text-[2.8vw]">
            <span className="border-r px-2 flex gap-2 items-center">
              <i className="fa-regular fa-copyright"></i>devNasim {new Date().getFullYear()}
            </span>
            All rights reserved.
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

// map, personal location --------------------

/* <div className='w-[70%] h-full pointer-none relative'>
        <div className='in-shadow absolute top-0 left-0 h-full w-full z-20' />
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29363.9574209194!2d88.26208074743613!3d23.078980564560144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8f22c52312f91%3A0x33c46572a7c77f96!2sPandua%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1722517780792!5m2!1sen!2sin" width="100%" height="100%" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className='opacity-95'></iframe>
        </div> */
