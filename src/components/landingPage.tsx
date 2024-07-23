"use client";
import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const Parallax: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const settersRef = useRef<any[]>([]);

  useGSAP(() =>{
    const container = containerRef.current;
    if (!container) return;

    const effect = container.querySelectorAll('.parallax-item') as NodeListOf<HTMLElement>;
    const rect = container.getBoundingClientRect();

    const randomMin = gsap.utils.random(-5, -30, 1, true);
    const randomPlus = gsap.utils.random(5, 30, 1, true);
    const width = rect.width;

    // Hide all items initially
    gsap.set(effect, { autoAlpha: 0 });

    // Reveal items with a staggered delay
    gsap.to(effect, {
      delay: 5,
      autoAlpha: 1,
      duration: 2,
      ease: 'power2.out',
      stagger: {
        each: 0.5, // Delay between each item's reveal
        from: 'random', // Randomly stagger the items
      }
    });

    effect.forEach((item) => {
      const setter = {
        x: gsap.quickSetter(item, 'x', 'px'),
        y: gsap.quickSetter(item, 'y', 'px'),
        minus: gsap.utils.mapRange(0, width, randomMin(), randomPlus()),
        plus: gsap.utils.mapRange(0, width, randomMin(), randomPlus()),
      };
      settersRef.current.push(setter);
    });

    const handleMouseMove = (e: MouseEvent) => {
      settersRef.current.forEach((setter) => {
        setter.x(setter.minus(e.clientX - rect.left));
        setter.y(setter.plus(e.clientY - rect.top));
      });
    };

    document.body.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.body.removeEventListener('mousemove', handleMouseMove);
    };
  })

  return (
    <section ref={containerRef} className="absolute h-full w-full">
      <img src="/typescript.svg" alt="TypeScript" className="parallax-item h-14 w-14 absolute top-20 left-28 pointer" />
      <img src="/js.svg" alt="JavaScript" className="parallax-item h-16 w-16 absolute top-24 left-72 pointer" />
      <img src="/css.svg" alt="CSS" className="parallax-item h-14 w-14 absolute top-52 left-52 pointer" />
      <img src="/firebase.svg" alt="Firebase" className="parallax-item h-14 w-14 absolute top-80 left-32 pointer" />
      <img src="/html.svg" alt="HTML" className="parallax-item h-14 w-14 absolute bottom-60 left-36 pointer" />
      <img src="/mongo-db.svg" alt="MongoDB" className="parallax-item h-28 w-28 absolute bottom-10 left-10 pointer" />
      <img src="/scss.svg" alt="SCSS" className="parallax-item h-14 w-14 absolute top-14 right-64 pointer" />
      <img src="/figma.svg" alt="Figma" className="parallax-item h-14 w-14 absolute top-52 right-24 pointer"  />
      <img src="/react.svg" alt="React" className="parallax-item h-14 w-14 absolute top-64 right-72 pointer" />
      <img src="/java.svg" alt="Java" className="parallax-item h-14 w-14 absolute top-80 right-32 pointer" />
      <img src="/next.svg" alt="Next.js" className="parallax-item h-14 w-14 absolute bottom-64 right-80 pointer" />
      <img src="/nodejs.svg" alt="Node.js" className="parallax-item h-20 w-20 absolute bottom-28 right-20 pointer" />
    </section>
  );
};

export default Parallax;


// for dynamic speed parameter

/* "use client";
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface ParallaxProps {
  speed?: number; // Optional speed prop with a default value
}

const Parallax: React.FC<ParallaxProps> = ({ speed = 30 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const settersRef = useRef<any[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const effect = container.querySelectorAll('.parallax-item') as NodeListOf<HTMLElement>;
    const rect = container.getBoundingClientRect();

    const randomMin = gsap.utils.random(-speed, -speed / 2, 1, true);
    const randomPlus = gsap.utils.random(speed / 2, speed, 1, true);
    const width = rect.width;

    effect.forEach((item) => {
      const setter = {
        x: gsap.quickSetter(item, 'x', 'px'),
        y: gsap.quickSetter(item, 'y', 'px'),
        minus: gsap.utils.mapRange(0, width, randomMin(), randomPlus()),
        plus: gsap.utils.mapRange(0, width, randomMin(), randomPlus()),
      };
      settersRef.current.push(setter);
    });

    const handleMouseMove = (e: MouseEvent) => {
      settersRef.current.forEach((setter) => {
        setter.x(setter.minus(e.clientX - rect.left));
        setter.y(setter.plus(e.clientY - rect.top));
      });
    };

    document.body.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.body.removeEventListener('mousemove', handleMouseMove);
    };
  }, [speed]);

  return (
    <section ref={containerRef} className="absolute h-full w-full">
      <img src="/typescript.svg" alt="TypeScript" className="parallax-item h-14 w-14 absolute top-20 left-28" />
      <img src="/js.svg" alt="JavaScript" className="parallax-item h-16 w-16 absolute top-24 left-72" />
      <img src="/css.svg" alt="CSS" className="parallax-item h-14 w-14 absolute top-52 left-52" />
      <img src="/firebase.svg" alt="Firebase" className="parallax-item h-14 w-14 absolute top-80 left-32" />
      <img src="/html.svg" alt="HTML" className="parallax-item h-14 w-14 absolute bottom-60 left-36" />
      <img src="/mongo-db.svg" alt="MongoDB" className="parallax-item h-28 w-28 absolute bottom-10 left-10" />
      <img src="/scss.svg" alt="SCSS" className="parallax-item h-14 w-14 absolute top-14 right-64" />
      <img src="/figma.svg" alt="Figma" className="parallax-item h-14 w-14 absolute top-52 right-24" />
      <img src="/react.svg" alt="React" className="parallax-item h-14 w-14 absolute top-64 right-72" />
      <img src="/java.svg" alt="Java" className="parallax-item h-14 w-14 absolute top-80 right-32" />
      <img src="/next.svg" alt="Next.js" className="parallax-item h-14 w-14 absolute bottom-64 right-80" />
      <img src="/nodejs.svg" alt="Node.js" className="parallax-item h-20 w-20 absolute bottom-28 right-20" />
    </section>
  );
};

export default Parallax;
 */
