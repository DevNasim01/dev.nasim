import Link from "next/link";
import AnimatedLine from "./AnimatedLine";
import FadeIn from "./fade-in";

const contacts = [
  {
    icon: "fa-brands fa-whatsapp",
    text: "9883796128",
    link: "https://wa.me/9883796128?text=Hello%2C%20I%20am%20Sk%20Nasim%20Ali.",
  },
  {
    icon: "fa-solid fa-paper-plane",
    text: "sknasimpc@gmail.com",
    link: "https://mail.google.com/mail/?view=cm&fs=1&to=sknasimpc@gmail.com&body=Hello%2C%20I%20am%20Sk%20Nasim%20Ali",
  },
];

function ContactItem({ icon, text, link }: { icon: string; text: string; link: string }) {
  return (
    <FadeIn className="flex items-center">
      <div className="font-2 flex items-center gap-2 group px-2 pointer-inner-none-2">
        <i className={`fa-solid fa-circle-dot text-[#D8D8D8] text-[3vw] lg:text-[1vw]`}></i>
        <Link href={link} target="_blank" className="lg:hidden">
          {text}
        </Link>
        <span className="lg:block hidden relative">
          {text}
          <Link
            href={link}
            target="_blank"
            className="flex h-full absolute right-0 top-0 text-[1.6vw] items-center scale-0 group-hover:translate-x-[150%] group-hover:scale-125 cursor-none transition-all duration-300 hover:drop-shadow-lg py-2 wp"
          >
            <i className={icon}></i>
          </Link>
        </span>
      </div>
    </FadeIn>
  );
}

export default function Contact() {
  return (
    <div id="contact" className="h-[90%] md:h-full w-full flex flex-col gap-[1.5vw] relative">
      <FadeIn y={false} className="lg:text-[5vw] text-[10vw] font-1 font-extrabold text-nowrap leading-none text-[#273B52] mt-[5vw]">
        Say something
      </FadeIn>
      <AnimatedLine padding={false} color="#273B52" />

      <div className="mt-[15vw] lg:mt-[8vw] pl-[5vw] text-[4vw] md:text-[3vw] lg:text-[1.2vw] 2xl:text-[1.8vw] flex flex-col gap-1">
        {contacts.map((c) => (
          <ContactItem key={c.text} {...c} />
        ))}
      </div>

      <div className="text-[#D8D8D8] font-1 uppercase text-[18vw] md:text-[14vw] lg:text-[10vw] font-extrabold leading-none absolute text-right top-0 right-0 w-full h-full flex flex-col items-end justify-end pb-[2vw] -z-10">
        <span className="relative lg:-bottom-14 -bottom-6">
          <span className="relative -right-5 lg:-right-10">let</span>
          <span className="font-mono leading-none whitespace-nowrap relative -right-3 lg:-right-5">
            &apos;
          </span>
          s
        </span>
        <span className="relative lg:-bottom-6 -bottom-3">Work</span>
        <span>togather</span>
      </div>
    </div>
  );
}
