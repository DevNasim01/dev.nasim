import LetterPullup from "./LetterPullup";
import SkillsIcone from "./skills-icon";
import { Tools } from "./tools";
import { TracingBeam } from "./ui/tracing-beam";
import WordPullup from "./wordPullup";

export default function My_Skills(){
    return(
        <section id="skills" className="min-h-screen w-full px-28 relative">
        <div className="py-[4vw]">
          <LetterPullup
            words="Languages and Frameworks"
            className="text-[4vw] font-bold pb-3"
            stagger={0.01}
          />
          <WordPullup
            text="Languages and frameworks go beyond mere tools; they are catalysts for innovation and progress. They empower individuals and organizations to envision, create, and implement transformative solutions. With expertise in versatile programming languages and robust frameworks, I leverage their power to drive efficiency, scalability, and excellence. Integrating advanced tools with strategic vision, I propel projects forward to achieve impactful outcomes in today&apos;s dynamic digital landscape."
            className="text-[1.2vw] leading-snug lowercase"
            stagger={0.01}
          />
        </div>
        <TracingBeam>
          <SkillsIcone />
        </TracingBeam>

        <div className="my-[3.5vw]">
          <LetterPullup
            words="Technology and Tools"
            className="text-[4vw] font-bold pb-3"
            stagger={0.01}
          />
          <WordPullup
            text="In today&apos;s digital landscape, technology and tools form the backbone of efficient and innovative workflows. From versatile integrated development environments like VS Code to powerful version control systems such as Git, these tools are indispensable for driving productivity and ensuring seamless collaboration. By harnessing the power of these tools, professionals can accelerate development cycles, optimize resource utilization, and deliver transformative solutions that meet the demands of a dynamic global market."
            className="text-[1.2vw] leading-snug lowercase"
            stagger={0.01}
          />

          <Tools />
        </div>
      </section>
    )
}