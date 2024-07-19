import AnimatedLine from "@/components/AnimatedLine";
import Button from "@/components/button";
import Footer from "@/components/footer";
import LetterPullup from "@/components/LetterPullup";
import Loader from "@/components/loader";
import { Dock, DockIcon } from "@/components/magicui/dock";
import Particles from "@/components/magicui/particles";
import ShineBorder from "@/components/magicui/shine-border";
import Parallax from "@/components/Parallax";
import ParallaxSection from "@/components/ParallaxSection";
import Scene from "@/components/screen";
import Skills from "@/components/skills-icon";
import TextParallex from "@/components/text-parallax";
import { Tools } from "@/components/tools";
import { FlipWords } from "@/components/ui/flip-words";
import { LinkPreview } from "@/components/ui/link-preview";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { WobbleCard } from "@/components/ui/wobble-card";
import WordPullup from "@/components/wordPullup";

export default function Home() {
  const words = ["Versatile", "Safe", "Scalable", "Fast"];
  const tech = ["JavaScript", "TypeScript", "React.js", "Next.js"];

  return (
    <>
      {/* <Loader time={5} /> */}
      <section className="h-dvh bg-transparent w-full">
        <Particles
          className="absolute inset-0"
          quantity={50}
          ease={80}
          color="#74d4d"
          size={0.7}
          refresh={true}
        />

        <Parallax />
      </section>
      <AnimatedLine />
      {/* Second page------------------------------- */}
      <section className="h-dvh w-full flex bg-transparent">
        <div className="h-full w-[80%] flex items-center justify-center">
          <div className="h-1/2 w-1/2 relative">
            <WobbleCard containerClassName="h-full w-full pointer bg-transparent drop-shadow-2xl ">
              {""}
            </WobbleCard>
          </div>
        </div>

        <div className="w-full h-full flex flex-col justify-center gap-[1vw] pr-16">
          <div className="text-[4vw] font-normal text-neutral-600 dark:text-neutral-400 font-1 leading-none">
            Build <FlipWords words={words} />
            <br />
            websites with <FlipWords words={tech} />
          </div>

          <WordPullup
            text="I am a dedicated and innovative web developer with extensive experience in front-end development, animation, and database management. With a strong command of programming languages such as Java, Python, and JavaScript, I excel at creating seamless and interactive user experiences. My passion for technology and attention to detail drive my commitment to delivering high-quality, dynamic websites and applications. By continuously expanding my skills in back-end development, I provide comprehensive and robust solutions to meet diverse project needs."
            className="text-[1.2vw] tracking-wide leading-snug drop-shadow-sm text-justify"
          />
          <div className="flex pl-10 text-[2vw] items-center gap-5">
            <LinkPreview url="https://www.nit.ac.in/" className="cursor-none">
              <div className="bg-neutral-400/40 rounded-full p-[1.2vw] aspect-square flex items-center justify-center text-[1.6vw] pointer">
                <i className="fa-solid fa-building-columns"></i>
              </div>
            </LinkPreview>
            <div>
              <LetterPullup
                words="Narula Institute of Technology"
                stagger={0.02}
              />
              <AnimatedLine padding={false} />
            </div>
          </div>
          <WordPullup
            text="Currently pursuing Bachelor's of Computer Applications (BCA), demonstrating my commitment to continuous learning and academic excellence in the field of technology."
            className="text-[1.4vw] font-bold drop-shadow-lg leading-tight text-zinc-700"
            delay={2}
          />

          <div className="flex gap-[2vw] items-center w-full justify-between flex-row-reverse">
          <Dock>
            <DockIcon>
              <i className="fa-brands fa-github"></i>
            </DockIcon>

            <DockIcon>
              <i className="fa-brands fa-linkedin"></i>
            </DockIcon>

            <DockIcon>
              <i className="fa-brands fa-instagram"></i>
            </DockIcon>
          </Dock>
          
          <Button text="more about me"/>
          </div>
        </div>
      </section>

      <AnimatedLine />
      {/* Third page -------------------------------------------------------- */}

      <section className="min-h-dvh w-full px-28 relative">
        {/* <RadialGradient type="circle" size={size} origin="bottom right" from="#0e056d" to="#F6F5F2" className="h-full w-full transition-all duration-1000" /> */}
        <div className="py-[4vw]">
          <LetterPullup
            words="Languages and Frameworks"
            className="text-[4vw] font-bold pb-3"
            stagger={0.01}
          />
          <WordPullup
            text="Languages and frameworks go beyond mere tools; they are catalysts for innovation and progress. They empower individuals and organizations to envision, create, and implement transformative solutions. With expertise in versatile programming languages and robust frameworks, I leverage their power to drive efficiency, scalability, and excellence. Integrating advanced tools with strategic vision, I propel projects forward to achieve impactful outcomes in today's dynamic digital landscape."
            className="text-[1.2vw] leading-snug lowercase"
            stagger={0.01}
          />
        </div>
        <TracingBeam>
          <Skills />
        </TracingBeam>

        <div className="my-[3.5vw]">
          <LetterPullup
            words="Technology and Tools"
            className="text-[4vw] font-bold pb-3"
            stagger={0.01}
          />
          <WordPullup
            text="In today's digital landscape, technology and tools form the backbone of efficient and innovative workflows. From versatile integrated development environments like VS Code to powerful version control systems such as Git, these tools are indispensable for driving productivity and ensuring seamless collaboration. By harnessing the power of these tools, professionals can accelerate development cycles, optimize resource utilization, and deliver transformative solutions that meet the demands of a dynamic global market."
            className="text-[1.2vw] leading-snug lowercase"
            stagger={0.01}
          />

          <Tools />
        </div>
      </section>

      <AnimatedLine />
      <div className="py-10 px-28">
        <LetterPullup
          words="Other animation librays"
          className="text-[4vw] font-bold pb-3"
          stagger={0.01}
        />
        <WordPullup
          text="Experience cutting-edge animations on our modern website, where we seamlessly integrate Lenis for smooth scrolling, GSAP for powerful animations, Framer Motion for dynamic transitions, and Locomotive Scroll for enhanced scroll interactions, creating an engaging and visually captivating experience."
          className="text-[1.2vw] leading-snug lowercase"
          stagger={0.01}
        />
      </div>
      <TextParallex />

      <Scene />

      <ParallaxSection />
    </>
  );
}
