import LetterPullup from "./LetterPullup";
import WordPullup from "./wordPullup";
import Button from "./button";
import { HoverEffect } from "./ui/card-hover-effect";
import Contact from "./contact";
import ImageParallex from "./img-parallex-section";



export default function Projects() {
  return (
    <>
      <div id="project" className="w-full flex justify-center flex-col overflow-hidden items-center text-center gap-[1vw] z-20">
        <div className="mt-[10vw]">
          <LetterPullup
            words="FEATURED"
            className="font-bold text-[14vw] lg:text-[12vw] text-[#273B52]"
          />
          <LetterPullup
            words="PROJECTS"
            className="font-bold text-[14vw] lg:text-[12vw] relative -top-[2.7vw] text-[#273B52]"
          />
        </div>

        <div className="lg:w-[35%] w-2/3">
          <WordPullup
            text="Learn more about the projects I&apos;ve successfully builded with latest teachnology and featurs."
            className="!text-center text-[3vw] lg:text-[1.5vw] text-[#273B52] font-bold "
            centered
          />
        </div>

        <Button
          text="discover all projects"
          className="hover:text-[#F5F5F5] mt-[2vw] pointer-none"
          href="https://github.com/DevNasim01?tab=repositories"
        />
      </div>

      <section className="w-full my-[6vw] lg:h-[75dvh]">
        <HoverEffect />
      </section>

      <section className="w-full h-dvh rounded-t-3xl mt-[2vw] mb-[5vw] px-[3vw] flex gap-[1.5vw] flex-col lg:flex-row">
      <ImageParallex className="h-full w-full overflow-hidden  relative rounded-lg lg:rounded-xl pointer bg-red-200">
          <img
            src="/pr-1.webp"
            alt=""
            className="absolute h-[140%] lg:h-[120%] lg:w-[120%] w-full top-0 left-0 parallax-content object-cover"
          />
        </ImageParallex>

        
      <Contact />
      </section>
    </>
  );
}
