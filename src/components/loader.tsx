"use client"
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Loader: React.FC = () => {
  const [value, setValue] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isCountComplete, setIsCountComplete] = useState(false);

  useEffect(() => {
    const bodyStyle = document.body.style;
    bodyStyle.overflow = 'hidden';
    bodyStyle.position = 'fixed';
    bodyStyle.width = '100%';

    // Declare timeoutIds with the correct type
    const timeoutIds: number[] = [];

    const updateValue = () => {
      setValue((prevValue) => {
        const newValue = prevValue + Math.floor(Math.random() * 10) + 1;
        if (newValue >= 100) {
          setIsCountComplete(true);
          return 100;
        }
        return newValue;
      });

      const delay = Math.floor(Math.random() * 200) + 50;
      const timeoutId = window.setTimeout(updateValue, delay);
      timeoutIds.push(timeoutId);
    };

    updateValue();

    if (document.readyState === "complete") {
      setIsLoaded(true);
    } else {
      const handleLoad = () => {
        setIsLoaded(true);
      };

      window.addEventListener("load", handleLoad);

      return () => {
        window.removeEventListener("load", handleLoad);
        timeoutIds.forEach(id => window.clearTimeout(id));
      };
    }
  }, []);

  useGSAP(() => {
    if (isLoaded && isCountComplete) {
      gsap.timeline()
        .to(".value", {
          x: '-100%',
          opacity: 0,
          duration: 1,
          display: "none",
          ease: "power2.inOut",
        })
        .to(".loader-section", {
          y: "-100%",
          display: "none",
          duration: 1.4,
          ease: "expo.inOut",
        }, "-=0.4")
        .to(
          ".loader-main",
          {
            y: "-100%",
            duration: 1.4,
            display: "none",
            ease: "expo.inOut",
            onComplete: () => {
              const bodyStyle = document.body.style;
              bodyStyle.overflow = '';
              bodyStyle.position = '';
              bodyStyle.width = '';
            },
          },
          "-=1.2"
        );
    }
  }, [isLoaded, isCountComplete]);

  return (
    <main className="absolute h-dvh w-full bg-[#212321] loader-main z-[100]">
      <section className="flex h-full w-full items-end loader-section text-[50vw] lg:text-[30vw] font-2 bg-[#3b5a7d] leading-none">
        <span className="value drop-shadow-2xl text-white">{value}</span>
      </section>
    </main>
  );
};

export default Loader;
