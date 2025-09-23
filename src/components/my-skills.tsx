import useIsMobile from "@/hooks/useIsMobile";
import { TracingBeam } from "./ui/tracing-beam";
import dynamic from "next/dynamic";
import Circle from "./circale";
import Image from "next/image";

const SkillsIcone = dynamic(() => import("./skills-icon"), { ssr: false });
const Tools = dynamic(() => import("./tools"), { ssr: false });
const FadeIn = dynamic(() => import("./fade-in"), { ssr: false });
const WordPullup = dynamic(() => import("./wordPullup"), { ssr: false });
const LetterPullup = dynamic(() => import("./LetterPullup"), { ssr: false });

export default function My_Skills() {
  const isMobile = useIsMobile();

  return (
    <>
      <section
        id="skills"
        className="min-h-screen w-full px-10 md:px-16 lg:px-28 relative"
      >
        <div className="py-[4vw]">
          {isMobile ? (
            <>
              <FadeIn y={false}>
                <h1 className="text-[8vw] font-1">Languages and Frameworks</h1>
              </FadeIn>
              <FadeIn className="text-[3.2vw] font-2 leading-snug lowercase">
                Languages and frameworks fuel innovation. I leverage them to
                craft scalable, efficient, and impactful solutions for
                today&apos;s digital world.
              </FadeIn>
            </>
          ) : (
            <>
              <LetterPullup
                words="Languages and Frameworks"
                className="text-[4vw] pb-3 2xl:text-[5vw]"
                stagger={0.01}
              />
              <WordPullup
                text="Languages and frameworks go beyond mere tools; they are catalysts for innovation and progress. They empower individuals and organizations to envision, create, and implement transformative solutions. With expertise in versatile programming languages and robust frameworks, I leverage their power to drive efficiency, scalability, and excellence. Integrating advanced tools with strategic vision, I propel projects forward to achieve impactful outcomes in today's dynamic digital landscape."
                className="text-[1.2vw] 2xl:text-[1.5vw] leading-snug lowercase"
                stagger={0.01}
              />
            </>
          )}
        </div>
        <TracingBeam>
          {isMobile ? (
            <FadeIn
              y={false}
              className="grid w-full pl-14 md:pl-40 md:pr-20 pr-8 pt-12 font-1 text-xl gap-2 md:gap-5"
              stagger={0.25}
            >
              {[
                { src: "/js.svg", alt: "JavaScript", label: "JavaScript" },
                {
                  src: "/typescript.svg",
                  alt: "TypeScript",
                  label: "TypeScript",
                },
                { src: "/java.svg", alt: "Java", label: "Java" },
                { src: "/python.svg", alt: "Python", label: "Python" },
                { src: "/react.svg", alt: "React", label: "React" },
                { src: "/next.svg", alt: "Next.js", label: "Next.js" },
                { src: "/nodejs.svg", alt: "Node.js", label: "Node.js" },
                { src: "/express.svg", alt: "Express.js", label: "Express.js" },
                { src: "/mongo-db.svg", alt: "MongoDB", label: "MongoDB" },
                { src: "/firebase.svg", alt: "Firebase", label: "Firebase" },
                {
                  src: "/tailwind.svg",
                  alt: "Tailwind CSS",
                  label: "Tailwind CSS",
                },
                { src: "/scss.svg", alt: "SCSS", label: "SCSS" },
              ].map((item) => (
                <Circle key={item.label} className="justify-start border">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={200}
                    height={200}
                    className="h-7 w-10 md:h-20 md:w-20 border-r-2 px-2 md:px-3"
                  />
                  <p className="font-mono capitalize text-xs md:text-xl md:pl-3">
                    {item.label}
                  </p>
                </Circle>
              ))}
            </FadeIn>
          ) : (
            <SkillsIcone />
          )}
        </TracingBeam>

        <div className="my-[3.5vw]">
          {isMobile ? (
            <>
              <FadeIn y={false}>
                <h1 className="text-[8vw] font-1 mt-8">Technology and Tools</h1>
              </FadeIn>
              <FadeIn className="text-[3.2vw] leading-snug lowercase font-2">
                In today&apos;s digital era, tools like VS Code and Git drive
                productivity and seamless collaboration. Harnessing them
                accelerates development, optimizes resources, and delivers
                transformative solutions for a dynamic global market.
              </FadeIn>
            </>
          ) : (
            <>
              <LetterPullup
                words="Technology and Tools"
                className="text-[4vw] 2xl:text-[5vw] font-bold lg:pb-3 pb-1"
                stagger={0.01}
              />

              <WordPullup
                text="In today's digital landscape, technology and tools form the backbone of efficient and innovative workflows. From versatile integrated development environments like VS Code to powerful version control systems such as Git, these tools are indispensable for driving productivity and ensuring seamless collaboration. By harnessing the power of these tools, professionals can accelerate development cycles, optimize resource utilization, and deliver transformative solutions that meet the demands of a dynamic global market."
                className="text-[1.2vw] 2xl:text-[1.5vw] leading-snug lowercase"
                stagger={0.01}
              />
            </>
          )}
        </div>
      </section>
      <Tools />
    </>
  );
}
