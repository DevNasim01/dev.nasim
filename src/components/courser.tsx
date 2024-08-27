"use client";

import { useRef, useCallback, useEffect } from "react";
import gsap from "gsap";

export default function Cursor() {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer) return;

    const { clientX, clientY } = e;
    gsap.set(inner, { x: clientX - inner.clientWidth / 2, y: clientY - inner.clientHeight / 2 });
    gsap.to(outer, { x: clientX - outer.clientWidth / 2, y: clientY - outer.clientHeight / 2, duration: 1, ease: "power3" });
  }, []);

  const handleMouseEnter = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer) return;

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
    } else if (target.classList.contains("pointer-inner-none-s")) {
      gsap.to(inner, { scale: 0, duration: 0.6, ease: "power3" });
      gsap.to(outer, { zIndex: 100, borderColor: "#FE5D2F", duration: 0.6, ease: "power3" });
    } else if (target.classList.contains("pointer-org")) {
      gsap.to(inner, { backgroundColor: '#FE5D2F' });
      gsap.to(outer, { borderColor: '#FE5D2F' });
    } else if (target.classList.contains("pointer-inner-none-2")) {
      gsap.to(inner, { scale: 0, duration: 0.6, ease: "power3" });
      gsap.to(outer, { zIndex: 100, scale: 2.5, duration: 0.6, ease: "power3" });
    } else if (target.classList.contains("pointer-inner-none-white")) {
      gsap.to(inner, { backgroundColor: '#D8D8D8', duration: 0.6, ease: "power3" });
      gsap.to(outer, { borderColor: 'rgb(255 255 255)', duration: 0.6, ease: "power3" });
    }
  }, []);

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer) return;

    if (target.classList.contains("pointer") || target.classList.contains("pointer-none") || target.classList.contains("pointer-inner-none") || target.classList.contains("pointer-inner-none-2")) {
      gsap.to(inner, { scale: 1, duration: 0.6, ease: "power3" });
      gsap.to(outer, { scale: 1, duration: 0.6, ease: "power3" });
    } else if (target.classList.contains("pointer-white")) {
      gsap.to(inner, { backgroundColor: '#273B52', scale: 1, duration: 0.6, ease: "power3" });
      gsap.to(outer, { scale: 1, duration: 0.6, ease: "power3" });
    } else if (target.classList.contains("pointer-org") || target.classList.contains("pointer-inner-none-white")) {
      gsap.to(inner, { backgroundColor: '#273B52' });
      gsap.to(outer, { borderColor: '#212321' });
    } else if (target.classList.contains("pointer-inner-none-s")) {
      gsap.to(inner, { scale: 1, backgroundColor: '#273B52', duration: 0.6, ease: "power3" });
      gsap.to(outer, { scale: 1, borderColor: '#212321', duration: 0.6, ease: "power3" });
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    document.querySelectorAll<HTMLElement>('.pointer, .pointer-none, .pointer-white, .pointer-inner-none, .pointer-org, .pointer-inner-none-2, .pointer-inner-none-white, .pointer-inner-none-s').forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.querySelectorAll<HTMLElement>('.pointer, .pointer-none, .pointer-white, .pointer-inner-none, .pointer-org, .pointer-inner-none-2, .pointer-inner-none-white, .pointer-inner-none-s').forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave]);

  return (
    <div>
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
