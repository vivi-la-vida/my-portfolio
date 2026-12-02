import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function GrowUpPage() {
  return (
    <ProjectLayout
      title="Grow Up"
      summary="An FPS game where you enter childhood TV shows and movies, but they're not how you remember it to be..."
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Unity, Meta Quest 3, Blender"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">
            {"VR, Level Designer, UI, Project Manager"}
          </p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"April 2024 - May 2024"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1).png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1).png 3840w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {"Enter the world of childhood media "}
              <em>{"Minions"}</em>
              {", "}
              <em>{"Barney"}</em>
              {", and "}
              <em>{"Teletubbies, "}</em>
              {
                "but the twist is that they're not how you remembered them to be. Instead of the happy childhood memories, these characters are out to get you and the goal is to revert them back to their original form. In this FPS game, you save your childhood by shooting the evil characters to turn them back to good and return to your world!"
              }
            </p>
            <p>
              {
                "This was my first project in game design and development. While it's no where near what we originally intended the game to be, it ended up being a very fun project to work on. I mainly worked on the environment and character model implementation, as well as the UI and some game mechanics such as the gun. I also converted the game to VR, specifically for Meta Quest 3."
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
                "- Having fun with teammates and working together to solve issues that we each had. For instance, when the programmer had an issue with the gun not working properly, I would take a look and try to solve it as well."
              }
            </p>
            <p>
              {
                "- Pivoting ideas and implementing new ones as we go if something doesn't work out in the first place."
              }
            </p>
            <p>{"- Character model rigging and animation implementation"}</p>
            <p>{"‍"}</p>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696efd324b5ac09ac8091d69_Screenshot%202026-01-11%20154453(1).png"
                  loading="lazy"
                />
              </div>
            </figure>
            <p>{"‍"}</p>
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755.png 3171w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116.png 2634w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831.png 2193w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2).png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-3200.png 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2).png 3840w"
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
              "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FepY1lpPqK4w%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DepY1lpPqK4w&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FepY1lpPqK4w%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube"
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
