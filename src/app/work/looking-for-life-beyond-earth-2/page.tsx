import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function LookingForLifeBeyondEarth2Page() {
  return (
    <ProjectLayout
      title="B(I)OOM"
      summary="A scroll-based three.js interaction that tells a story of growth, challenge, and overcoming."
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Three.js"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"December 2023"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640.png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640.png 1024w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                "B(I)OOM is a scroll-based interaction telling the story of growth, challenge, and overcoming where the final scene utilizes the camera to capture the user's face. The idea is to convey that you are the sun that can overcome your challenges and continue to grow. This project was created using three.js."
              }
            </p>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164148df701f075746054_671163f96c58ef2c2437a493_Screenshot%25202024-10-17%2520at%252015-22-08%2520Adobe%2520Portfolio%2520Build%2520your%2520own%2520personalized%2520website.png"
                  loading="lazy"
                />
              </div>
            </figure>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9b00fb78a6bc0acd5f3d_672a9a5f5a8351a4013fc766_B(I)OOM-2.png"
                  loading="lazy"
                />
              </div>
            </figure>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9b00fb78a6bc0acd5f45_672a99ac90b6722fb5adb3a9_B(I)OOM-3.png"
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2.png 2187w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3.png 2400w"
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
