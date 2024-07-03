import { MagicCard, MagicContainer } from "@/components/magicui/magic-card";
export default function Skills() {
  return (
    <MagicContainer className="w-full pl-20 flex flex-col gap-2.5 py-24">
      <MagicContainer className="flex w-full gap-2.5">
        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/js.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">javascript</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/typescript.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">TypeScript</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/java.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">java</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/python.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">python</p>
        </MagicCard>
      </MagicContainer>

      <MagicContainer className="flex w-full gap-2.5">
        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/react.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">react.js</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/nextjs.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">next.js</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/nodejs.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">node.js</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/express.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">express.js</p>
        </MagicCard>
      </MagicContainer>

      <MagicContainer className="flex w-full gap-2.5">
        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/mongo-db.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">MongoDB</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/firebase.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">firebase</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/tailwind.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">tailwind</p>
        </MagicCard>

        <MagicCard
          size={250}
          spotlightColor="#0e056d"
          className="flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden p-8 shadow-2xl "
        >
          <img
            src="/scss.svg"
            alt="TypeScript"
            className="h-14 w-14 hover:bg-slate-100 hover:scale-110 transition-all drop-shadow-lg duration-300"
          />
          <div className="absolute hover:bg-slate-100 -z-10 h-full w-full transition-colors duration-300"></div>
          <p className="font-mono py-2 capitalize">scss</p>
        </MagicCard>
      </MagicContainer>
    </MagicContainer>
  );
}
