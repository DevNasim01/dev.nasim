"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LetterPullup from "./LetterPullup";
import WordPullup from "./wordPullup";

const ParallaxOverlap = () => {

  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });
  const sm = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const md = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const revmd = useTransform(scrollYProgress, [0.4, 1], [0, 100]);
  const lg = useTransform(scrollYProgress, [0.7, 1], [0,-350]);


  return (
    <>
      <section
        ref={container}
        className="section1 min-h-dvh bg-[#535852] py-56 relative gap-24 flex flex-col justify-center items-center"
      >
        <div className="w-3/4 flex h-[95vh]">
          <div className="h-full w-full flex justify-center items-center relative">
            <motion.div style={{y: md}} className="h-full w-full flex justify-center items-center">
            <img
              src="/img-3.jpg"
              alt="img"
              className="rounded-3xl h-[40%] w-1/2 object-cover pointer"
            />
            </motion.div>
          </div>

          <motion.div style={{y: revmd}} className="h-full w-full">
          <img
            src="/img-4.jpg"
            alt="img"
            className="rounded-3xl w-full pointer"
          />
          </motion.div>

          <div className="absolute bottom-[18rem] left-52 z-50">
            <motion.h1 style={{ y: md}} className="z-30">
               <LetterPullup words="INSPIRED BY" className="text-white font-bold text-[12.5vw] leading-none" stagger={0.02} />
              <LetterPullup words="NATURE" className="text-white font-bold text-[12.5vw] relative -top-5 left-20" stagger={0.02}/>
            </motion.h1>
          </div>
        </div>

        <motion.div style={{x: md}} className="w-[30%] text-white mt-32">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo consequatur deleniti ducimus hic saepe id, nostrum beatae fugit ea vitae molestias officia nesciunt voluptatem libero? Facere alias fuga atque voluptatibus.
        </motion.div>
      </section>

      <section className="section section2 h-dvh relative z-10 ">
        <motion.div className="h-full w-full rounded-t-3xl relative -top-10 bg-[#FFFFFF]" style={{y: lg}}>
          <div className="w-full flex justify-center flex-col items-center h-dvh text-center gap-8">
            <div>
            <LetterPullup words="FEATURED" className="font-bold text-[12vw]"/>
            <LetterPullup words="PROJECTS" className="font-bold text-[12vw] relative -top-10"/>
            </div>

            <div className="w-[40%]">
            <WordPullup text="Learn more about the projects we've successfully installed with our international network of specialized distributors.Lorem ipsum,  sint magnam nisi aliquam facilis nesciunt eveniet corporis quos, quia, optio quisquam aut dolores? Commodi."
            className="!text-center text-xl"
            centered
             />
            </div>

            <button className="px-6 py-2 rounded-md text-base bg-white">
              {" "}
              more ..
            </button>
          </div>

          <section className="w-full h-[140vh] relative rounded-t-3xl ">
            <section className="h-full w-full px-10 pt-10 pb-36 flex gap-7 box items-center">
              <div className="h-[80%] w-full rounded-3xl box1 pointer"></div>
              <div className="h-full w-full flex flex-col gap-7">
                <div className="h-full w-full rounded-3xl box2 pointer"></div>
                <div className="h-full w-full rounded-3xl box3 pointer"></div>
              </div>
            </section>

            <section className="h-full w-full absolute top-0 px-10 pt-10 pb-36 flex gap-7 items-center">
              <div className="h-full w-full bg-red-400 rounded-3xl"></div>
              <div className="h-full w-full flex flex-col gap-7">
                <div className="h-full w-full bg-transparent rounded-3xl"></div>
                <div className="h-full w-full bg-transparent rounded-3xl"></div>
              </div>
            </section>
          </section>

          <footer>
            <section className="h-[110dvh] w-full items-center bg-[#535852] rounded-t-3xl flex justify-center">
              <h1 className=" text-4xl text-white font-semibold">
                Footer coming soon...
              </h1>
            </section>
          </footer>
        </motion.div>
      </section>
    </>
  );
};
export default ParallaxOverlap;
