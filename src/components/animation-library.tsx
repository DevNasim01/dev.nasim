import useIsMobile from "@/hooks/useIsMobile";
import TextParallex from "./text-parallax";
import dynamic from "next/dynamic";

const ReadMoreParagraph = dynamic(() => import("./ReadMoreParagraph"), { ssr: false });
const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });
const WordPullup = dynamic(() => import("./wordPullup"), { ssr: false });
const LetterPullup = dynamic(() => import("./LetterPullup"), { ssr: false });


export default function AnimationLibrary(){
  const isMobile = useIsMobile();
    return(
        <>
         <div className="lg:py-10 lg:px-28 px-10">

        {isMobile ? <>
        <FadeIn y={false}><h1 className="text-[8vw] font-1">Other animation libraries</h1></FadeIn>
          <FadeIn className="text-[3.2vw] leading-snug lowercase font-2" ><ReadMoreParagraph word={15} text="Experience cutting-edge animations on our modern website, where we seamlessly integrate Lenis for smooth scrolling, GSAP for powerful animations, Framer Motion for dynamic transitions, and Locomotive Scroll for enhanced scroll interactions, creating an engaging and visually captivating experience."/></FadeIn>
        </> : <>
        
          <LetterPullup
          words="Other animation librays"
          className="text-[4vw] 2xl:text-[5vw] font-bold lg:pb-3 pb-1"
          stagger={0.01}
        /> <WordPullup
          text="Experience cutting-edge animations on our modern website, where we seamlessly integrate Lenis for smooth scrolling, GSAP for powerful animations, Framer Motion for dynamic transitions, and Locomotive Scroll for enhanced scroll interactions, creating an engaging and visually captivating experience."
          className="text-[1.2vw] 2xl:text-[1.5vw] leading-snug lowercase"
          stagger={0.01}
        />
        
        </>}
      </div>
      <TextParallex />
        </>
    )
}