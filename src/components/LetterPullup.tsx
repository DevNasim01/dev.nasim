"use client"
import { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import useIsMobile from "@/hooks/useIsMobile";

interface LetterPullupProps {
  className?: string;
  words: string;
  stagger?: number;
  duration?: number;
  centered?: boolean;
}

const LetterPullup: React.FC<LetterPullupProps> = ({
  className,
  words,
  stagger = 0.03,
  duration = 0.7,
  centered = false, 
}) => {
  const isMobile = useIsMobile();
  const letters = words.split("");
  const letterRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const controls = useAnimation();
  const { ref, inView, entry } = useInView({
    triggerOnce: isMobile,
    rootMargin: "0px",
    threshold: 1.0,
  });

  const [prevY, setPrevY] = useState<number | null>(null);

  useEffect(() => {
    if (entry) {
      if (inView && entry.boundingClientRect.top > 0) {
        controls.start((i) => ({
          y: 0,
          opacity: 1,
          transition: {
            duration,
            ease: "easeOut",
            delay: i * stagger,
          },
        }));
      } else if (!inView && prevY !== null && prevY < entry.boundingClientRect.top) {
        controls.start({ y: 30, opacity: 0 });
      }
      setPrevY(entry.boundingClientRect.top);
    }
  }, [controls, inView, stagger, duration, entry, prevY]);

  // Function to assign refs
  const handleRef = (el: HTMLHeadingElement | null, index: number) => {
    letterRefs.current[index] = el;
  };

  return (
    <div ref={ref} className={`flex overflow-hidden py-1 ${centered && 'justify-center'}`}>
      {letters.map((letter, i) => (
        <motion.h1
          key={i}
          ref={(el) => handleRef(el, i)}
          className={cn(
            " text-black drop-shadow-sm dark:text-white !leading-none font-1 will-change-transform",
            className
          )}
          animate={controls} // Always animate using controls
          initial={{ y: 70, opacity: 0 }}
          custom={i} // Optional custom prop for potential customization
        >
          {letter === " " ? <span>&nbsp;</span> : letter}
        </motion.h1>
      ))}
    </div>
  );
};

export default LetterPullup;




// gsap---------------------------------------------------------------------

// import { useRef, useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { cn } from "@/lib/utils";
// import { useGSAP } from "@gsap/react";

// interface LetterPullupProps {
//   className?: string;
//   words: string;
//   stagger?: number;
//   duration?: number;
// }

// const LetterPullup: React.FC<LetterPullupProps> = ({
//   className,
//   words,
//   stagger = 0.03,
//   duration = 0.5, // Default stagger value
// }) => {
//   const letters = words.split("");
//   const letterRefs = useRef<(HTMLHeadingElement | null)[]>([]);

//   useGSAP(() =>{
//     gsap.registerPlugin(ScrollTrigger);

//     const targets = letterRefs.current.filter(letter => letter !== null);

//     gsap.fromTo(
//       targets,
//       {
//         y: 30,
//         opacity: 0,
//       },
//       {
//         y: 0,
//         opacity: 1,
//         duration: duration,
//         ease: "sine.out",
//         stagger: stagger,
//         scrollTrigger: {
//           trigger: targets,
//           start: "top bottom",
//           toggleActions: "restart none none none",
//         },
//       }
//     );
//   }, [stagger, duration, words])

//   // Function to assign refs
//   const handleRef = (el: HTMLHeadingElement | null, index: number) => {
//     letterRefs.current[index] = el;
//   };

//   return (
//     <div className="flex justify-center overflow-hidden">
//       {letters.map((letter, i) => (
//         <h1
//           key={i}
//           ref={(el) => handleRef(el, i)}
//           className={cn(
//             "text-center font-bold tracking-[-0.02em] text-black drop-shadow-sm dark:text-white leading-none",
//             className
//           )}
//         >
//           {letter === " " ? <span>&nbsp;</span> : letter}
//         </h1>
//       ))}
//     </div>
//   );
// };

// export default LetterPullup;
