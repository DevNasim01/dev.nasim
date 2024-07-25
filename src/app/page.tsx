import AnimatedLine from "@/components/AnimatedLine";
import Footer from "@/components/footer";
import LandingPage from "@/components/landingPage";
import About from "@/components/about";
import My_Skills from "@/components/my-skills";
import AnimationLibrary from "@/components/animation-library";
import HorizontalScroll from "@/components/horizontal-scroll";
import Detication from "@/components/detication";
import Projects from "@/components/projects";

export default function Home() {
  return (
    <>
      <LandingPage />
      <AnimatedLine scrub={1} padding={false}/>

      <About />
      <AnimatedLine />

      <My_Skills/>
      <AnimatedLine />

      <AnimationLibrary/>

      <HorizontalScroll />
      <Detication />


      <Projects />
      <Footer />
    </>
  );
}
