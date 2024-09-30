import Link from "next/link"
export default function SocialLink(){
    return(
        <div className="flex gap-[2.4vw]">
            <Link target="_blank"
              href="https://github.com/DevNasim01"
              className="lg:text-[2.3vw] text-[4.7vw] opacity-70 lg:hover:opacity-100 transition-all lg:hover:scale-125 cursor-none duration-300 pointer-inner-none-2"
            >
              <i className="fa-brands fa-square-github"></i>
            </Link>

            <Link target="_blank"
              href="https://www.instagram.com/sk.nasim__/"
              className="lg:text-[2.3vw] text-[4.7vw] opacity-70 lg:hover:opacity-100 transition-all lg:hover:scale-125 cursor-none duration-300 pointer-inner-none-2"
            >
              <i className="fa-brands fa-instagram"></i>
            </Link>

            <Link target="_blank"
              href="https://www.linkedin.com/in/sk-nasim-ali/"
              className="lg:text-[2.3vw] text-[4.7vw] opacity-70 lg:hover:opacity-100 transition-all lg:hover:scale-125 cursor-not-allowed pointer-events-none duration-300 pointer-inner-none-2"
            >
              <i className="fa-brands fa-linkedin"></i>
            </Link>

            <Link target="_blank"
              href="https://x.com/SkNasim712152"
              className="lg:text-[2.3vw] text-[4.7vw] opacity-70 lg:hover:opacity-100 transition-all lg:hover:scale-125 cursor-none duration-300 pointer-inner-none-2"
            >
              <i className="fa-brands fa-x-twitter"></i>
            </Link>

            <Link target="_blank"
              href="https://www.facebook.com/profile.php?id=100044666708600"
              className="lg:text-[2.3vw] text-[4.7vw] opacity-70 lg:hover:opacity-100 transition-all lg:hover:scale-125 cursor-none duration-300 pointer-inner-none-2"
            >
              <i className="fa-brands fa-square-facebook"></i>
            </Link>
          </div>
    )
}