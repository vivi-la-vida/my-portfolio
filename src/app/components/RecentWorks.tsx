import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { workProjects } from "../work/components/projects";
import styles from "../home.module.css";

const selectedWorks = new Set([
  "/work/to-be-seen",
  "/work/2bd-studios-website",
  "/work/the-misadventures-of-skylar-knight",
]);

export function RecentWorks() {
  const featured = workProjects.filter(({ href }) => selectedWorks.has(href));

  return (
    <section id="selected-works" className={styles.selected} aria-labelledby="selected-works-title">
      <h2 id="selected-works-title">Selected Works</h2>
      <ul className={styles.cards}>
        {featured.map((project) => (
          <li key={project.href}><ProjectCard project={project} /></li>
        ))}
      </ul>
      <Link href="/work" className={styles.allWorks}>View all works <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
