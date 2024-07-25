"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Courser() {
  // Create references for the inner and outer elements
  const innerRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    // Get references to the inner and outer elements
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer) return;

    // Create GSAP quickTo functions for the outer element to move it smoothly
    const outerXTo = gsap.quickTo(outer, "x", { duration: 1, ease: "power3" });
    const outerYTo = gsap.quickTo(outer, "y", { duration: 1, ease: "power3" });

    // Event handler for mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      // Set the inner element's position exactly to the mouse pointer
      gsap.set(inner, { x: clientX - inner.clientWidth / 2, y: clientY - inner.clientHeight / 2 });
      // Move the outer element smoothly to follow the inner element
      outerXTo(clientX - outer.clientWidth / 2);
      outerYTo(clientY - outer.clientHeight / 2);
    };

    // Event handler for mouse enter on .pointer elements
    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains("pointer")) {
        gsap.to(inner, { scale: 22, duration: 0.6, ease: "power3" });
        gsap.to(outer, { scale: 0, duration: 0.6, ease: "power3" });
      } else if (target.classList.contains("pointer-none")) {
        gsap.to(inner, { scale: 0, duration: 0.6, ease: "power3" });
        gsap.to(outer, { scale: 0, duration: 0.6, ease: "power3" });
      } else if (target.classList.contains("pointer-white")) {
        gsap.to(inner, { backgroundColor: '#F5F5F5', scale: 20, duration: 0.6, ease: "power3" });
        gsap.to(outer, { scale: 0, duration: 0.6, ease: "power3" });
      } else if (target.classList.contains("pointer-inner-none")) {
        gsap.to(inner, { scale: 0, duration: 0.6, ease: "power3" });
        gsap.to(outer, { zIndex: 100, scale: 4, duration: 0.6, ease: "power3" });
      } else if (target.classList.contains("pointer-org")) {
        gsap.to(inner, { backgroundColor: '#FE5D2F' });
        gsap.to(outer, { borderColor: '#FE5D2F' });
      } else if (target.classList.contains("pointer-inner-none-2")) {
        gsap.to(inner, { scale: 0, duration: 0.6, ease: "power3" });
        gsap.to(outer, { zIndex: 100, scale: 2.5, duration: 0.6, ease: "power3"});
      } else if (target.classList.contains("pointer-inner-none-white")) {
        gsap.to(inner, { backgroundColor: '#D8D8D8', duration: 0.6, ease: "power3" });
        gsap.to(outer, { borderColor: 'rgb(255 255 255)', duration: 0.6, ease: "power3"});
      }
      // Add more conditions here for different classes and their respective animations
    };

    // Event handler for mouse leave on .pointer elements
    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains("pointer") || target.classList.contains("pointer-none") || target.classList.contains("pointer-inner-none") || target.classList.contains("pointer-inner-none-2")) {
        gsap.to(inner, { scale: 1, duration: 0.6, ease: "power3" });
        gsap.to(outer, { scale: 1, duration: 0.6, ease: "power3" });
      }  else if (target.classList.contains("pointer-white")) {
        gsap.to(inner, { backgroundColor: '#273B52', scale: 1, duration: 0.6, ease: "power3" });
        gsap.to(outer, { scale: 1, duration: 0.6, ease: "power3" });
      } else if (target.classList.contains("pointer-org") || target.classList.contains("pointer-inner-none-white")) {
        gsap.to(inner, { backgroundColor: '#273B52' });
        gsap.to(outer, { borderColor: '#212321' });
      } 
      // Add more conditions here if different classes require different leave animations
    };

    // Add event listeners for elements with the .pointer and .pointer-none classes
    const addListeners = () => {
      document.querySelectorAll<HTMLElement>('.pointer, .pointer-none, .pointer-white, .pointer-inner-none, .pointer-org, .pointer-inner-none-2, .pointer-inner-none-white').forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Remove event listeners for elements with the .pointer and .pointer-none classes
    const removeListeners = () => {
      document.querySelectorAll<HTMLElement>('.pointer, .pointer-none, .pointer-white, .pointer-inner-none, .pointer-org, .pointer-inner-none-2, .pointer-inner-none-white').forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Add the mousemove event listener to the window
    window.addEventListener("mousemove", handleMouseMove);
    addListeners();

    // Cleanup the event listeners on component unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      removeListeners();
    };
  });

  return (
    <div>
      {/* Outer element with a border that follows the mouse with a delay */}
      <div
        className="fixed z-50 pointer-events-none"
        ref={outerRef}
        style={{
          width: '2vw',
          height: '2vw',
          border: '1.2px solid #212321',
          borderRadius: '50%',
        }}
      ></div>
      {/* Inner element that follows the mouse pointer exactly */}
      <div
        className="fixed z-50 pointer-events-none bg-[#273B52] mix-blend-difference"
        ref={innerRef}
        style={{
          width: '0.4vw',
          height: '0.4vw',
          borderRadius: '50%',
        }}
      ></div>
    </div>
  );
}
