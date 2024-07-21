"use client"
import { useTransform, useScroll } from 'framer-motion';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end']
  });

  // Define the transformations
  const width = useTransform(scrollYProgress, [0.8, 1], ['95%', '100%']);
  const borderRadius = useTransform(scrollYProgress, [0.8, 0.99], ['2rem', '0rem']);

  useEffect(()=>{
    borderRadius.onChange(value => console.log(value));
  }, [borderRadius]);

  return (
    <footer className='flex justify-center items-center overflow-hidden'>
      <motion.div ref={ref}
        className="footer-content h-[101dvh] items-center bg-[#535852] flex justify-center"
        style={{ 
          width, 
          borderRadius
        }}
      >
        <h1 className="text-4xl text-white font-semibold">
          Footer coming soon...
        </h1>
      </motion.div>
    </footer>
  );
}
