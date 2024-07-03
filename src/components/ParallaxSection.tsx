"use client";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import Image from "next/image";

const ParallaxOverlap = () => {
  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Animation for section1 (parallax effect)
    gsap.to(".section1", {
      yPercent: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".section1",
        start: "top top",
        end: "bottom top",
        scrub: true,
        immediateRender: true,
      },
    });
    // Animation for section2 (overlap effect)
    gsap.to(".section2", {
      yPercent: -100,
      ease: "none",
      scrollTrigger: {
        trigger: ".section2",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        // markers: true,
        immediateRender: true,
      },
    });

    gsap.to(".img1", {
      yPercent: -130,
      ease: "none",
      scrollTrigger: {
        trigger: ".section1",
        start: "center bottom",
        end: "bottom top",
        scrub: true,
        // markers: true,
        immediateRender: true,
      },
    });

    gsap.to(".img2", {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: ".section1",
        start: "center bottom",
        end: "bottom top",
        scrub: true,
        // markers: true,
        immediateRender: true,
      },
    });

    // gsap.to([".box1","box2","box3"], {
    //   yPercent: 40,
    //   ease: "none",
    //   scrollTrigger: {
    //     trigger: ".box",
    //     start: "top bottom",
    //     end: "bottom top",
    //     scrub: true,
    //     markers: true,
    //     immediateRender: true,
    //   },
    // });
  }, []);

  return (
    <>
      <section className="section1 min-h-dvh bg-[#535852] py-56 relative gap-24 flex flex-col justify-center items-center">
        <div className="w-3/4 flex h-[95vh]">
          <div className="h-full w-full flex justify-center items-center relative">
            <Image
              src="/img-3.jpg"
              width={300}
              height={100}
              alt="img"
              className="rounded-3xl h-[40%] object-cover img1"
            />
          </div>

          <Image
            src="/img-4.jpg"
            width={450}
            height={100}
            alt="img"
            className="rounded-3xl w-full img2 -z-10"
          />

          <div className="absolute bottom-[23rem] left-28">
            <h1 className="text-white font-bold text-9xl">
              INSPIRED BY <br />
              NATURE
            </h1>
          </div>
        </div>

        <div className="w-[30%] text-white">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta quod
          earum voluptates eligendi illo quisquam neque corrupti laboriosam,
          voluptate adipisci voluptas suscipit minus ipsa voluptatem, dolores
          veritatis quis perspiciatis! Neque.
        </div>
      </section>

      <section className="section section2 h-dvh relative z-10 bg-[#FFFFFF]">
        <div className="h-full w-full rounded-3xl relative -top-10 bg-[#FFFFFF]">
          <div className="w-full flex justify-center flex-col items-center h-dvh text-center gap-8">
            <h1 className="text-8xl">
              FEATURED <br />
              PROJECTS
            </h1>

            <p className="w-[30%] text-xl">
              Learn more about the projects we&apos;ve successfully installed with
              our international network of specialized distributors.
            </p>

            <button className="px-6 py-2 rounded-md text-base bg-white">
              {" "}
              more ..
            </button>
          </div>

          <section className="w-full h-[140vh] relative rounded-t-3xl ">
            <section className="h-full w-full px-10 pt-10 pb-36 flex gap-7 z-10 box">
            <div className="h-full w-full rounded-3xl box1"></div>
            <div className="h-full w-full flex flex-col gap-7">
              <div className="h-full w-full rounded-3xl box2"></div>
              <div className="h-full w-full rounded-3xl box3"></div>
            </div>
            </section>

            <section className="h-full w-full absolute top-0 px-10 pt-10 pb-36 flex gap-7">
            <div className="h-full w-full bg-transparent rounded-3xl"></div>
            <div className="h-full w-full flex flex-col gap-7">
              <div className="h-full w-full bg-transparent rounded-3xl"></div>
              <div className="h-full w-full bg-transparent rounded-3xl"></div>
            </div>
            </section>
            
          </section>


          <footer>
            <section className="h-[110dvh] w-full items-center bg-[#535852] rounded-t-3xl flex justify-center">
                    <h1 className="font-mono text-4xl text-white font-semibold">Footer coming soon...</h1>
            </section>
          </footer>
        </div>
      </section>
    </>
  );
};
export default ParallaxOverlap;
