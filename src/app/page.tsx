import type { Metadata } from "next";

import { PortfolioHero } from "./components/PortfolioHero";
import { RecentWorks } from "./components/RecentWorks";

export const metadata: Metadata = {
  title: "Vivianna Mo | Creative Portfolio",
};

export default function HomePage() {
  return (
    <>
      <PortfolioHero />
      <RecentWorks />
    </>
  );
}
