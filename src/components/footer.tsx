"use client";

import { useTransform, useScroll, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Link } from "react-scroll";
import SocialLink from "./social-link";
export default function Footer() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  // Define the transformations
  const width = useTransform(scrollYProgress, [0.8, 1], ["94.5%", "100.5%"]);
  const borderRadius = useTransform(
    scrollYProgress,
    [0.7, 1],
    ["2rem", "0rem"]
  );

  useEffect(() => {
    // Subscribe to changes in borderRadius
    const unsubscribe = borderRadius.onChange((value) => {
      console.log(value);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [borderRadius]);

  return (
    <footer className="flex justify-center items-center overflow-hidden">
      <motion.div
        ref={ref}
        className="footer-content h-dvh items-center flex justify-center overflow-hidden relative"
        style={{
          width,
          borderRadius,
        }}
      >
        <div className="w-[60%] h-full flex justify-end items-center flex-col">
          <div className="w-full h-[30%] p-[2vw] font-2">
            <p className="text-[2vw] font-semibold">
              Ready to bring your vision to life?
            </p>
            <p className="text-[1vw] mt-2">
              Let&apos;s start building something incredible together! Reach out to
              us today and let&apos;s kickstart your next project into high gear.
            </p>
          </div>
          <div className="bg-[#212321] h-full w-full rounded-tl-3xl flex justify-end items-end pointer-org">
            <div className="px-[1.7vw] pb-[5.8vw] text-white mb-[7vw] border-r h-fit">
              <h2 className="text-[7vw] font-1 leading-none opacity-85">
                devNasim
              </h2>
              <p className="font-2 text-right w-full lowercase text-[1.2vw] leading-none">
                WEB DEVELOPER & SOFTWARE ENGINEER
              </p>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#212321] h-full rounded-tl-3xl pointer-org flex gap-[2.5vw] pl-[5vw] items-end pb-[12vw] text-[1.4vw]">
          <div className=" p-[1vw] gap-[1.2vw] font-2 text-white flex flex-col">
            <Link
              to="top"
              spy={true}
              smooth={true}
              offset={0}
              duration={4000}
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              Back to top
            </Link>
            <Link
              to="about"
              spy={true}
              smooth={true}
              offset={50}
              duration={3500}
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              About
            </Link>
            <Link
              to="what-i-do"
              spy={true}
              smooth={true}
              offset={0}
              duration={3000}
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              What i do
            </Link>
          </div>
          <div className=" p-[1vw] gap-[1.2vw] font-2 text-white flex flex-col opacity-80">
            <Link
              to="project"
              spy={true}
              smooth={true}
              offset={50}
              duration={1000}
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              Project
            </Link>
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={0}
              duration={500}
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              Contact
            </Link>
            <Link
              to="detication"
              spy={true}
              smooth={true}
              offset={0}
              duration={1500}
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              Detication
            </Link>
          </div>
          <div className=" p-[1vw] gap-[1.2vw] font-2 text-white flex flex-col opacity-80">
            <Link
              to=""
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              Privacy Policy
            </Link>
            <Link
              to=""
              className="pointer-inner-none-2 hover:drop-shadow-lg cursor-none hover:opacity-100 hover:scale-110 transition-all duration-300 opacity-80"
            >
              Terms and <br /> Conditions
            </Link>
          </div>
        </div>

        <div className="w-[80%] border-t absolute bottom-[7vw] flex pl-[5vw] pr-[8vw] text-white pt-[0.5vw] items-center justify-between z-0 pointer-org">
          <SocialLink />
          <div className="opacity-70 hover:opacity-100 transition-opacity duration-300 flex gap-2 items-center font-2 text-[1.2vw]">
            <span className="border-r px-2 flex gap-2 items-center">
              <i className="fa-regular fa-copyright"></i>devNasim 2024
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
