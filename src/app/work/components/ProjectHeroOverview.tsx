import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectCaseStudy } from "../data/types";
import styles from "./case-study.module.css";

export function ProjectHeroOverview({ project }: { project: ProjectCaseStudy }) {
  const { title, subtitle, tools, role, timeline, tags, heroImage, overview, liveSite } = project;
  const metadata = [["Tools", tools], ["Role", role], ["Timeline", timeline]] as const;

  return (
    <div className={styles.hero}>
      <header className={styles.heading}>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {liveSite && <a href={liveSite.href} className={styles.liveSite}>{liveSite.label}</a>}
      </header>
      <figure className={styles.heroImage}>
        <PortfolioImage
          src={heroImage.src}
          alt={heroImage.alt}
          srcSet={heroImage.srcSet}
          sizes="(max-width: 680px) 90vw, 500px"
          fetchPriority="high"
        />
      </figure>
      <section id="overview" className={styles.overview}>
        <h2>Overview</h2>
        <p>{overview}</p>
      </section>
      <div className={styles.metadata}>
        <dl>
          {metadata.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {!!tags?.length && <ul className={styles.tags} aria-label="Project categories">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>}
      </div>
    </div>
  );
}
