"use client"
import AnimatedLine from "@/components/AnimatedLine";
import Footer from "@/components/footer";
import LandingPage from "@/components/landingPage";
import About from "@/components/about";
import My_Skills from "@/components/my-skills";
import AnimationLibrary from "@/components/animation-library";
import HorizontalScroll from "@/components/horizontal-scroll";
import Detication from "@/components/detication";
import Projects from "@/components/projects";
const Courser = dynamic(() => import("@/components/courser"), { ssr: false });
import MobileLandingPage from "@/components/mobile-landing-page";
import useIsMobile from "@/hooks/useIsMobile";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsReady(true); // Mark component as ready on client-side mount
  }, []);

  // Ensure rendering only occurs on the client
  if (!isReady) {
    return <div className="h-dvh w-full bg-[#1c3451]"></div>; // or <div>Loading...</div> if you want a placeholder
  }
  return (
    <>
      {!isMobile && <Courser />}
      {isMobile? <MobileLandingPage /> : <LandingPage />}
      {isMobile? <AnimatedLine /> : <AnimatedLine scrub={1} padding={false} />}

      <About />
      <AnimatedLine />

      <My_Skills />
      <AnimatedLine />

      <AnimationLibrary />

      <HorizontalScroll />
      <Detication />

      <Projects />
      <Footer />
    </>
  );
}
