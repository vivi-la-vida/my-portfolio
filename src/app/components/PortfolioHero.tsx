import { TapedPortraitNotes } from "@/components/TapedPortraitNotes";
import { HeroMiniCarousel } from "./HeroMiniCarousel";
import styles from "../home.module.css";

export function PortfolioHero() {
  return (
    <header id="home-hero" className={styles.hero}>
      <div className={styles.heroGrid}>
        <div className={styles.intro}>
          <p className={styles.greeting}>hey!</p>
          <h1>{"I'm Vivianna Mo"}</h1>
          <svg className={styles.underline} viewBox="0 0 450 23" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 9C43 30 65 0 100 10S161 28 209 11 255 4 291 12 333 13 354 7 390 6 408 13 434 17 447 9" />
          </svg>
          <div className={styles.introMeasure}>
            <p>I combine code, design, and storytelling to create playful experiences that invite curiosity and connection in both physical and virtual spaces.</p>
            <HeroMiniCarousel />
          </div>
        </div>
        <TapedPortraitNotes layout="home" />
      </div>
      <a href="#selected-works" className={styles.scrollCue} aria-label="Scroll to Selected Works">
        <svg viewBox="0 0 36 46" aria-hidden="true"><path d="M17 3c3 12 3 27 0 37m-10-11 10 12 12-13" /></svg>
      </a>
    </header>
  );
}
