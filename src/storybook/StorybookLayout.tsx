import type { Metadata } from "next";
import { Nunito_Sans, Patrick_Hand } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const handwriting = localFont({
  src: "./fonts/Handwriting-Regular.ttf",
  variable: "--font-handwriting",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-patrick-hand",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
});

export const metadata: Metadata = {
  title: "Vivanna Mo | Portfolio",
  description: "Vivanna Mo’s portfolio of selected work and creative projects.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${handwriting.variable} ${patrickHand.variable} ${nunitoSans.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
