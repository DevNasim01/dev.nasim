import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Tost = () => {
    const divRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Create a GSAP timeline to sequence animations
        const timeline = gsap.timeline();

        // Start hidden and slide into view after a 3-second delay
        timeline.set(divRef.current, { x: "150%" })  // Initial hidden position
            .to(divRef.current, {
                delay: 3.5,  // Wait for 3 seconds before starting
                duration: 1,
                x: "0%",
                ease: 'power3.in',
            })
            .to(barRef.current, {
                duration: 5,
                width: '100%',
                ease: 'power3.inOut',
            })
            .to(divRef.current, {
                duration: 1,
                x: "150%",
                ease: 'power3.Out',
            });

    }, []);

    return (
            <div ref={divRef} className="fixed top-8 right-5 px-4 bg-[#212321] font-2 font-extralight text-sm text-white z-[200] w-[60%] rounded leading-none py-5 border overflow-hidden border-[#f4f4f4]">
                Check out in <b className='font-1 text-base px-1 leading-none tracking-wide text-[#FE5D2F] drop-shadow-sm'>desktop <span className='font-2 font-semibold'>/</span> laptop</b> for the best experience.
                <div ref={barRef} className="absolute w-0 h-[0.2rem] bg-[#FE5D2F] top-0 left-0"></div>
            </div>
    );
};

export default Tost;
