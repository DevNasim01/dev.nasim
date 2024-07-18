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
    const outerXTo = gsap.quickTo(outer, "x", { duration: 0.8, ease: "power3" });
    const outerYTo = gsap.quickTo(outer, "y", { duration: 0.8, ease: "power3" });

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
    const handleMouseEnter = () => {
      gsap.to(inner, { scale: 4, duration: 0.3, ease: "power3" });
      gsap.to(outer, { scale: 0, duration: 0.3, ease: "power3" });
    };

    // Event handler for mouse leave on .pointer elements
    const handleMouseLeave = () => {
      gsap.to(inner, { scale: 1, duration: 0.3, ease: "power3" });
      gsap.to(outer, { scale: 1, duration: 0.3, ease: "power3" });
    };

    // Add event listeners for elements with the .pointer class
    const addPointerListeners = () => {
      document.querySelectorAll<HTMLElement>('.pointer').forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Remove event listeners for elements with the .pointer class
    const removePointerListeners = () => {
      document.querySelectorAll<HTMLElement>('.pointer').forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Add the mousemove event listener to the window
    window.addEventListener("mousemove", handleMouseMove);
    addPointerListeners();

    // Cleanup the event listeners on component unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      removePointerListeners();
    };
  })

  return (
    <div>
      {/* Outer element with a border that follows the mouse with a delay */}
      <div
        className="fixed z-50 pointer-events-none"
        ref={outerRef}
        style={{
          width: '2.5vw',
          height: '2.5vw',
          border: '1.5px solid black',
          borderRadius: '50%',
        }}
      ></div>
      {/* Inner element that follows the mouse pointer exactly */}
      <div
        className="fixed z-50 pointer-events-none bg-red-300"
        ref={innerRef}
        style={{
          width: '0.6vw',
          height: '0.6vw',
          borderRadius: '50%',
        }}
      ></div>
    </div>
  );
}
