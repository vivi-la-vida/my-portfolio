import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function WallEPage() {
  return (
    <ProjectLayout
      title="WALL-E"
      summary="3D model of WALL-E created in Fusion360."
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Fusion360"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"March 2023"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final.jpg"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final.jpg 1920w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                "A 3D model of WALL-E to practice the basics of 3D modeling, such as extrusion, fillet, revolve, etc. "
              }
            </p>
            <p>
              {"For full documentation, click "}
              <a href="https://wp.nyu.edu/viviannamo/2023/03/17/week-6-midterm-project/">
                {"here"}
              </a>
              {"."}
            </p>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  loading="lazy"
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa12c04fa50bb9c4912a9_672aa0b8aba53296b112736c_front.gif"
                />
              </div>
              <figcaption>{"Process of creating the body"}</figcaption>
            </figure>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa12b04fa50bb9c491283_672aa10ddeb39dd8cec5f5b8_back.gif"
                  loading="lazy"
                />
              </div>
              <figcaption>{"Process of creating the back"}</figcaption>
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1.jpg 1200w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2.jpg 1200w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3.jpg 1200w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4.jpg 1200w"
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
