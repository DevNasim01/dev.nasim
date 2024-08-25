"use client";
import AnimatedLine from "@/components/AnimatedLine";
import Footer from "@/components/footer";
import About from "@/components/about";
import My_Skills from "@/components/my-skills";
import AnimationLibrary from "@/components/animation-library";
import HorizontalScroll from "@/components/horizontal-scroll";
import Detication from "@/components/detication";
import Projects from "@/components/projects";
import dynamic from "next/dynamic";
import useIsMobile from "@/hooks/useIsMobile";
import { useEffect, useState } from "react";

const Toast = dynamic(() => import("@/components/tost"), { ssr: false });
const Courser = dynamic(() => import("@/components/courser"), { ssr: false });
const LandingPage = dynamic(() => import("@/components/landingPage"), { ssr: false });
const MobileLandingPage = dynamic(
  () => import("@/components/mobile-landing-page"),
  { ssr: false }
);

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) {
    return (
      <div className="h-dvh w-full bg-[#1c3451] flex items-center justify-center">
        <div className="loader bg-transparent w-[40vw]"></div>
      </div>
    );
  }

  return (
    <> 
    {isMobile && <Toast />}
      {!isMobile && <Courser />}
      {isMobile ? <MobileLandingPage /> : <LandingPage />}
      {isMobile ? <AnimatedLine /> : <AnimatedLine scrub={1} padding={false} />}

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
