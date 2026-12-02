import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { studies } from "../data/caseStudies";
import { ProjectHeroOverview } from "../components/ProjectHeroOverview";
import { ProjectCarousel } from "../components/ProjectCarousel";
import { ScrollProgressOutline } from "../components/ScrollProgressOutline";
import { ProcessSectionRenderer } from "../components/ProcessSectionRenderer";
import styles from "../components/case-study.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = studies.find((study) => study.slug === slug);
  if (!project) notFound();
  return { title: project.title + " | Vivianna Mo", description: project.subtitle };
}

export default function CaseStudyPage({ params }: Props) {
  return (
    <article className={styles.study}>
      <Link href="/work" className={styles.back}>← Back to Work</Link>
      <Suspense fallback={<p role="status">Loading project…</p>}>
        <CaseStudyContent params={params} />
      </Suspense>
    </article>
  );
}

async function CaseStudyContent({ params }: Props) {
  const { slug } = await params;
  const index = studies.findIndex((study) => study.slug === slug);
  const project = studies[index];
  if (!project) notFound();
  const previous = studies[index - 1];
  const next = studies[index + 1];
  const outline = [{ id: "overview", title: "Overview" }, ...project.sections.map(({ id, title }) => ({ id, title }))];

  return (
    <div className={styles.layout}>
      <ScrollProgressOutline key={slug} sections={outline} />
      <div className={styles.content}>
        <ProjectHeroOverview project={project} />
        <ProjectCarousel images={project.carouselImages} />
        <ProcessSectionRenderer sections={project.sections} />
        <nav className={styles.projectNav} aria-label="Explore more projects">
          <svg viewBox="0 0 400 8" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 4 Q45 1 85 4 T165 4 T245 4 T325 4 T399 4" />
          </svg>
          {previous && <Link href={"/work/" + previous.slug}>← Previous project<span>{previous.title}</span></Link>}
          {next && <Link href={"/work/" + next.slug}>Next project →<span>{next.title}</span></Link>}
        </nav>
      </div>
    </div>
  );
}
