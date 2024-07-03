// components/MovingText.tsx
"use client"
import { useEffect } from 'react';
import gsap from 'gsap';

const MovingText = () => {
  useEffect(() => {
    gsap.to("#movingText", {
      x: "-100%",
      duration: 10,
      ease: "linear",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((value) => parseFloat(value) % 100 + "%"),
      }
    });
  }, []);

  return (
    <div className="moving-text" id="movingText">
      <span>This is a horizontally moving text! </span>
    </div>
  );
};

export default MovingText;
