import { MagicCard, MagicContainer } from "@/components/magicui/magic-card";
import Image from "next/image";

const skills = [
  { src: "/js.svg", label: "JavaScript" },
  { src: "/typescript.svg", label: "TypeScript" },
  { src: "/java.svg", label: "Java" },
  { src: "/python.svg", label: "Python" },
  { src: "/react.svg", label: "React.js" },
  { src: "/nextjs.svg", label: "Next.js" },
  { src: "/nodejs.svg", label: "Node.js" },
  { src: "/express.svg", label: "Express.js" },
  { src: "/mongo-db.svg", label: "MongoDB" },
  { src: "/firebase.svg", label: "Firebase" },
  { src: "/tailwind.svg", label: "Tailwind CSS" },
  { src: "/scss.svg", label: "SCSS" },
];

export default function SkillsIcone() {
  // split skills into rows of 4 for layout
  const rows = [];
  for (let i = 0; i < skills.length; i += 4) {
    rows.push(skills.slice(i, i + 4));
  }

  return (
    <MagicContainer className="w-full pl-20 flex flex-col gap-2.5 pt-[6vw] pb-[8vw]">
      {rows.map((row, rowIndex) => (
        <MagicContainer key={rowIndex} className="flex w-full gap-2.5">
          {row.map((skill) => (
            <MagicCard
              key={skill.label}
              size={250}
              spotlightColor="#0e056d"
              className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl"
            >
              <Image
                height={400}
                width={400}
                src={skill.src}
                alt={skill.label}
                className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
              />
              <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
              <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">{skill.label}</p>
            </MagicCard>
          ))}
        </MagicContainer>
      ))}
    </MagicContainer>
  );
}
