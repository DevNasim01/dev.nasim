import Link from "next/link";
import AnimatedLine from "./AnimatedLine";
import Button from "./button";
import { FlipWords } from "./ui/flip-words";
import { LinkPreview } from "./ui/link-preview";
import useIsMobile from "@/hooks/useIsMobile";
import dynamic from "next/dynamic";
import Image from "next/image";

const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });
const WobbleCard = dynamic(() => import("./ui/wobble-card"), { ssr: false });
const WordPullup = dynamic(() => import("./wordPullup"), { ssr: false });
const ImageParallex = dynamic(() => import("./img-parallex-section"), {
  ssr: false,
});
const Dock = dynamic(() => import("./magicui/dock").then((mod) => mod.Dock), {
  ssr: false,
});
const DockIcon = dynamic(
  () => import("./magicui/dock").then((mod) => mod.DockIcon),
  { ssr: false }
);
const LetterPullup = dynamic(() => import("./LetterPullup"), { ssr: false });

export default function About() {
  const isMobile = useIsMobile();
  const words = ["Versatile", "Safe", "Scalable", "Fast"];
  const tech = ["JavaScript", "TypeScript", "React.js", "Next.js"];

  return (
    <section
      id="about"
      className="w-full flex flex-col-reverse lg:flex-row bg-transparent relative overflow-hidden py-10 lg:py-[6vw]"
    >
      <div className=" w-full lg:w-[70%] flex px-16 md:px-52 md:mr-10 lg:px-0 items-center justify-center pt-5 lg:pt-0 gap-2">
        {isMobile ? (
          <>
            <div className=" w-[30%] md:w-[40%] flex items-center flex-col text-base md:text-3xl justify-center md:justify-end md:items-end gap-2 py-5">
              <FadeIn y={false}>
                <Link
                  target="_blank"
                  href="https://github.com/DevNasim01"
                  className="rounded-full cursor-none bg-neutral-400/40 h-12 w-12 md:h-24 md:w-24 flex justify-center items-center drop-shadow-lg"
                >
                  <i className="fa-brands fa-github"></i>
                </Link>
              </FadeIn>

              <FadeIn y={false}>
                <Link
                  target="_blank"
                  href={"https://www.linkedin.com/in/sk-nasim-ali/"}
                  className="rounded-full cursor-none bg-neutral-400/40 h-12 w-12 md:h-24 md:w-24 flex justify-center items-center drop-shadow-lg"
                >
                  <i className="fa-brands fa-linkedin"></i>
                </Link>
              </FadeIn>

              <FadeIn y={false}>
                <Link
                  target="_blank"
                  href="https://www.instagram.com/sk.nasim__/"
                  className="rounded-full cursor-none bg-neutral-400/40 h-12 w-12 md:h-24 md:w-24 flex justify-center items-center drop-shadow-lg"
                >
                  <i className="fa-brands fa-instagram"></i>
                </Link>
              </FadeIn>
            </div>

            <ImageParallex className="h-[30vh] w-full relative overflow-hidden rounded-xl">
              <Image
               height={400}
               width={400}
                src="/assets/me-2.jpg"
                alt="img"
                className="h-[150%] w-full pointer-inner-none absolute top-0 left-0 parallax-content object-center object-cover opacity-90"
              />
            </ImageParallex>
          </>
        ) : (
          <WobbleCard containerClassName="h-[50svh] w-1/2 pointer bg-transparent drop-shadow-2xl">
            {""}
          </WobbleCard>
        )}
      </div>

      <div className="w-full h-full flex flex-col justify-center gap-5 md:gap-8 lg:gap-[1vw] lg:pr-16 items-center text-center lg:text-left px-10 md:px-16 lg:px-0 lg:items-start">
        <div className="text-2xl md:text-5xl lg:text-[4vw] font-normal text-neutral-600 dark:text-neutral-400 font-1 leading-none">
          Build <FlipWords words={words} />
          <br />
          websites with{" "}
          <FlipWords words={tech} className="mix-blend-difference" />
        </div>

        {isMobile ? (
          <FadeIn>
            <p className="text-[3.5vw] md:text-[2.6vw] text-center tracking-wide leading-snug drop-shadow-sm font-2">
              {" "}
              I am a dedicated and innovative web developer with extensive
              experience in front-end development, animation, and database
              management. With a strong command of programming languages such as
              Java, Python, and JavaScript, I excel at creating seamless and
              interactive user experiences. My passion for technology and
              attention to detail drive my commitment to delivering
              high-quality, dynamic websites and applications. By continuously
              expanding my skills in back-end development, I provide
              comprehensive and robust solutions to meet diverse project needs.
            </p>
          </FadeIn>
        ) : (
          <WordPullup
            text="I am a dedicated and innovative web developer with extensive experience in front-end development, animation, and database management. With a strong command of programming languages such as Java, Python, and JavaScript, I excel at creating seamless and interactive user experiences. My passion for technology and attention to detail drive my commitment to delivering high-quality, dynamic websites and applications. By continuously expanding my skills in back-end development, I provide comprehensive and robust solutions to meet diverse project needs."
            className="text-[1.2vw] 2xl:text-[1.4vw] tracking-wide leading-snug drop-shadow-sm"
          />
        )}

        <div className="flex lg:pl-10 items-center gap-2 md:gap-5 justify-center lg:justify-start">
          <LinkPreview
            url="https://www.nit.ac.in/"
            className="cursor-none  pointer-none"
          >
            <div className="bg-neutral-400/40 rounded-full p-[3vw] lg:p-[1.2vw] aspect-square flex items-center justify-center text-base md:text-2xl lg:text-[1.6vw]">
              <i className="fa-solid fa-building-columns"></i>
            </div>
          </LinkPreview>
          <div className="w-fit pr-10 lg:pr-0">
            {isMobile ? (
              <FadeIn y={false}>
                {" "}
                <h1 className="text-xl md:text-5xl font-1 leading-none text-left">
                  Narula Institute of Technology
                </h1>
              </FadeIn>
            ) : (
              <LetterPullup
                words="Narula Institute of Technology"
                stagger={0.01}
                className="text-[2.5vw]"
              />
            )}
            <AnimatedLine padding={false} />
          </div>
        </div>

        {isMobile ? (
          <FadeIn>
            <p className="text-[3.6vw] md:text-[3.2vw] font-2 font-bold drop-shadow-md leading-tight text-[#273B52] ">
              Currently pursuing Bachelor&apos;s of Computer Applications (BCA),
              demonstrating my commitment to continuous learning and academic
              excellence in the field of technology.
            </p>
          </FadeIn>
        ) : (
          <WordPullup
            text="Currently pursuing Bachelor's of Computer Applications (BCA), demonstrating my commitment to continuous learning and academic excellence in the field of technology."
            className="2xl:text-[1.5vw] font-semibold drop-shadow-sm"
            delay={2}
          />
        )}

        <div className="flex lg:gap-[2vw] items-center w-full lg:justify-between lg:flex-row-reverse">
          {!isMobile && (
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
                <Link
                  target="_blank"
                  href="https://www.linkedin.com/in/sk-nasim-ali/"
                  className="absolute h-full w-full rounded-full cursor-none"
                />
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
          )}

          <Button
            text="download Resume"
            href="/assets/Resume.pdf"
            download
            className="hover:text-white pointer-none"
          ></Button>
        </div>
      </div>
    </section>
  );
}
