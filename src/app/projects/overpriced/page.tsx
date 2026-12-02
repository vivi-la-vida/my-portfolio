import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function OverpricedPage() {
  return (
    <ProjectLayout
      title="Overpriced"
      summary={
        'A 3-day "Pay-To-Win" game jam project where players have to collect "Face Card" currency to progress through the game.'
      }
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Unreal Engine"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">
            {"Level Designer, UI, Artist, Voice Actor"}
          </p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"November 2025"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011.png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011.png 2540w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              <em>{"Overpriced"}</em>
              <strong>
                <em> </em>
              </strong>
              {
                'is a satirical, Stanley Parable-inspired title created by a four-person team for a "Pay-To-Win" game jam. In this project, we explored how far microtransactions could be pushed by making all progression entirely dependent on the in-game currency, "Face Cards." Try the game out yourself '
              }
              <a target="_blank" href="https://justhmmph.itch.io/overpriced">
                <strong>{"here"}</strong>
              </a>
              {"!"}
            </p>
            <p>
              {
                'Throughout the development process I worked on the level design of each section. I collected assets to add the the level as well as created my own. For each level, I wanted to make it consistent, but visually appealing and suitable to the theme. Since it was a game jam, this project was a chance develop a playable game in a constrained amount of time. We ended up receiving an award for "Best Audio Design", which was recorded by a teammate and me.'
              }
            </p>
          </div>
        </div>
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              <strong>{"Learning Outcomes"}</strong>
            </p>
            <p>
              {
                "- Collaboration with teammates and rapid development in a short amount of time."
              }
            </p>
            <p>
              {
                "- Produce ideas with others and execute them to match the game theme."
              }
            </p>
            <p>
              {
                "- Create levels that are intuitive but also challenging for players."
              }
            </p>
            <p>
              {
                "- Understand the pipeline of drafting a level, iterating through ideas, and finalizing it."
              }
            </p>
            <p>{"- Have fun!"}</p>
          </div>
        </div>
      </section>
      <section className="section-3">
        <div className="w-layout-blockcontainer container-6 w-container">
          <div className="w-dyn-list">
            <div role="list" className="w-dyn-items w-row">
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229.png 2553w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357.png 2546w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422.png 2549w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234.png 2535w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047.png 2554w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526.png 2552w"
                  className="image-13"
                />
              </div>
            </div>
            <div className="empty-state w-dyn-hide w-dyn-empty" />
          </div>
        </div>
      </section>
      <div>
        <div
          style={{ paddingTop: "56.20608899297424%" }}
          className="w-video w-embed"
        >
          <iframe
            className="embedly-embed"
            src={
              "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FHm3dMcvFrrE%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DHm3dMcvFrrE&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FHm3dMcvFrrE%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube"
            }
            width="854"
            height="480"
            title="YouTube embed"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture;"
            allowFullScreen
            loading="lazy"
            style={{ border: 0 }}
          />
        </div>
      </div>
    </ProjectLayout>
  );
}
