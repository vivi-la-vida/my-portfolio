import Link from "next/link";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { projects } from "./projects";

export function ProjectGrid() {
  return (
    <div role="list" className="w-dyn-items w-row">
      {projects.map(({ href, title, tags, description, image }) => (
        <div
          key={href}
          role="listitem"
          className="collection-item-3 w-dyn-item w-col w-col-4"
        >
          <Link href={href} className="sysf-card sysf-card-box w-inline-block">
            <div className="sysf-card-text-wrapper sysf-s-p-24">
              <div className="sysf-card-title">
                {tags.map((tag) => (
                  <div key={tag} className="sysf-tagline">
                    {tag}
                  </div>
                ))}
                <h3 className="sysf-heading sysf-xs">{title}</h3>
                <p className="sysf-body-text sysf-m sysf-s-m-b-0">
                  {description}
                </p>
              </div>
            </div>
            <PortfolioImage
              {...image}
              className="image-10"
              loading="lazy"
              alt=""
            />
          </Link>
        </div>
      ))}
    </div>
  );
}
