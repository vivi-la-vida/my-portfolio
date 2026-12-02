import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function FeedNoFace20Page() {
  return (
    <ProjectLayout
      title="Feed No Face 2.0"
      summary="A catch-and-eat game using physical interactions which are reflected in the digital game. "
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Arduino, p5.js"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"November 2022 - December 2022"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace.jpg"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace.jpg 3647w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                "Feed No Face 2.0 is a catching game where the player has to collect as many food items as they can before the timer runs out. In order to do so, the player has to position the No Face character where the food is located and press the button to eat. This project is a redesign of a purely digital game, adding physical interactions into the mix. Using a distance sensor and buttons, these interactions are translated into the digital game. "
              }
            </p>
            <p>
              {"For full documentation, click "}
              <a href="https://intro.nyuadim.com/2022/12/16/feed-no-face-2-0-final-documentation/">
                {"here"}
              </a>
              {"."}
            </p>
            <figure
              style={{ maxWidth: "600px" }}
              className="w-richtext-align-fullwidth w-richtext-figure-type-image"
            >
              <div>
                <PortfolioImage
                  loading="lazy"
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9f7df53020e4df997629_671a9f7935910a338ec4e512_feed-no-face-ezgif.com-optimize.gif"
                />
              </div>
              <figcaption>{"Demo of the game"}</figcaption>
            </figure>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  loading="lazy"
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa1ab240a62e0d65f7bd8_672aa19d1653793d3e75f607_20221214_115308.jpeg"
                />
              </div>
              <figcaption>{"Hardware"}</figcaption>
            </figure>
          </div>
        </div>
        <div>
          <div className="rich-text-block w-dyn-bind-empty w-richtext" />
        </div>
      </section>
      <section className="section-3">
        <div className="w-layout-blockcontainer container-6 w-container">
          <div className="w-dyn-list">
            <div role="list" className="w-dyn-items w-row w-dyn-hide" />
            <div className="empty-state w-dyn-empty" />
          </div>
        </div>
      </section>
      <div>
        <div className="w-dyn-bind-empty w-video w-embed" />
      </div>
    </ProjectLayout>
  );
}
