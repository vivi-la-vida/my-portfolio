import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { PortfolioNavigation } from "@/components/portfolio/PortfolioNavigation";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import "./portfolio.css";
import "./globals.css";

const assets = "https://cdn.prod.website-files.com/67097c8973b17c9359b39d03";

const handwriting = localFont({
  src: "../storybook/fonts/Handwriting-Regular.ttf",
  variable: "--font-handwriting",
  display: "swap",
  declarations: [{ prop: "size-adjust", value: "145%" }],
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  weight: "variable",
});

export const metadata: Metadata = {
  icons: {
    icon: { url: `${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}/portfolio-icon.png`, type: "image/png" },
    apple: `${assets}/671c6915417e32ecf0214e3d_logomini.jpg`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${handwriting.variable} ${nunitoSans.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.prod.website-files.com" />
      </head>
      <body>
        <PortfolioNavigation />
        <main id="main-content">{children}</main>
        <PortfolioFooter />
      </body>
    </html>
  );
}
