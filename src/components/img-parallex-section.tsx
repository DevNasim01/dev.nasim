"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);

interface ImageProp {
    children: React.ReactNode;
    className?: string;
}

const ImageParallex: React.FC<ImageProp> = ({ children, className }) => {
    const sectionRef = useRef<HTMLDivElement | null>(null);

    useGSAP(() => {
        const timeoutId = setTimeout(() => {
            if (sectionRef.current) {
                const element = sectionRef.current.querySelector(".parallax-content") as HTMLElement;
                if (element) {
                    const parentElement = element.parentElement as HTMLElement;
                    const heightDiff = element.offsetHeight - parentElement.offsetHeight;

                    gsap.fromTo(
                        element,
                        { y: -heightDiff },
                        {
                            y: 0,
                            ease: "none",
                            scrollTrigger: {
                                trigger: sectionRef.current,
                                start: "top bottom", // Adjust to ensure the animation starts when needed
                                end: "bottom top", // Adjust as necessary
                                scrub: true,
                                // markers: true, // Uncomment for debugging
                            },
                        }
                    );
                }
            }
        }, 3000); // Adjust the delay time as needed

        return () => clearTimeout(timeoutId); // Cleanup on component unmount
    }, []); // Empty dependency array to run only once after mount

    return (
        <section className={className} ref={sectionRef}>
            {children}
        </section>
    );
}

export default ImageParallex;
