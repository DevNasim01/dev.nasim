"use client";
import { gsap } from "gsap";
import { useEffect, useState } from "react";

const Loader: React.FC = () => {
  const [value, setValue] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isCountComplete, setIsCountComplete] = useState(false);

  useEffect(() => {
    // Disable scrolling when loader is visible
    const bodyStyle = document.body.style;
    bodyStyle.overflow = 'hidden';
    bodyStyle.position = 'fixed';
    bodyStyle.width = '100%';

    // Function to update the loading value
    const updateValue = () => {
      setValue((prevValue) => {
        const newValue = prevValue + Math.floor(Math.random() * 10) + 1;
        if (newValue >= 100) {
          setIsCountComplete(true); // Set count completion state
          return 100;
        }
        return newValue;
      });

      const delay = Math.floor(Math.random() * 200) + 50;
      setTimeout(updateValue, delay);
    };

    // Start updating the value
    updateValue();

    // Check if the document is already loaded
    if (document.readyState === "complete") {
      setIsLoaded(true);
    } else {
      // Add event listener for the load event
      const handleLoad = () => {
        setIsLoaded(true);
      };

      window.addEventListener("load", handleLoad);

      // Cleanup the event listener on component unmount
      return () => {
        window.removeEventListener("load", handleLoad);
      };
    }
  }, []);

  useEffect(() => {
    if (isLoaded && isCountComplete) {
      gsap.timeline()
        .to(".value", {
          x: '-100%',
          opacity: 0,
          duration: 1.5,
          display: "none",
          ease: "power2.inOut",
        })
        .to(".loader-section", {
          y: "-100%",
          display: "none",
          duration: 1.4,
          ease: "expo.inOut",
        })
        .to(
          ".loader-main",
          {
            y: "-100%",
            duration: 1.4,
            display: "none",
            ease: "expo.inOut",
            onComplete: () => {
              // Enable scrolling after the animation completes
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
