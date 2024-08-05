import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Courser from "@/components/courser";
import Lenis from "@/components/Lenis";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "dev.nasim",
  description: "my protfolio websites",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={inter.className}>
        <div className="lg:hidden h-dvh w-full flex justify-center items-center font-1 text-center flex-col px-[20%] leading-none text-xl relative">
        <i className="fa-regular fa-face-sad-tear text-5xl mb-5"></i>
        The mobile version is currently under development. <br />
        <span className="font-2 leading-snug mt-4 text-sm font-medium">For the best experience, please view the site on a <b>desktop / laptop</b>.</span>
        <p className="absolute right-5 bottom-5 font-mono text-xs">feeling sorry!</p>
        </div>


        <div className="hidden lg:block">
        <Lenis><Courser />{children}</Lenis>
        </div>
        </body>
    </html>
  );
}
