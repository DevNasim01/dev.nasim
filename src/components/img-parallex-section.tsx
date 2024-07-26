"use client"

import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

interface ImageProp {
    children: React.ReactNode;
    className?: string;
}

const ImageParallex: React.FC<ImageProp> = ({ children, className }) => {
    const sectionRef = useRef<HTMLDivElement | null>(null);

    useGSAP(() => {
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
                            trigger: element,
                            scrub: true,
                        },
                    }
                );
            }
        }
    });

    return (
        <section className={className} ref={sectionRef}>
            {children}
        </section>
    );
}

export default ImageParallex;
