"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import React from "react";
import Button from "./button";
import useIsMobile from "@/hooks/useIsMobile";
import dynamic from "next/dynamic";
import Image from "next/image";

const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });
const LetterPullup = dynamic(() => import("./LetterPullup"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll() {
  const section = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const xPercent = isMobile ? -82 : -75;

  // Use useGSAP for automatic cleanup
  useGSAP(() => {
    const timer = setTimeout(() => {
      if (section.current) {
        const scrollWidth = section.current.scrollWidth - window.innerWidth;

        if (scrollWidth > 0) {
          gsap.fromTo(
            section.current,
            { xPercent: 0 },
            {
              xPercent,
              duration: 2,
              ease: "none",
              scrollTrigger: {
                trigger: section.current,
                pin: true,
                scrub: isMobile ? 0.8 : 1.4, // faster and smoother on mobile
                start: "top top",
                end: `+=${scrollWidth}`,
              },
            }
          );
        }
      }
    }, 2500);

    // Cleanup the timeout automatically
    return () => clearTimeout(timer);
  }, [xPercent]);

const techCards = [
  {
    title: "React.js",
    description:
      "React.js is a JavaScript library for building user interfaces, especially single-page applications. Developed by Facebook. it allows developers to create reusable components, making web applications more dynamic and performant.",
    link: "https://react.dev/",
  },
  {
    title: "Next.js",
    description:
      "Next.js is a React framework for building server-rendered and static web applications. It offers features like server-side rendering, and API routes, enhancing performance and SEO.",
    link: "https://nextjs.org/",
  },
];

const animationCards = [
  {
    title: "gsap",
    description:
      "GSAP (GreenSock Animation Platform) is a JavaScript library for high-performance animations, supporting various effects like tweens and timelines.",
    link: "https://gsap.com/",
  },
  {
    title: "Framer Motion",
    description:
      "Framer Motion is a React library for creating animations and interactions. It offers a simple API for smooth animations.",
    link: "https://www.framer.com/motion/",
  },
];

  return (
    <main id="what-i-do" className="overflow-x-hidden bg-[#212321]">
      <div
        ref={section}
        className="min-w-[600vw] pointer-org lg:min-w-[400vw] h-svh bg-[#212321] relative flex justify-around transform-gpu will-change-transform"
      >
        {/* === First Section === */}
        <section className="min-w-[100vw] h-full flex flex-col justify-center items-center">
          <div className="flex flex-col items-center justify-center">
            {isMobile ? (
              <>
                <FadeIn className="w-full text-center text-[12vw] uppercase text-[#9B9E9B] font-1 leading-none">
                  building websites
                </FadeIn>
                <FadeIn className="w-full text-center text-[12vw] uppercase text-[#fe5c2fcf] font-1 opacity-70 tracking-normal relative -top-1 leading-none">
                  with latest technology
                </FadeIn>
              </>
            ) : (
              <>
                <LetterPullup
                  words="building websites"
                  className="text-[10vw] uppercase text-[#9B9E9B]"
                />
                <LetterPullup
                  words="with latest technology"
                  className="text-[10vw] uppercase text-[#fe5c2fcf] opacity-70 tracking-normal relative -top-5"
                />
              </>
            )}
          </div>
        </section>

        <section
          className={` h-full flex justify-center items-center gap-10 lg:gap-20 w-full px-5 lg:px-0`}
        >
          <div className="bg-[#535852] lg:h-[75%] h-[64%] w-full lg:w-[40%] rounded-xl  md:rounded-3xl drop-shadow-xl lg:p-10 pt-[10vw] md:pt-[7vw] md:pr-[7vw] pr-[10vw] flex flex-col items-end relative con-1 pointer-inner-none overflow-hidden group">
            <h4 className="lg:text-[6vw] md:text-[12vw] text-[14vw] font-1 leading-none text-[#212321]">
              {techCards[0].title}
            </h4>
            <p className="lg:w-[80%] w-[90%] font-2 text-right pt-1 text-[4vw] md:text-[3.6vw] lg:text-[1.5vw] text-[#DDDDDD] font-medium leading-snug">
              {techCards[0].description}
            </p>
            <Button
              text="Learn more"
              className="mt-4 md:mt-6 lg:mt-3 border-[#DDDDDD] p-2 md:py-4 md:px-8  text-[#DDDDDD] group-hover:text-[#212321] group-hover:border-[#9B9E9B] text-[3.7vw] md:text-[3.5vw]"
              innerDiv="bg-[#DDDDDD]"
              parent
              href={techCards[0].link}
            />
            <div className="absolute bottom-[1%] -left-[2%] lg:left-[2%] lg:w-[40%] w-[65%] md:w-1/2 px-2 -z-10">
              <svg
                className="transition-all -z-10 duration-500"
                width="100%"
                height="100%"
                viewBox="0 -14 256 256"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid"
              >
                <g>
                  <path
                    d="M210.483381,73.8236374 C207.827698,72.9095503 205.075867,72.0446761 202.24247,71.2267368 C202.708172,69.3261098 203.135596,67.4500894 203.515631,65.6059664 C209.753843,35.3248922 205.675082,10.9302478 191.747328,2.89849283 C178.392359,-4.80289661 156.551327,3.22703567 134.492936,22.4237776 C132.371761,24.2697233 130.244662,26.2241201 128.118477,28.2723861 C126.701777,26.917204 125.287358,25.6075897 123.876584,24.3549348 C100.758745,3.82852863 77.5866802,-4.82157937 63.6725966,3.23341515 C50.3303869,10.9571328 46.3792156,33.8904224 51.9945178,62.5880206 C52.5367729,65.3599011 53.1706189,68.1905639 53.8873982,71.068617 C50.6078941,71.9995641 47.4418534,72.9920277 44.4125156,74.0478303 C17.3093297,83.497195 0,98.3066828 0,113.667995 C0,129.533287 18.5815786,145.446423 46.8116526,155.095373 C49.0394553,155.856809 51.3511025,156.576778 53.7333796,157.260293 C52.9600965,160.37302 52.2875179,163.423318 51.7229345,166.398431 C46.3687351,194.597975 50.5500231,216.989464 63.8566899,224.664425 C77.6012619,232.590464 100.66852,224.443422 123.130185,204.809231 C124.905501,203.257196 126.687196,201.611293 128.472081,199.886102 C130.785552,202.113904 133.095375,204.222319 135.392897,206.199955 C157.14963,224.922338 178.637969,232.482469 191.932332,224.786092 C205.663234,216.837268 210.125675,192.78347 204.332202,163.5181 C203.88974,161.283006 203.374826,158.99961 202.796573,156.675661 C204.416503,156.196743 206.006814,155.702335 207.557482,155.188332 C236.905331,145.46465 256,129.745175 256,113.667995 C256,98.2510906 238.132466,83.3418093 210.483381,73.8236374 L210.483381,73.8236374 Z M204.118035,144.807565 C202.718197,145.270987 201.281904,145.718918 199.818271,146.153177 C196.578411,135.896354 192.205739,124.989735 186.854729,113.72131 C191.961041,102.721277 196.164656,91.9540963 199.313837,81.7638014 C201.93261,82.5215915 204.474374,83.3208483 206.923636,84.1643056 C230.613348,92.3195488 245.063763,104.377206 245.063763,113.667995 C245.063763,123.564379 229.457753,136.411268 204.118035,144.807565 L204.118035,144.807565 Z M193.603754,165.642007 C196.165567,178.582766 196.531475,190.282717 194.834536,199.429057 C193.309843,207.64764 190.243595,213.12715 186.452366,215.321689 C178.384612,219.991462 161.131788,213.921395 142.525146,197.909832 C140.392124,196.074366 138.243609,194.114502 136.088259,192.040261 C143.301619,184.151133 150.510878,174.979732 157.54698,164.793993 C169.922699,163.695814 181.614905,161.900447 192.218042,159.449363 C192.740247,161.555956 193.204126,163.621993 193.603754,165.642007 L193.603754,165.642007 Z M87.2761866,214.514686 C79.3938934,217.298414 73.1160375,217.378157 69.3211631,215.189998 C61.2461189,210.532528 57.8891498,192.554265 62.4682434,168.438039 C62.9927272,165.676183 63.6170041,162.839142 64.3365173,159.939216 C74.8234575,162.258154 86.4299951,163.926841 98.8353334,164.932519 C105.918826,174.899534 113.336329,184.06091 120.811247,192.08264 C119.178102,193.65928 117.551336,195.16028 115.933685,196.574699 C106.001303,205.256705 96.0479605,211.41654 87.2761866,214.514686 L87.2761866,214.514686 Z M50.3486141,144.746959 C37.8658105,140.48046 27.5570398,134.935332 20.4908634,128.884403 C14.1414664,123.446815 10.9357817,118.048415 10.9357817,113.667995 C10.9357817,104.34622 24.8334611,92.4562517 48.0123604,84.3748281 C50.8247961,83.3942121 53.7689223,82.4701001 56.8242337,81.6020363 C60.0276398,92.0224477 64.229889,102.917218 69.3011135,113.93411 C64.1642716,125.11459 59.9023288,136.182975 56.6674809,146.725506 C54.489347,146.099407 52.3791089,145.440499 50.3486141,144.746959 L50.3486141,144.746959 Z M62.7270678,60.4878073 C57.9160346,35.9004118 61.1112387,17.3525532 69.1516515,12.6982729 C77.7160924,7.74005624 96.6544653,14.8094222 116.614922,32.5329619 C117.890816,33.6657739 119.171723,34.8514442 120.456275,36.0781256 C113.018267,44.0647686 105.66866,53.1573386 98.6480514,63.0655695 C86.6081646,64.1815215 75.0831931,65.9741531 64.4868907,68.3746571 C63.8206914,65.6948233 63.2305903,63.0619242 62.7270678,60.4878073 L62.7270678,60.4878073 Z M173.153901,87.7550367 C170.620796,83.3796304 168.020249,79.1076627 165.369124,74.9523483 C173.537126,75.9849113 181.362914,77.3555864 188.712066,79.0329319 C186.505679,86.1041206 183.755673,93.4974728 180.518546,101.076741 C178.196419,96.6680702 175.740322,92.2229454 173.153901,87.7550367 L173.153901,87.7550367 Z M128.122121,43.8938899 C133.166461,49.3588189 138.218091,55.4603279 143.186789,62.0803968 C138.179814,61.8439007 133.110868,61.720868 128.000001,61.720868 C122.937434,61.720868 117.905854,61.8411667 112.929865,62.0735617 C117.903575,55.515009 122.99895,49.4217021 128.122121,43.8938899 L128.122121,43.8938899 Z M82.8018984,87.830679 C80.2715265,92.2183886 77.8609975,96.6393627 75.5753239,101.068539 C72.3906004,93.5156998 69.6661103,86.0886276 67.440586,78.9171899 C74.7446255,77.2826781 82.5335049,75.9461789 90.6495601,74.9332099 C87.9610684,79.1268011 85.3391054,83.4302106 82.8018984,87.8297677 L82.8018984,87.830679 L82.8018984,87.830679 Z M90.8833221,153.182899 C82.4979621,152.247395 74.5919739,150.979704 67.289757,149.390303 C69.5508242,142.09082 72.3354636,134.505173 75.5876271,126.789657 C77.8792246,131.215644 80.2993228,135.638441 82.8451877,140.03572 L82.8456433,140.03572 C85.4388987,144.515476 88.1255676,148.90364 90.8833221,153.182899 L90.8833221,153.182899 Z M128.424691,184.213105 C123.24137,178.620587 118.071264,172.434323 113.021912,165.780078 C117.923624,165.972373 122.921029,166.0708 128.000001,166.0708 C133.217953,166.0708 138.376211,165.953235 143.45336,165.727219 C138.468257,172.501308 133.434855,178.697141 128.424691,184.213105 L128.424691,184.213105 Z M180.622896,126.396409 C184.044571,134.195313 186.929004,141.741317 189.219234,148.9164 C181.796719,150.609693 173.782736,151.973534 165.339049,152.986959 C167.996555,148.775595 170.619884,144.430263 173.197646,139.960532 C175.805484,135.438399 178.28163,130.90943 180.622896,126.396409 L180.622896,126.396409 Z M163.724586,134.496971 C159.722835,141.435557 155.614455,148.059271 151.443648,154.311611 C143.847063,154.854776 135.998946,155.134562 128.000001,155.134562 C120.033408,155.134562 112.284171,154.887129 104.822013,154.402745 C100.48306,148.068386 96.285368,141.425078 92.3091341,134.556664 L92.3100455,134.556664 C88.3442923,127.706935 84.6943232,120.799333 81.3870228,113.930466 C84.6934118,107.045648 88.3338117,100.130301 92.276781,93.292874 L92.2758697,93.294241 C96.2293193,86.4385872 100.390102,79.8276317 104.688954,73.5329157 C112.302398,72.9573964 120.109505,72.6571055 127.999545,72.6571055 L128.000001,72.6571055 C135.925583,72.6571055 143.742714,72.9596746 151.353879,73.5402067 C155.587114,79.7888993 159.719645,86.3784378 163.688588,93.2350031 C167.702644,100.168578 171.389978,107.037901 174.724618,113.77508 C171.400003,120.627999 167.720871,127.566587 163.724586,134.496971 L163.724586,134.496971 Z M186.284677,12.3729198 C194.857321,17.3165548 198.191049,37.2542268 192.804953,63.3986692 C192.461372,65.0669011 192.074504,66.7661189 191.654369,68.4881206 C181.03346,66.0374921 169.500286,64.2138746 157.425315,63.0810626 C150.391035,53.0639249 143.101577,43.9572289 135.784778,36.073113 C137.751934,34.1806885 139.716356,32.3762092 141.672575,30.673346 C160.572216,14.2257007 178.236518,7.73185406 186.284677,12.3729198 L186.284677,12.3729198 Z M128.000001,90.8080696 C140.624975,90.8080696 150.859926,101.042565 150.859926,113.667995 C150.859926,126.292969 140.624975,136.527922 128.000001,136.527922 C115.375026,136.527922 105.140075,126.292969 105.140075,113.667995 C105.140075,101.042565 115.375026,90.8080696 128.000001,90.8080696 L128.000001,90.8080696 Z"
                    fill="#212321"
                  ></path>
                </g>
              </svg>
            </div>
          </div>
          <div className="bg-[#535852] lg:h-[75%] h-[64%] w-full lg:w-[40%] rounded-xl lg:rounded-3xl drop-shadow-xl lg:p-10 pb-[10vw] md:pb-[7vw] md:pr-[7vw] pr-[10vw] flex flex-col items-end justify-end relative con-2 pointer-inner-none overflow-hidden group">
            <h4 className="lg:text-[6vw] md:text-[12vw] text-[14vw] font-1 leading-none text-[#212321]">
              {techCards[1].title}
            </h4>
            <p className="w-[80%] font-2 text-right pt-1 text-[4vw] md:text-[3.6vw] lg:text-[1.5vw] font-medium leading-snug text-[#DDDDDD]">
              {techCards[1].description}
            </p>
            <Button
              text="Learn more"
              className="mt-4 md:mt-6 lg:mt-3 border-[#DDDDDD] p-2 md:py-4 md:px-8 text-[#DDDDDD] group-hover:text-[#212321] group-hover:border-[#9B9E9B] text-[3.7vw] md:text-[3.5vw]"
              innerDiv="bg-[#DDDDDD]"
              parent
              href={techCards[1].link}
            />
            <div className="absolute -top-[8%] md:-top-[4%] lg:top-[3%] left-2 lg:-left-[3%] h-[62%] lg:h-[50%] w-[62%] md:w-1/2 lg:w-[50%]">
              <svg
                className="transition-all -z-10 duration-500"
                width="100%"
                height="100%"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 7.5C0 3.35786 3.35786 0 7.5 0C11.6421 0 15 3.35786 15 7.5C15 10.087 13.6902 12.3681 11.6975 13.7163L4.90687 4.20942C4.78053 4.03255 4.5544 3.95756 4.34741 4.02389C4.14042 4.09022 4 4.28268 4 4.50004V12H5V6.06027L10.8299 14.2221C9.82661 14.7201 8.696 15 7.5 15C3.35786 15 0 11.6421 0 7.5ZM10 10V4H11V10H10Z"
                  fill="#212321"
                />
              </svg>
            </div>
          </div>
        </section>

        <section
          className={` h-full flex flex-col justify-center items-center font-bold min-w-[100vw]`}
        >
          <FadeIn className="lg:text-[10vw] text-[12vw] uppercase text-[#fe5c2fcf] heading leading-none text-center drop-shadow-sm font-bold font-1 text-nowrap">
            Creating websites
          </FadeIn>
          <FadeIn className="lg:text-[10vw] text-[12vw] uppercase text-[#9B9E9B] text-center leading-none drop-shadow-sm  font-bold font-1 relative -top-1 lg:-top-4 text-nowrap">
            with cool Animations
          </FadeIn>
        </section>

        <section
          className={`h-full flex justify-center items-center gap-10 lg:gap-20 overflow-hidden w-full pr-16 pl-5 lg:pl-0 lg:pr-0`}
        >
          <div className="bg-[#535852] lg:h-[75%] h-[64%] w-full lg:w-[40%] rounded-xl lg:rounded-3xl drop-shadow-xl lg:p-10 pt-[10vw] md:pt-[7vw] md:pr-[7vw] pr-[10vw] flex flex-col items-end relative con-1 pointer-inner-none overflow-hidden group">
            <h4 className="lg:text-[6vw] md:text-[12vw] text-[14vw] font-1 leading-none text-[#212321]">
              {animationCards[0].title}
            </h4>
            <p className="w-[80%] font-2 text-right pt-1 text-[4vw] md:text-[3.6vw] lg:text-[1.5vw] leading-snug font-medium text-[#DDDDDD]">
              {animationCards[0].description}
            </p>
            <Button
              text="Learn more"
              className="mt-4 md:mt-6 lg:mt-3 border-[#DDDDDD] p-2 md:py-4 md:px-8 text-[#DDDDDD] group-hover:text-[#212321] group-hover:border-[#9B9E9B] text-[3.7vw] md:text-[3.5vw]"
              innerDiv="bg-[#DDDDDD]"
              parent
              href={animationCards[0].link}
            />
            <div className="absolute bottom-[-8%] md:bottom-[-4%] lg:bottom-[1vw] -left-[0.5vw] lg:h-[45%] h-[56%] md:w-[45%] w-[56%]">
              <Image
                height={400}
                width={400}
                src="/gsap-bw.svg"
                alt="gsap"
                className=" h-full transition-all -z-10 duration-500 img"
              />
            </div>
          </div>
          <div className="bg-[#535852] lg:h-[75%] h-[64%] w-full lg:w-[40%] rounded-xl lg:rounded-3xl drop-shadow-xl lg:p-10 pb-[10vw] md:pb-[7vw] md:pr-[7vw] pr-[10vw] flex flex-col items-end justify-end relative con-2 pointer-inner-none overflow-hidden group">
            <h4 className="lg:text-[5.8vw] text-[12vw] font-1 leading-none text-[#212321]">
              {animationCards[1].title}
            </h4>
            <p className="w-[80%] font-2 text-right pt-1 text-[4vw] md:text-[3.6vw] lg:text-[1.5vw] font-medium leading-snug text-[#DDDDDD]">
              {animationCards[1].description}
            </p>
            <Button
              text="Learn more"
              className="mt-4 md:mt-6 lg:mt-3 border-[#DDDDDD] p-2 md:py-4 md:px-8 text-[#DDDDDD] group-hover:text-[#212321] group-hover:border-[#9B9E9B] text-[3.7vw] md:text-[3.5vw]"
              innerDiv="bg-[#DDDDDD]"
              parent
              href={animationCards[1].link}
            />
            <div className="absolute top-[-12%] lg:-top-[1.8vw] md:-left-[4.5vw] -left-[1.8vw] lg:-left-[1.8vw] lg:h-[52%] md:w-[52%] h-[64%] w-[64%]">
              <Image
                height={400}
                width={400}
                src="framer-motion-bw.svg"
                alt="framer-motion"
                className="h-full  transition-all -z-10 duration-500 img"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
