import LetterPullup from "./LetterPullup";
import WordPullup from "./wordPullup";
import AnimatedLine from "./AnimatedLine";
import ImageParallex from "./img-parallex-section";

const Detication = () => {
  return (
    <>
      <section id="detication"
        className="section1 bg-[#212321] pb-[12vw] pt-[5vw] relative flex flex-col justify-center -top-1 items-center overflow-hidden pointer-org"
      >
        <div className="w-3/4 flex h-[95vh]">
          <div className="h-full w-full flex justify-center items-start mt-[10vw] relative">
            <ImageParallex className="h-[35%] w-1/2 rounded-3xl relative overflow-hidden">
              <img
                src="/img-3.webp"
                alt="img"
                className="h-[120%] w-full object-cover pointer-inner-none absolute top-0 left-0 parallax-content"
              />
            </ImageParallex>
            <h1 className="absolute bottom-0 left-0 z-10">
              <LetterPullup
                words="Develop with"
                className="text-[#DDDDDD] font-bold text-[12vw] leading-none uppercase"
                stagger={0.02}
              />
              <LetterPullup
                words="Passion"
                className="text-[#DDDDDD] font-bold text-[12vw] relative -top-5 uppercase"
                stagger={0.02}
              />
            </h1>
          </div>

          <ImageParallex className="h-full w-full relative overflow-hidden rounded-3xl">
            <img
              src="/img-4.webp"
              alt="img"
              className="h-[120%] w-full pointer-inner-none absolute top-0 left-0 parallax-content aspect-square"
            />
          </ImageParallex>
        </div>
        <div className="mt-[18vw] w-full">
          <AnimatedLine color="#FE5D2F" />
        </div>
        <div className="w-[45%] mt-[8vw]">
          <WordPullup
            text="Building software is more than just a job. it&apos;s a craft that I approach with enthusiasm and dedication. Every line of code is written with a commitment to excellence, ensuring that each project is not only functional but also elegant and efficient. My goal is to create digital experiences that resonate with users and stand the test of time, reflecting the passion and care that goes into every aspect of development."
            className="text-[#DDDDDD] text-[1.2vw]"
          />
        </div>
      </section>
    </>
  );
};

export default Detication;
