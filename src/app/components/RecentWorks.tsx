import { ProjectGrid } from "../work/components/ProjectGrid";
import { workProjects } from "../work/components/projects";

const recentProjects = workProjects.filter(({ category }) => category === "recent");

export function RecentWorks({ id = "recent-works" }: { id?: string }) {
  const titleId = id + "-title";

  return (
    <section id={id} className="works-gallery" aria-labelledby={titleId}>
      <h2 id={titleId}>Recent Works</h2>
      <ProjectGrid projects={recentProjects} />
    </section>
  );
}
