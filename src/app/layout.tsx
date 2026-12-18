import type { Metadata, Viewport } from "next";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Preloader from "@/components/ui/Preloader";
import DesktopNotice from "@/components/ui/DesktopNotice";

export const metadata: Metadata = {
  title: "devNasim — Sk Nasim Ali | Web Developer & Software Engineer",
  description:
    "Portfolio of Sk Nasim Ali (devNasim) — Full-stack MERN and Next.js web developer focused on fast interfaces, clean architecture, and smooth motion.",
  keywords: [
    "Sk Nasim Ali",
    "devNasim",
    "Web Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "GSAP",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Sk Nasim Ali" }],
  openGraph: {
    title: "devNasim — Sk Nasim Ali | Web Developer & Software Engineer",
    description:
      "Turning ideas into interactive realities. Explore featured projects, technical stack, and software engineering work by Sk Nasim Ali.",
    type: "website",
    locale: "en_US",
    siteName: "devNasim",
  },
  twitter: {
    card: "summary_large_image",
    title: "devNasim — Sk Nasim Ali | Web Developer & Software Engineer",
    description:
      "Turning ideas into interactive realities. Explore projects, engineering stack, and motion craft.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#273B52",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-[#F2F4F7] text-[#212321] selection:bg-[#273B52] selection:text-[#F7FCFE]">
        <Preloader />
        <ScrollProgress />
        <LenisProvider>{children}</LenisProvider>
        <DesktopNotice />
      </body>
    </html>
  );
}
