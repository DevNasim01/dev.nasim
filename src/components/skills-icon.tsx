import { MagicCard, MagicContainer } from "@/components/magicui/magic-card";
export default function SkillsIcone() {
  return (
    <MagicContainer className="w-full pl-20 flex flex-col gap-2.5 pt-[6vw] pb-[8vw]">
      <MagicContainer className="flex w-full gap-2.5">
        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/js.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">javascript</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/typescript.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">TypeScript</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/java.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">java</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/python.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">python</p>
        </MagicCard>
      </MagicContainer>

      <MagicContainer className="flex w-full gap-2.5">
        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/react.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">react.js</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/nextjs.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">next.js</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/nodejs.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">node.js</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/express.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">express.js</p>
        </MagicCard>
      </MagicContainer>

      <MagicContainer className="flex w-full gap-2.5">
        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/mongo-db.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">MongoDB</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/firebase.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">firebase</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/tailwind.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">tailwind</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full pointer flex-col items-center justify-center overflow-hidden p-[2.3vw] 2xl:p-[2.8vw] shadow-2xl "
        >
          <img
            src="/scss.svg"
            alt="img"
            className="h-[4vw] w-[4vw] hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize text-[1vw] 2xl:text-[1.3vw]">scss</p>
        </MagicCard>
      </MagicContainer>
    </MagicContainer>
  );
}
