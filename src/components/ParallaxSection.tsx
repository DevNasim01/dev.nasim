"use client"
import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';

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
      }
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
      }
    });
  }, []);

  return (
    <>
      <section className="section section1 h-dvh bg-green relative">
        <div className='h-dvh w-full bg-yellow-300'>

        </div>
      </section>

      <section className="section section2 h-dvh relative">
        <div className="container">
          <p>Second Section</p>
        </div>
      </section>
    </>
  );
};
export default ParallaxOverlap;
