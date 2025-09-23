"use client";

import { useRef, useCallback, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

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

  const applyCursorStyle = (innerStyle: object, outerStyle: object) => {
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (!inner || !outer) return;

    gsap.to(inner, { ...innerStyle, duration: 0.6, ease: "power3" });
    gsap.to(outer, { ...outerStyle, duration: 0.6, ease: "power3" });
  };

  const handleMouseEnter = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;

    if (target.classList.contains("pointer")) {
      applyCursorStyle({ scale: 22 }, { scale: 0 });
    } else if (target.classList.contains("pointer-none")) {
      applyCursorStyle({ scale: 0 }, { scale: 0 });
    } else if (target.classList.contains("pointer-white")) {
      applyCursorStyle({ backgroundColor: "#F5F5F5", scale: 20 }, { scale: 0 });
    } else if (target.classList.contains("pointer-inner-none")) {
      applyCursorStyle({ scale: 0 }, { zIndex: 100, scale: 4 });
    } else if (target.classList.contains("pointer-org-s")) {
      applyCursorStyle({ scale: 0 }, { zIndex: 100, borderColor: "#FE5D2F" });
    } else if (target.classList.contains("pointer-org")) {
      applyCursorStyle({ backgroundColor: "#FE5D2F" }, { borderColor: "#FE5D2F" });
    } else if (target.classList.contains("pointer-inner-none-2")) {
      applyCursorStyle({ scale: 0 }, { zIndex: 100, scale: 2.5 });
    } else if (target.classList.contains("pointer-inner-none-white")) {
      applyCursorStyle({ backgroundColor: "#D8D8D8" }, { borderColor: "rgb(255 255 255)" });
    } else if (target.classList.contains("pointer-inner-none-s")) {
      applyCursorStyle({ scale: 0 }, { zIndex: 100, scale: 4 });
    }
  }, []);

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;

    if (
      target.classList.contains("pointer") ||
      target.classList.contains("pointer-none") ||
      target.classList.contains("pointer-inner-none") ||
      target.classList.contains("pointer-inner-none-2")
    ) {
      applyCursorStyle({ scale: 1 }, { scale: 1 });
    } else if (target.classList.contains("pointer-white")) {
      applyCursorStyle({ backgroundColor: "#273B52", scale: 1 }, { scale: 1 });
    } else if (target.classList.contains("pointer-org") || target.classList.contains("pointer-inner-none-white")) {
      applyCursorStyle({ backgroundColor: "#273B52" }, { borderColor: "#212321" });
    } else if (target.classList.contains("pointer-org-s")) {
      applyCursorStyle({ scale: 1, backgroundColor: "#273B52" }, { scale: 1, borderColor: "#212321" });
    } else if (target.classList.contains("pointer-inner-none-s")) {
      applyCursorStyle({}, { zIndex: 100, scale: 1 });
    }
  }, []);

  useGSAP(() => {
    window.addEventListener("mousemove", handleMouseMove);
    const elements = document.querySelectorAll<HTMLElement>(
      ".pointer, .pointer-none, .pointer-white, .pointer-inner-none, .pointer-org, .pointer-inner-none-2, .pointer-inner-none-white, .pointer-org-s, .pointer-inner-none-s"
    );

    elements.forEach(el => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      elements.forEach(el => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave]);

  return (
    <div>
      <div
        className="fixed z-50 pointer-events-none"
        ref={outerRef}
        style={{
          width: "2vw",
          height: "2vw",
          border: "1.2px solid #212321",
          borderRadius: "50%",
        }}
      ></div>
      <div
        className="fixed z-50 pointer-events-none bg-[#273B52] mix-blend-difference"
        ref={innerRef}
        style={{
          width: "0.4vw",
          height: "0.4vw",
          borderRadius: "50%",
        }}
      ></div>
    </div>
  );
}
