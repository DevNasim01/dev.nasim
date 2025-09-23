import Image from "next/image";
import AnimatedLine from "./AnimatedLine";
import ImageParallex from "./img-parallex-section";
import useIsMobile from "@/hooks/useIsMobile";
import dynamic from "next/dynamic";

const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });
const WordPullup = dynamic(() => import("./wordPullup"), { ssr: false });
const LetterPullup = dynamic(() => import("./LetterPullup"), { ssr: false });
const Detication = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <section id="detication"
        className="bg-[#212321] pb-[15vw] lg:pt-[7vw] relative flex flex-col justify-center -top-1 items-center overflow-hidden pointer-org"
      >
        <div className="w-3/4 flex h-[70vh] md:h-[90vh] lg:h-[95vh] flex-col lg:flex-row">
          <div className="lg:h-full w-full flex flex-col items-center justify-center lg:items-start lg:mt-[10vw] relative gap-5 lg:gap-0 lg:flex-row">
            {!isMobile && <ImageParallex className="h-[35%] w-1/2 rounded-3xl relative overflow-hidden">
              <Image
                height={400}
                width={400}
                src="/img-3.webp"
                alt="img"
                className="h-[120%] w-full object-cover pointer-inner-none absolute top-0 left-0 parallax-content will-change-transform"
              />
            </ImageParallex>}
            <h1 className="lg:absolute bottom-0 left-0 z-10 mb-5 lg:my-0">
              {isMobile ? <>
              <FadeIn className="text-[#DDDDDD] font-bold text-[12vw] leading-none uppercase font-1 text-center">Develop with</FadeIn>
              <FadeIn className="text-[#DDDDDD] font-bold text-[12vw] relative -top-2 uppercase font-1 text-center">Passion</FadeIn>
              </> : <>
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
              </>}
            </h1>
          </div>

          <ImageParallex className="h-full w-full rounded-xl relative overflow-hidden lg:rounded-3xl">
            <Image
              src="/img-4.webp"
              alt="img"
              width={500}
              height={400}
              className="h-[140%] lg:h-[120%] w-full pointer-inner-none absolute top-0 left-0 parallax-content aspect-square will-change-transform"
            />
          </ImageParallex>
        </div>
        <div className="mt-[18vw] w-full">
          <AnimatedLine color="#FE5D2F" />
        </div>
        <div className="lg:w-[45%] 2xl:w-[60%] mt-[10vw] px-10 md:px-16 lg:px-0">
          {isMobile ? <FadeIn>
            <p className="text-[#DDDDDD] text-[3.4vw] font-2 drop-shadow-sm text-center">Building software is more than just a job. it&apos;s a craft that I approach with enthusiasm and dedication. Every line of code is written with a commitment to excellence, ensuring that each project is not only functional but also elegant and efficient. My goal is to create digital experiences that resonate with users and stand the test of time, reflecting the passion and care that goes into every aspect of development.</p>
          </FadeIn> : <WordPullup
            text="Building software is more than just a job. it&apos;s a craft that I approach with enthusiasm and dedication. Every line of code is written with a commitment to excellence, ensuring that each project is not only functional but also elegant and efficient. My goal is to create digital experiences that resonate with users and stand the test of time, reflecting the passion and care that goes into every aspect of development."
            className="text-[#DDDDDD] text-[1.2vw] 2xl:text-[1.5vw]"
          />} 
        </div>
      </section>
    </>
  );
};

export default Detication;
