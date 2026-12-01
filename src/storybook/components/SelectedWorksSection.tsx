import Image from "next/image";
import Link from "next/link";
import { SketchCard } from "@/components/ui/SketchCard";

const projects = [
  {
    title: "To Be Seen",
    thumbnail: "/images/projects/to-be-seen.webp",
    alt: "A blue woodland scene with the hand-lettered To Be Seen title",
  },
  {
    title: "The Misadventures of Skylar Knight",
    thumbnail: "/images/projects/skylar-knight.webp",
    alt: "The game’s green title screen with illustrated cards and pink flowers",
  },
];

export function SelectedWorksSection() {
  return (
    <section
      className="container selected-works"
      id="selected-works"
      aria-labelledby="works-title"
      tabIndex={-1}
    >
      <h2 id="works-title">Selected Works</h2>
      <ul className="works-grid">
        {projects.map(({ title, thumbnail, alt }) => (
          <li key={title}>
            <SketchCard href="/work">
              <div className="work-thumbnail">
                <Image
                  src={thumbnail}
                  alt={alt}
                  fill
                  sizes="(min-width: 1100px) 430px, (min-width: 768px) 42vw, calc(100vw - 96px)"
                />
              </div>
              <div className="work-caption">
                <h3>{title}</h3>
                <span className="work-arrow" aria-hidden="true">↗</span>
              </div>
            </SketchCard>
          </li>
        ))}
        {["Project placeholder 1", "Project placeholder 2"].map((title, index) => (
          <li key={title}>
            <SketchCard>
              <div className="work-thumbnail work-placeholder" aria-hidden="true">
                {index === 0 ? (
                  <svg viewBox="0 0 88 72" fill="none">
                    <path d="M13 56c13-3 23-2 31 4 9-7 21-8 31-5l1-35c-13-3-23 1-32 8-10-7-20-9-32-7zM44 28v31M22 33c5-1 9 0 14 3m-14 7c5-1 9 0 14 3m17-10c4-3 9-4 14-4m-14 14c4-3 9-4 14-4" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 88 72" fill="none">
                    <path d="M26 57c10-17 22-30 40-43M34 47C22 45 18 37 18 27c12 0 21 5 22 14m5-6c-4-11 0-20 7-26 7 9 6 16 1 22m-7 4c10-6 17-3 23 3-8 8-16 9-24 4m-12 7c10-4 17-2 21 4-7 7-15 7-23 3" />
                  </svg>
                )}
              </div>
              <div className="work-caption"><h3>{title}</h3></div>
            </SketchCard>
          </li>
        ))}
      </ul>
      <Link className="works-more" href="/work" prefetch={false}>View all work</Link>
    </section>
  );
}
