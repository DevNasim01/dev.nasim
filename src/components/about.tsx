import Link from "next/link";
import AnimatedLine from "./AnimatedLine";
import Button from "./button";
import LetterPullup from "./LetterPullup";
import { Dock, DockIcon } from "./magicui/dock";
import { FlipWords } from "./ui/flip-words";
import { LinkPreview } from "./ui/link-preview";
import { WobbleCard } from "./ui/wobble-card";
import WordPullup from "./wordPullup";

export default function About() {
  const words = ["Versatile", "Safe", "Scalable", "Fast"];
  const tech = ["JavaScript", "TypeScript", "React.js", "Next.js"];

  return (
    <section
      id="about"
      className="h-screen w-full flex bg-transparent relative overflow-hidden"
    >
      <div className="w-[40%] h-[20%] bg-[#273B52] absolute -top-[25%] -right-[20%] -rotate-45"></div>
      <div className="w-[40%] h-[20%] bg-[#273B52] absolute -top-[8%] right-10 -rotate-45"></div>

      <div className="h-full w-[80%] flex items-center justify-center ">
        <WobbleCard containerClassName="h-1/2 w-1/2 pointer bg-transparent drop-shadow-2xl">
          {""}
        </WobbleCard>
      </div>

      <div className="w-full h-full flex flex-col justify-center gap-[1vw] pr-16">
        <div className="text-[4vw] font-normal text-neutral-600 dark:text-neutral-400 font-1 leading-none mix-blend-difference">
          Build <FlipWords words={words} />
          <br />
          websites with{" "}
          <FlipWords words={tech} className="mix-blend-difference -z-10" />
        </div>

        <WordPullup
          text="I am a dedicated and innovative web developer with extensive experience in front-end development, animation, and database management. With a strong command of programming languages such as Java, Python, and JavaScript, I excel at creating seamless and interactive user experiences. My passion for technology and attention to detail drive my commitment to delivering high-quality, dynamic websites and applications. By continuously expanding my skills in back-end development, I provide comprehensive and robust solutions to meet diverse project needs."
          className="text-[1.2vw] tracking-wide leading-snug drop-shadow-sm text-justify"
        />
        <div className="flex pl-10 text-[2vw] items-center gap-5">
          <LinkPreview
            url="https://www.nit.ac.in/"
            className="cursor-none  pointer-none"
          >
            <div className="bg-neutral-400/40 rounded-full p-[1.2vw] aspect-square flex items-center justify-center text-[1.6vw]">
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
          className="text-[1.4vw] font-bold drop-shadow-md leading-tight text-[#273B52] "
          delay={2}
        />

        <div className="flex gap-[2vw] items-center w-full justify-between flex-row-reverse">
          <Dock>
            <DockIcon>
              <Link
                target="_blank"
                href="https://github.com/DevNasim01"
                className="absolute h-full w-full rounded-full cursor-none"
              />
              <i className="fa-brands fa-github"></i>
            </DockIcon>

            <DockIcon>
              <i className="fa-brands fa-linkedin"></i>
            </DockIcon>

            <DockIcon>
              <Link
                target="_blank"
                href="https://www.instagram.com/sk.nasim__/"
                className="absolute h-full w-full rounded-full cursor-none"
              />
              <i className="fa-brands fa-instagram"></i>
            </DockIcon>
          </Dock>

          <Button
            text="download CV"
            href=""
            className="hover:text-white pointer-none"
          />
        </div>
      </div>
    </section>
  );
}
