import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import { Navbar } from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { Footer } from "@/components/Footer";
import { FaWhatsapp } from "react-icons/fa";
import { GoPeople } from "react-icons/go";
import { IoMailOutline } from "react-icons/io5";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BakingAI | India's Top AI Marketing Agency",
  description:
    "Baking AI is your AI marketing partner. We drive growth, sales, and revenue for businesses using innovative, data-driven strategies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/BAKING-AI-logo-fevicn.png" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ClientBody>
          <Navbar />
          <div className=" flex-col fixed w-10 h-fit border border-black rounded-tl-lg rounded-bl-lg right-0 top-[60vh] lg:top-52 color-black text-center z-50 bg-white flex justify-center items-center">
            <a
              href="/connect"
              target="_blank"
              aria-label="connect"
              className="hover:scale-[1.5] transition-all duration-300"
            >
              <GoPeople className="m-2 w-6 h-6 lg:w-4 lg:h-4 " />
            </a>
            <a
              href="https://wa.me/916006836715"
              target="_blank"
              aria-label="Chat on WhatsApp"
              className="hover:scale-[1.5] transition-all duration-300"
            >
              <FaWhatsapp className="m-2 w-6 h-6 lg:w-4 lg:h-4" />
            </a>
            <a
              href="mailto:hello@bakingai.com"
              target="_blank"
              aria-label="send mail"
              className="hover:scale-[1.5] transition-all duration-300"
            >
              <IoMailOutline className="m-2 w-6 h-6 lg:w-4 lg:h-4" />
            </a>
          </div>
          {children}
          <Toaster />
          <Footer />
        </ClientBody>
      </body>
    </html>
  );
}
