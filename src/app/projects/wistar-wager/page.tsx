import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function WistarWagerPage() {
  return (
    <ProjectLayout
      title="Wistar Wager"
      summary="As a lone test subject in a mysterious facility, navigate through puzzles and lead yourself deeper into a labyrinth in hopes of finding your way out! "
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Unreal Engine, Perforce"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Environment Artist, UI, VFX"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"September 2025 - December 2025"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager.png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager.png 1489w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              <em>{"Wistar Wager"}</em>
              {
                ' is a 6-person semester long project based on the theme of "Escape the Facility". The idea is that the player is a lab rat trying to escape a laboratory by flipping switches and picking up items. The switches change the state of the wall from solid to transparent or vice versa, while the items are keys that open certain doors. Each level builds on these key mechanics, and the final level is a combination of both in a labyrinth.'
              }
            </p>
            <p>
              {
                "As the environment artist on the team, I worked on transforming the grey box into a laboratory. It was important to set the scene of a desolate lab which caution tape, open pipes, and concrete walls. Additionally, I worked on the lighting, spark effects, and UI."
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
                "- Collaboration and becoming familiar/proficient at source control"
              }
            </p>
            <p>{"- Working with decals and creating custom materials"}</p>
            <p>
              {
                "- Understanding how to create blueprints that interact with teammate's blueprints"
              }
            </p>
            <p>
              {
                "- Creating an environment that matches the theme and aesthetics of the topic"
              }
            </p>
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2e0cb066883981c6d_Screenshot%202026-01-13%20153033.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2e0cb066883981c6d_Screenshot%202026-01-13%20153033-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2e0cb066883981c6d_Screenshot%202026-01-13%20153033-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2e0cb066883981c6d_Screenshot%202026-01-13%20153033-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2e0cb066883981c6d_Screenshot%202026-01-13%20153033-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2e0cb066883981c6d_Screenshot%202026-01-13%20153033.png 2557w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b23a03656a970206a0_Screenshot%202026-01-13%20152958.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b23a03656a970206a0_Screenshot%202026-01-13%20152958-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b23a03656a970206a0_Screenshot%202026-01-13%20152958-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b23a03656a970206a0_Screenshot%202026-01-13%20152958-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b23a03656a970206a0_Screenshot%202026-01-13%20152958-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b23a03656a970206a0_Screenshot%202026-01-13%20152958.png 2554w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1fe0f9f153d5a8fe03_Screenshot%202026-01-13%20153052.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1fe0f9f153d5a8fe03_Screenshot%202026-01-13%20153052-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1fe0f9f153d5a8fe03_Screenshot%202026-01-13%20153052-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1fe0f9f153d5a8fe03_Screenshot%202026-01-13%20153052-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1fe0f9f153d5a8fe03_Screenshot%202026-01-13%20153052-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1fe0f9f153d5a8fe03_Screenshot%202026-01-13%20153052-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1fe0f9f153d5a8fe03_Screenshot%202026-01-13%20153052.png 2553w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2a1edaa26042be451_Screenshot%202026-01-13%20153140.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2a1edaa26042be451_Screenshot%202026-01-13%20153140-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2a1edaa26042be451_Screenshot%202026-01-13%20153140-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2a1edaa26042be451_Screenshot%202026-01-13%20153140-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2a1edaa26042be451_Screenshot%202026-01-13%20153140-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6967e7b2a1edaa26042be451_Screenshot%202026-01-13%20153140.png 2554w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f87d9c22b6f0c5bc3_Screenshot%202026-01-13%20153309.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f87d9c22b6f0c5bc3_Screenshot%202026-01-13%20153309-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f87d9c22b6f0c5bc3_Screenshot%202026-01-13%20153309-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f87d9c22b6f0c5bc3_Screenshot%202026-01-13%20153309-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f87d9c22b6f0c5bc3_Screenshot%202026-01-13%20153309-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f87d9c22b6f0c5bc3_Screenshot%202026-01-13%20153309-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f87d9c22b6f0c5bc3_Screenshot%202026-01-13%20153309.png 2064w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f6c2cc7ca46b99cad_Screenshot%202026-01-13%20153400.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f6c2cc7ca46b99cad_Screenshot%202026-01-13%20153400-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f6c2cc7ca46b99cad_Screenshot%202026-01-13%20153400-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f6c2cc7ca46b99cad_Screenshot%202026-01-13%20153400-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f6c2cc7ca46b99cad_Screenshot%202026-01-13%20153400-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f6c2cc7ca46b99cad_Screenshot%202026-01-13%20153400-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6966ba1f6c2cc7ca46b99cad_Screenshot%202026-01-13%20153400.png 2062w"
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
              "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FCW8HNpuqJHg%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DCW8HNpuqJHg&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FCW8HNpuqJHg%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube"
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
