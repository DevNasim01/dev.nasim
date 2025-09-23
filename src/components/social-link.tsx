import Link from "next/link";

const socials = [
  { href: "https://github.com/DevNasim01", icon: "fa-square-github" },
  { href: "https://www.instagram.com/sk.nasim__/", icon: "fa-instagram" },
  { href: "https://www.linkedin.com/in/sk-nasim-ali/", icon: "fa-linkedin" },
  { href: "https://x.com/SkNasim712152", icon: "fa-x-twitter" },
  { href: "https://www.facebook.com/profile.php?id=100044666708600", icon: "fa-square-facebook" },
];

export default function SocialLink() {
  return (
    <div className="flex gap-[2.4vw]">
      {socials.map((social) => (
        <Link
          key={social.href}
          target="_blank"
          href={social.href}
          className="lg:text-[2.3vw] text-[4.7vw] opacity-70 lg:hover:opacity-100 transition-all lg:hover:scale-125 cursor-none duration-300 pointer-inner-none-2"
        >
          <i className={`fa-brands ${social.icon}`}></i>
        </Link>
      ))}
    </div>
  );
}
