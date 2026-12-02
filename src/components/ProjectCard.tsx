import Link from "next/link";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { Project } from "@/app/work/components/projects";

export function ProjectCard({ project }: { project: Project }) {
  const { href, title, tags, description, image, imagePosition } = project;

  return (
    <Link href={href} className="sysf-card sysf-card-box w-inline-block">
      <div className="sysf-card-text-wrapper sysf-s-p-24">
        <div className="sysf-card-title">
          {tags.map((tag) => (
            <div key={tag} className="sysf-tagline">
              {tag}
            </div>
          ))}
          <h3 className="sysf-heading sysf-xs">{title}</h3>
          <p className="sysf-body-text sysf-m sysf-s-m-b-0">{description}</p>
        </div>
      </div>
      <PortfolioImage
        {...image}
        className="image-10"
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
        loading="lazy"
        alt=""
      />
    </Link>
  );
}
