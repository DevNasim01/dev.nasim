"use client"
import { ReactLenis, useLenis } from 'lenis/react'
import { useEffect } from 'react';

export default function SmoothScroll({children}: any) {

  // useEffect(() => {
  //   const preventRightClick = (e: MouseEvent) => {
  //     e.preventDefault();
  //   };

  //   document.addEventListener('contextmenu', preventRightClick);

  //   return () => {
  //     document.removeEventListener('contextmenu', preventRightClick);
  //   };
  // }, []); 

  return (
    <ReactLenis root options={{
        lerp: 0.04
    }}>
      {children}
    </ReactLenis>
  )
}