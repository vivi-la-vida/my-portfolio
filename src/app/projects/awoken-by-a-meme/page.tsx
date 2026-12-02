import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function AwokenByAMemePage() {
  return (
    <ProjectLayout
      title="Have You Ever Had a Dream Like This?"
      summary="Have you ever had a dream that you, um, you had, your, you- you could do anything?"
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">
            {"Unreal Engine 5.1, Polycam, Blender, SketchFab"}
          </p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"May 2023"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4.png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4.png 2215w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                "A realtime virtual interactions performance where you enter different rooms to find the source of the Rick Roll."
              }
            </p>
            <p>
              {
                "The theme of this final performance was to create a chaotic environment filled with memes. I wanted to create a lighthearted and humorous project, as opposed to something more serious or beautiful. This project was created using Unreal Engine 5, utilizing blueprints, asset scanning, material creation, and 3D models."
              }
            </p>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9dc237a3e7d426535510_672a9dbd16d71f17e0718c51_meme3.png"
                  loading="lazy"
                />
              </div>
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
            <div role="list" className="w-dyn-items w-row">
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1.png 2212w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2.png 2210w"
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
              "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2F5sgfLDmsG_I%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D5sgfLDmsG_I&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2F5sgfLDmsG_I%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube"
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
