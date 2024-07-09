"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import styles from "./screen.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Scene() {
  const component = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let panels = gsap.utils.toArray<HTMLElement>(`.${styles.panel}`);
      let pauseRatio = 0.1;
      let snapPauseRatio = pauseRatio / (pauseRatio * 2 + 1);
      let snapPanelRatio = 1 / (panels.length - 1) / (pauseRatio * 2 + 1);
      let snapValues = panels.map(
        (_, i) => snapPauseRatio + i * snapPanelRatio
      );
      snapValues.unshift(0);
      snapValues.push(1);

      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: slider.current!,
          pin: true,
          scrub: 1.2,
          snap: {
            snapTo: snapValues,
            duration: { min: 0.2, max: 0.5 }, // Adjust duration for smoother snapping
            ease: "power1.inOut",
          },
          start: "top top",
          end: () => "+=" + slider.current!.offsetWidth,
        },
      });

      tl.to(
        panels,
        {
          xPercent: -100 * (panels.length - 1),
          duration: 1,
          ease: "none",
        },
        pauseRatio
      );

      tl.to({}, { duration: pauseRatio });

      panels.forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          containerAnimation: tl,
          start: "left center",
          end: "right center",
          onLeave: () => {
            if (i === 1) {
              // Change background color when leaving the second panel (index 1)
              gsap.to(slider.current, {
                backgroundColor: "#6B99CD",
                duration: 0.5,
                ease: "ease",
              });

              gsap.to(slider.current!.querySelectorAll(".heading"), {
                color: "#90B3DA",
                duration: 0.5,
                ease: "ease",
              });
            }
          },
          onEnterBack: () => {
            if (i === 1) {
              // Change background color when re-entering the second panel from the right
              gsap.to(slider.current, {
                backgroundColor: "#7A7D79",
                duration: 0.5,
                ease: "ease",
              });

              gsap.to(slider.current!.querySelectorAll(".heading"), {
                color: "#9B9E9B",
                duration: 0.5,
                ease: "ease",
              });
            }
          },
        });
      });
    }, component);

    return () => ctx.revert();
  }, []);

  return (
    <div className="App" ref={component}>
      <div ref={slider} className={`${styles.container} bg-[#7A7D79] relative`}>
        <div className={`${styles.panel}`}>
          <section className="h-dvh flex justify-center items-center w-screen ">
            <div>
              <h1 className="text-8xl uppercase text-[#9B9E9B] pb-4 heading">
                building modern <br /> websites
              </h1>
              <h1 className="text-6xl uppercase text-[#212321]">
                with latest technology
              </h1>
            </div>
          </section>
        </div>
        <div className={`${styles.panel} min-w-[100vw] flex gap-20`}>
          <CardContainer className="inter-var">
            <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-10 border  ">
              <CardItem
                translateZ="50"
                className="text-2xl font-bold text-neutral-600 dark:text-white"
              >
                Make things float in air
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                Hover over this card to unleash the power of CSS perspective
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Architecto est libero aut ipsa, eveniet delectus minus autem
                cumque dolorem, excepturi repellat fugit. Nihil alias voluptatum
                quia quasi eveniet repellendus harum.
              </CardItem>
              <CardItem translateZ="100" className="w-full mt-6">
                <Image
                  src="/web_1.jpg"
                  height="1000"
                  width="1000"
                  className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  alt="thumbnail"
                />
              </CardItem>
            </CardBody>
          </CardContainer>

          <CardContainer className="inter-var">
            <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-10 border  ">
              <CardItem
                translateZ="50"
                className="text-2xl font-bold text-neutral-600 dark:text-white"
              >
                Make things float in air
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                Hover over this card to unleash the power of CSS perspective
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Architecto est libero aut ipsa, eveniet delectus minus autem
                cumque dolorem, excepturi repellat fugit. Nihil alias voluptatum
                quia quasi eveniet repellendus harum.
              </CardItem>
              <CardItem translateZ="100" className="w-full mt-6">
                <Image
                  src="/web_1.jpg"
                  height="1000"
                  width="1000"
                  className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  alt="thumbnail"
                />
              </CardItem>
            </CardBody>
          </CardContainer>
        </div>

        <div className={`${styles.panel}  min-w-[100vw]`}>
          <div>
            <h1 className="text-8xl uppercase text-[#9B9E9B] pb-4 heading">
              Creating cool <br /> websites
            </h1>
            <p className="text-6xl uppercase text-[#212321]">
              with leatest Animations
            </p>
          </div>
        </div>

        <div className={`${styles.panel}  min-w-[100vw] gap-24`}>
          <CardContainer className="inter-var">
            <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-10 border  ">
              <CardItem
                translateZ="50"
                className="text-2xl font-bold text-neutral-600 dark:text-white"
              >
                Make things float in air
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                Hover over this card to unleash the power of CSS perspective
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Architecto est libero aut ipsa, eveniet delectus minus autem
                cumque dolorem, excepturi repellat fugit. Nihil alias voluptatum
                quia quasi eveniet repellendus harum.
              </CardItem>
              <CardItem translateZ="100" className="w-full mt-6">
                <Image
                  src="/web_1.jpg"
                  height="1000"
                  width="1000"
                  className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  alt="thumbnail"
                />
              </CardItem>
            </CardBody>
          </CardContainer>

          <CardContainer className="inter-var">
            <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-10 border  ">
              <CardItem
                translateZ="50"
                className="text-2xl font-bold text-neutral-600 dark:text-white"
              >
                Make things float in air
              </CardItem>
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-500 text-sm max-w-sm mt-4 dark:text-neutral-300"
              >
                Hover over this card to unleash the power of CSS perspective
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Architecto est libero aut ipsa, eveniet delectus minus autem
                cumque dolorem, excepturi repellat fugit. Nihil alias voluptatum
                quia quasi eveniet repellendus harum.
              </CardItem>
              <CardItem translateZ="100" className="w-full mt-6">
                <Image
                  src="/web_1.jpg"
                  height="1000"
                  width="1000"
                  className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  alt="thumbnail"
                />
              </CardItem>
            </CardBody>
          </CardContainer>
        </div>
      </div>
    </div>
  );
}
