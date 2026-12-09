import { TapedPortraitNotes } from "@/components/TapedPortraitNotes";
import { HeroSignature } from "./HeroSignature";
import { HeroSticker } from "./HeroSticker";
import styles from "../home.module.css";

const toolStickers = [
  { artwork: "unreal", label: "Unreal Engine", angle: -5, peelDepth: 41 },
  { artwork: "unity", label: "Unity", angle: 4, peelDepth: 30 },
  { artwork: "maya", label: "Autodesk Maya", angle: -2 },
  { artwork: "blender", label: "Blender", angle: 6, peelDepth: 38 },
];

const portraitStickers = [
  { artwork: "duke", label: "Duke University on the résumé", angle: 3, peelDepth: 36, href: "/resume" },
  { artwork: "2bd", label: "2BD Studios website case study", angle: -4, peelDepth: 39, href: "/work/2bd-studios-website" },
];

export function PortfolioHero() {
  return (
    <header id="home-hero" className={styles.hero}>
      <div className={styles.heroGrid}>
        <div className={styles.intro}>
          <p className={styles.greeting}>hey! <span aria-hidden="true">👋</span></p>
          <HeroSignature />
          <svg className={styles.underline} viewBox="0 0 450 23" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 9C43 30 65 0 100 10S161 28 209 11 255 4 291 12 333 13 354 7 390 6 408 13 434 17 447 9" />
          </svg>
          <div className={styles.introMeasure}>
            <p>I combine code, design, and storytelling to create playful experiences that invite curiosity and connection in both physical and virtual spaces.</p>
          </div>
          <ul className={styles.toolStickers} aria-label="Creative tools">
            {toolStickers.map((sticker) => (
              <li key={sticker.artwork}><HeroSticker {...sticker} /></li>
            ))}
          </ul>
        </div>
        <TapedPortraitNotes layout="home">
          {portraitStickers.map((sticker) => (
            <div key={sticker.artwork} className={styles.portraitSticker} data-artwork={sticker.artwork}>
              <HeroSticker {...sticker} />
            </div>
          ))}
        </TapedPortraitNotes>
      </div>
      <a href="#selected-works" className={styles.scrollCue} aria-label="Scroll to Selected Works">
        <svg viewBox="0 0 36 46" aria-hidden="true"><path d="M17 3c3 12 3 27 0 37m-10-11 10 12 12-13" /></svg>
      </a>
    </header>
  );
}
