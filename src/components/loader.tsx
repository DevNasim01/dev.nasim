"use client";
import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import RadialGradient from './magicui/radial-gradient';
interface Loader {
  time: number;
}

const Loader: React.FC<Loader> = ({ time }) => {
  useEffect(() => {
    // Ensure quantum is only registered on the client side
    if (typeof window !== 'undefined') {
      import('ldrs').then((module) => {
        module.quantum.register();
      }).catch((err) => {
        console.error('Failed to load ldrs library:', err);
      });

      // Animate main and section elements
      gsap.timeline()
        .to('.loader-main', {
          y: '-100%',
          scaleY: 0,
          duration: 2.2,
          ease: 'power2.out',
          delay: time
        })
        .to('.loader-section', {
          y: '-100%',
          scaleY: 0,
          duration: 2,
          ease: 'power2.out',
        }, "-=2");
    }
  }, [time]);

  return (
    <main className="absolute h-screen w-full bg-red-500 z-10 loader-main">
      <section className="flex h-full w-full justify-center items-center loader-section">
      <RadialGradient />
        <l-quantum size="100" speed="2.15" color="black"></l-quantum>
      </section>
    </main>
  );
};

export default Loader;
