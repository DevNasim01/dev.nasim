import LetterPullup from "./LetterPullup";
import TextParallex from "./text-parallax";
import WordPullup from "./wordPullup";

export default function AnimationLibrary(){
    return(
        <>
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
        </>
    )
}