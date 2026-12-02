import type { Metadata } from "next";
import { artworks, categories } from "./components/artworks";
import { PhotoStack } from "./components/PhotoStack";
import styles from "./sandbox.module.css";

const description = "A collection of some fun projects, experiments, and hobbies";

export const metadata: Metadata = {
  title: "Vivianna Mo | Sandbox",
  description,
};

export default function SandboxPage() {
  return (
    <div className={styles.sandbox}>
      <header className={styles.intro}>
        <div className={styles.eyebrow}><span>Sandbox</span></div>
        <h1>Side Quests &amp; Extras</h1>
        <p className={styles.description}>{description}</p>
      </header>
      <div className={styles.boardSurface}>
        <div className={styles.board}>
          <svg
            className={styles.boardLines}
            viewBox="0 0 1000 860"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M19 241C269 189 716 200 983 231M18 533C275 500 692 496 981 565M186 12C181 277 193 586 205 845M526 15C525 261 535 620 544 853M848 19C833 242 842 601 862 837" />
          </svg>
          {categories.map(({ id, title }) => (
            <section
              key={id}
              aria-labelledby={`sandbox-${id}`}
              data-category={id}
              className={styles.cluster}
            >
              <h2 id={`sandbox-${id}`}>{title}</h2>
              <PhotoStack
                title={title}
                images={artworks.filter((artwork) => artwork.category === id)}
              />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
