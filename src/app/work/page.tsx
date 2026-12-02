import type { Metadata } from "next";

import { ProjectGrid } from "./components/ProjectGrid";
import { workProjects } from "./components/projects";

export const metadata: Metadata = {
  title: "Vivianna Mo | Works",
  openGraph: {
    title: "Vivianna Mo | Works",
  },
  twitter: {
    title: "Vivianna Mo | Works",
  },
};

export default function WorksPage() {
  return (
    <header id="blog-header-2" className="uui-section_blog02">
      <div className="uui-page-padding">
        <div className="uui-container-large">
          <div className="uui-padding-vertical-xhuge">
            <div className="uui-text-align-center">
              <div className="uui-max-width-large align-center">
                <div className="uui-heading-subheading">{"Works 💾"}</div>
                <h1 className="uui-heading-large">{"My Creations So Far"}</h1>
                <div className="uui-space-small" />
                <div className="uui-text-size-large">
                  {
                    "A collection of past projects and works I have created over the years"
                  }
                </div>
              </div>
            </div>
            <div className="uui-blog02_component">
              <section
                aria-labelledby="recent-works-title"
                className="works-gallery"
              >
                <h2 id="recent-works-title">Recent Works</h2>
                <ProjectGrid
                  projects={workProjects.filter(({ category }) => category === "recent")}
                />
              </section>
              <section
                aria-labelledby="archived-works-title"
                className="works-gallery"
              >
                <h2 id="archived-works-title">Archived Works</h2>
                <ProjectGrid
                  projects={workProjects.filter(({ category }) => category === "archive")}
                />
              </section>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
