import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function MemoryLaneMachinePage() {
  return (
    <ProjectLayout
      title="Memory Lane Machine"
      summary={
        'A 3D model claw machine containing other 3D models I created for a course called "CAD for Virtual and Reality".'
      }
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">{"Fusion360"}</p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"May 2023"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1.PNG"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1.PNG 1280w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                "The initial idea of this project was supposed to represent nostalgic items from my childhood, such as snacks or toys. However, I decided to include models that I previously made as a way to look back on the growth of my 3D modeling journey. This project was modeled and rendered in Fusion360, so no other software was used for animations or rendering. "
              }
            </p>
            <p>
              {
                "For an in depth documentation of the process of making this model, you can read it "
              }
              <a href="https://wp.nyu.edu/viviannamo/2023/05/03/week-14-final-project/">
                {"here"}
              </a>
              {"."}
            </p>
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine.jpg 2388w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555.png 1920w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357.png 1920w"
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
