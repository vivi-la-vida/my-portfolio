import type { Metadata } from "next";
import { SketchButton } from "@/components/ui/SketchButton";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { education, skills, summary } from "./data/resumeData";
import styles from "./resume.module.css";

export const metadata: Metadata = { title: "Resume | Vivianna Mo" };

export default function ResumePage() {
  return (
    <article className={styles.resume}>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <h1><span className={styles.printName}>Vivianna Mo · </span>Resume</h1>
          <div className={styles.download}>
            <SketchButton href={`${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}/vivianna-mo-resume.pdf`} download="Vivianna-Mo-Resume.pdf">Download PDF ↗</SketchButton>
          </div>
        </div>
        <p className={styles.summary}>{summary}</p>
      </header>
      <div className={styles.columns}>
        <div className={styles.mainColumn}>
          <ExperienceTimeline />
        </div>
        <aside className={styles.reference} aria-label="Education and skills">
          <section aria-labelledby="education-heading">
            <h2 id="education-heading">Education</h2>
            <div className={styles.entries}>
              {education.map(({ school, dates, degree, details }) => (
                <div className={styles.entry} key={school}>
                  <h3>{school}</h3>
                  <div className={styles.metadata}>{dates}</div>
                  <p>{degree}</p>
                  {details.length > 0 && (
                    <ul className={styles.bullets}>
                      {details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
          <section aria-labelledby="skills-heading">
            <h2 id="skills-heading">Skills</h2>
            <div className={styles.entries}>
              {skills.map(({ category, details }) => (
                <div className={styles.entry} key={category}>
                  <h3>{category}</h3>
                  <p>{details}</p>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </article>
  );
}
