import type { Metadata } from "next";

import { PortfolioHero } from "./components/PortfolioHero";
import { RecentWorks } from "./components/RecentWorks";
import { TeaChatSection } from "./components/TeaChatSection";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Vivianna Mo | Creative Portfolio",
};

export default function HomePage() {
  return (
    <div className={styles.home}>
      <PortfolioHero />
      <RecentWorks id="selected-works" />
      <TeaChatSection />
    </div>
  );
}
