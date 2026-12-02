import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function ToBeSeenPage() {
  return (
    <ProjectLayout
      title="To Be Seen"
      summary="A cozy, narrative-driven puzzle adventure about a wandering spirit navigating the space between life and death to find her way home."
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Unreal Engine 5.6"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">
            {
              "Creative Director, Level Designer, Technical Artist, UI Designer, Audio Engineer, Narrative Designer"
            }
          </p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"Oct 2025 - Present"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152.png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152.png 2067w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              <em>{"To Be Seen"}</em>
              {
                " is a narrative-driven puzzle exploration game set in the space between life and death. You play as a wandering spirit in the In-Between, searching for a way back home. To move forward, you must possess your family members from a third-person view and relive their memories from a first-person perspective. Through this, you experience their joys, regrets, and hidden truths through their eyes. By understanding how they see the world– and how they see you– you uncover what it truly means to be seen."
              }
              <br />
              <br />
              {
                "As the Creative Director on a 9 person team, I led the direction of the game from art, gameplay mechanics, and narrative. Aside from the overall game direction, I worked on level design, specifically the player flow for the levels in the In Between."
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
                "- Mapping out the player flow for each third person In-Between levels, from sketching to top-down mapping out, block out, and polishing. Figure out how to guide a player intentionally and create gameplay."
              }
            </p>
            <p>
              {
                "- Implement and create base audio subsystem in C++ and blueprints."
              }
            </p>
            <p>{"- Created a spline tool for faster level design workflow."}</p>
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3.png 1919w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f962c68d97f9ad6d4498_ScreenRecording2026-11-10154012-ezgif.com-video-to-gif-converter.gif"
                  loading="lazy"
                  alt=""
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image.png 2035w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f96d7d0cbb7aaca40240_ScreenRecording2026-11-10152845-ezgif.com-video-to-gif-converter.gif"
                  loading="lazy"
                  alt=""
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
              "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2Ftdk6lrjkPFo%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dtdk6lrjkPFo&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2Ftdk6lrjkPFo%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube"
            }
            width="854"
            height="480"
            title="YouTube embed"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
            style={{ border: 0 }}
          />
        </div>
      </div>
    </ProjectLayout>
  );
}
