import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function IDoAftermathPage() {
  return (
    <ProjectLayout
      title="I Do(?) Aftermath"
      summary="What happened after the wedding?"
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">
            {"Unreal Engine 5.1, Quixel Bridge"}
          </p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"February 2023"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0.jpg"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0.jpg 1920w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                'A quick world building exercise based on the prompt "Aftermath Event". This prompt led me to think of the aftermath of a wedding. The story can be interpreted however the viewer wants to when looking at the images. However, in my mind I was imagining a messy breakup between the bride and groom on the wedding day. '
              }
            </p>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fdc9e4091afdd653f96_672a9fd9fb2e11e29351321e_w2_aftermath-1.jpeg"
                  loading="lazy"
                />
              </div>
            </figure>
            <p>{"‍"}</p>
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4.jpg 2560w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5.jpg 2560w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3.jpg 2560w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7.jpg 2560w"
                  className="image-13"
                />
              </div>
            </div>
            <div className="empty-state w-dyn-hide w-dyn-empty" />
          </div>
        </div>
      </section>
      <div>
        <div className="w-dyn-bind-empty w-video w-embed" />
      </div>
    </ProjectLayout>
  );
}
