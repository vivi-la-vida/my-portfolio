import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PortfolioNavigation } from "@/components/portfolio/PortfolioNavigation";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import "./portfolio.css";
import "./globals.css";

const assets = "https://cdn.prod.website-files.com/67097c8973b17c9359b39d03";

export const metadata: Metadata = {
  icons: {
    icon: `${assets}/671c690e1dd15b87dab808a9_logosmall.jpg`,
    apple: `${assets}/671c6915417e32ecf0214e3d_logomini.jpg`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://cdn.prod.website-files.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* This stylesheet is shared by every route through the App Router layout. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Roboto:wght@300;400;500;600;700&family=Varela+Round&display=swap"
        />
      </head>
      <body>
        <PortfolioNavigation />
        <main id="main-content">{children}</main>
        <PortfolioFooter />
      </body>
    </html>
  );
}
