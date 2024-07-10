import AnimatedLine from "@/components/AnimatedLine";
import Loader from "@/components/loader";
import { Dock, DockIcon } from "@/components/magicui/dock";
import Particles from "@/components/magicui/particles";
import ShineBorder from "@/components/magicui/shine-border";
import WordFadeIn from "@/components/magicui/word-fade-in";
import Parallax from "@/components/Parallax";
import ParallaxSection from "@/components/ParallaxSection";
import Scene from "@/components/screen";
import Skills from "@/components/skills-icon";
import TextParallex from "@/components/text-parallax";
import { Tools } from "@/components/tools";
import { FlipWords } from "@/components/ui/flip-words";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { WobbleCard } from "@/components/ui/wobble-card";

export default function Home() {
  const words = ["better", "cute", "beautiful", "modern"];
  const tech = ["react.js", "next.js", "javascript", "typescript"];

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
            <ShineBorder
              className="text-center text-2xl font-bold bg-transparent capitalize relative -top-5 -left-5 h-full w-full shadow-inner  "
              color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
              borderWidth={2}
              borderRadius={0.75}
            >
              {" "}
            </ShineBorder>
            <WobbleCard containerClassName="h-full w-full absolute z-10 top-0 left-0 shadow-md pointer bg-transparent">
              {""}
            </WobbleCard>
          </div>
        </div>

        <div className="w-full h-full flex flex-col justify-center gap-5 pr-16">
          <div className="text-4xl font-normal text-neutral-600 dark:text-neutral-400">
            Build
            <FlipWords words={words} duration={3000} /> <br />
            websites with <FlipWords words={tech} duration={3500} />
          </div>

          <WordFadeIn
            words="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            corporis id quis quidem, eligendi fuga veniam earum animi
            repellendus excepturi eos unde delectus. Veniam expedita,
            praesentium blanditiis maiores non voluptas? Lorem ipsum dolor sit
            amet consectetur adipisicing elit. Dolores, beatae dolorem nemo
            magnam sunt fugit nesciunt quaerat numquam fuga odio rem recusandae
            nobis eius iste debitis quis voluptas aspernatur porro."
            className="text-xl tracking-wide leading-tight drop-shadow-sm"
          />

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
        </div>
      </section>

      <AnimatedLine />
      {/* Third page -------------------------------------------------------- */}

      <section className="min-h-dvh w-full px-28 relative">
        {/* <RadialGradient type="circle" size={size} origin="bottom right" from="#0e056d" to="#F6F5F2" className="h-full w-full transition-all duration-1000" /> */}
        <div className="py-20">
          <h1 className="text-4xl">Skills</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia
            exercitationem tenetur reprehenderit aspernatur nemo saepe magni
            illum sint? Similique minus debitis nam sit facere nostrum magni
            atque veritatis voluptas deserunt.
          </p>
        </div>
        <TracingBeam>
          <Skills />
        </TracingBeam>

        <div className="my-20">
          <h1 className="text-4xl">Skills</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia
            exercitationem tenetur reprehenderit aspernatur nemo saepe magni
            illum sint? Similique minus debitis nam sit facere nostrum magni
            atque veritatis voluptas deserunt.
          </p>
        <Tools />
        </div>
      </section>

      <AnimatedLine />
      <div className="py-10 px-28">
        <h1 className="text-5xl font-semibold tracking-wide capitalize">Other animation librays</h1>
        <span>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quam,
          aliquam.
        </span>
      </div>
      <TextParallex />

      <Scene />

      <ParallaxSection />
    </>
  );
}
