import Link from "next/link";
import { experience } from "../data/resumeData";
import styles from "../resume.module.css";

export function ExperienceTimeline() {
  return (
    <section aria-labelledby="experience-heading">
      <h2 id="experience-heading">Professional Experience</h2>
      <ol className={styles.timeline}>
        {experience.map(({ organization, role, dates, location, bullets }, index) => {
          const headingId = `experience-${index + 1}`;

          return (
            <li key={organization} className={styles.timelineItem}>
              <svg className={styles.timelineLine} viewBox="0 0 18 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M9 0 C5 16 13 33 9 53 S7 80 9 100" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className={styles.timelineNode} viewBox="0 0 18 18" aria-hidden="true">
                <path d="M9 2.5C13 2.2 15.6 5.1 15.6 9c.3 3.7-3.3 6.8-7.2 6.5C4.4 15.2 2.4 12.8 2.5 9 2.5 5.4 5.2 2.7 9 2.5Z" />
              </svg>
              <article className={styles.timelineEntry} aria-labelledby={headingId} tabIndex={0}>
                <h3 id={headingId}>{organization} <span>— <em>{role}</em></span></h3>
                <div className={styles.metadata}><span>{dates}</span><span>{location}</span></div>
                <ul className={styles.bullets}>
                  {bullets.map((bullet) => {
                    const [before, after] = bullet.split("To Be Seen");
                    return (
                      <li key={bullet}>
                        {organization === "2BD Studios" && after !== undefined
                          ? <>{before}<Link href="/work/to-be-seen"><em>To Be Seen</em></Link>{after}</>
                          : bullet}
                      </li>
                    );
                  })}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
