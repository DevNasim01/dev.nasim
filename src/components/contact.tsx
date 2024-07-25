import Link from "next/link";
import AnimatedLine from "./AnimatedLine";

export default function Contact() {
  return (
    <div id="contact" className="h-full w-full flex flex-col gap-[1.5vw] relative">
      <h1 className="text-[5vw] font-1 font-extrabold text-nowrap leading-none text-[#273B52] mt-[5vw]">
        Say something
      </h1>
      <AnimatedLine padding={false} color="#273B52" />
      <div className="mt-[5vw] pl-[5vw] text-[1.2vw] flex flex-col gap-1">
       <div className="flex items-center">
       <div className="font-2 flex items-center gap-2 group px-2  pointer-inner-none-2">
          <i className="fa-solid fa-circle-dot text-[#D8D8D8] text-[1vw]"></i>
          <span className="font-2 font-bold"> 91+</span>
          <span className="relative">
            9883796128
            <Link href={'https://wa.me/9883796128?text=Hello%2C%20I%20am%20Sk%20Nasim%20Ali.'} target="_blank" className="h-full absolute right-0 top-0 text-[1.6vw] flex items-center scale-0 group-hover:translate-x-[150%] group-hover:scale-125 cursor-none transition-all duration-300 hover:drop-shadow-lg py-2 wp">
              <i className="fa-brands fa-whatsapp"></i>
            </Link>
          </span>
        </div>
       </div>
        
        <div className="flex items-center">
    <div className="font-2 inline-flex items-center gap-2 group px-2 pointer-inner-none-2">
          <i className="fa-solid fa-circle-dot text-[#D8D8D8] text-[1vw]"></i>
          <span className="relative">
            sknasimpc@gmail.com
            <Link href={'https://mail.google.com/mail/?view=cm&fs=1&to=sknasimpc@gmail.com&body=Hello%2C%20I%20am%20Sk%20Nasim%20Ali'} target="_blank" className="h-full absolute right-0 top-0 text-[1.5vw] flex items-center scale-0 group-hover:translate-x-[150%] group-hover:scale-125 cursor-none transition-all duration-300 hover:drop-shadow-lg py-2 wp">
              <i className="fa-solid fa-paper-plane"></i>
            </Link>
          </span>
        </div>
        </div>

        <div className="flex items-center md:hidden">
    <div className="font-2 inline-flex items-center gap-2 group px-2 pointer-inner-none-2">
          <i className="fa-solid fa-circle-dot text-[#D8D8D8] text-[1vw]"></i>
          <span className="relative">
            sknasimpc@gmail.com
            <Link href={'tel:+1234567890'} target="_blank" className="h-full absolute right-0 top-0 text-[1.5vw] flex items-center scale-0 group-hover:translate-x-[150%] group-hover:scale-125 cursor-none transition-all duration-300 hover:drop-shadow-lg py-2 wp">
              <i className="fa-solid fa-paper-plane"></i>
            </Link>
          </span>
        </div>
        </div>
      </div>

      <div className="text-[#D8D8D8] font-1 uppercase text-[10vw] font-extrabold leading-none absolute text-right top-0 right-0 w-full h-full flex flex-col items-end justify-end pb-[2vw] -z-10">
        <span className="relative -bottom-14">
          <span className="relative -right-10">let</span>
          <span className="font-mono leading-none whitespace-nowrap relative -right-5">
            &apos;
          </span>
          s
        </span>
        <span className="relative -bottom-6">Work</span>
        <span>togather</span>
      </div>
    </div>
  );
}
