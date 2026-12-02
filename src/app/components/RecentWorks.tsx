import Link from "next/link";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { workProjects } from "../work/components/projects";

const selectedWorks = new Set([
  "/work/to-be-seen",
  "/work/2bd-studios-website",
  "/work/the-misadventures-of-skylar-knight",
  "/work/wistar-wager",
  "/work/overpriced",
  "/work/all-part-of-the-game",
]);

export function RecentWorks() {
  const featured = workProjects.filter(({ href }) => selectedWorks.has(href));

  return (
    <section className="gallery-scroll">
      <div className="container-4">
        <h2 className="rl-heading-style-h2">Selected Works</h2>
        <div className="gallery-wrapper">
          <div className="gallery-sticky">
            <div className="w-dyn-list">
              <div role="list" className="w-dyn-items">
                {featured.map(({ href, title }) => (
                  <div key={href} role="listitem" className="collection-item w-dyn-item">
                    <Link href={href} className="link-2">{title}</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="gallery-grid">
            {featured.map(({ href, title, image }) => (
              <Link key={href} href={href} className="gallery-image-wrapper w-inline-block" aria-label={title}>
                <PortfolioImage {...image} sizes="(max-width: 767px) 92vw, 600px" alt="" loading="lazy" className="gallery-image shadow-two" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
