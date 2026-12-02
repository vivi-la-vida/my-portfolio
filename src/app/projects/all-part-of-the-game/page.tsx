import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function AllPartOfTheGamePage() {
  return (
    <ProjectLayout
      title="All Part of the Game"
      summary="A two player immersive experience exploring the use of video games to foster connection."
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">
            {"Unreal Engine 5.1, VIVE Tracker, OBS Studio"}
          </p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"September 2023 - May 2024"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438.png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438.png 2544w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              <em>{"All Part of the Game "}</em>
              {
                "is a two player physical and digital immersive game experience exploring the use of video games to foster social connections. Utilizing physical interactions such as real-time tracking and live video feed to reflect movement in the virtual environment, the two players have to collaborate between a divided wall to complete four different levels via verbal cues. For full documentation, click "
              }
              <a
                href={
                  "https://www.canva.com/design/DAF7RsZhllA/fqVHjb9Mn9Y9LzjnlJpJGA/view?utm_content=DAF7RsZhllA&utm_campaign=designshare&utm_medium=link&utm_source=editor"
                }
              >
                {"here"}
              </a>
              {"."}
            </p>
            <p>
              {
                "My capstone project aimed to question how video games can go beyond traditional controller and screen based games, allowing people to collaborate between virtual space and reality. Through this I was inspired to create more projects that gamify experiences beyond entertainment."
              }
            </p>
            <p>
              {
                "This project received the Capstone Distinction Award for Gaming and Play."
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
                "- Iteration through ideas while staying true to the core of the project, which was to create a multiplayer experience in both a virtual and physical space."
              }
            </p>
            <p>
              {
                "- Problem solving by rapid prototyping areas like the multiplayer experience, networking, and playtesting the game."
              }
            </p>
            <p>
              {
                "- Collaborating with mentors and advisors about the progress of the project, asking questions and understanding how to progress in the development stage."
              }
            </p>
            <p>
              {
                "- Time management between other class commitments, scheduling advisor meetings, and steadily progressing the project."
              }
            </p>
            <figure className="w-richtext-align-center w-richtext-figure-type-image">
              <div>
                <PortfolioImage
                  alt=""
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f03d3813fbb579e9cb4aa_DSC01520-min.jpg"
                  loading="lazy"
                />
              </div>
            </figure>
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
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2a16bb824dd1601be_DSC01509.jpg 6000w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aef673a56f8af2ceba373_DSC01523-1.jpg 3000w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef3c3cf67c13d8d216a_DSC01226.jpg 6000w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191.jpg"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef411542774d2507365_DSC01191.jpg 6000w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef311542774d25071c5_Screenshot%202024-05-16%20015954.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef311542774d25071c5_Screenshot%202024-05-16%20015954-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef311542774d25071c5_Screenshot%202024-05-16%20015954-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef311542774d25071c5_Screenshot%202024-05-16%20015954-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef311542774d25071c5_Screenshot%202024-05-16%20015954-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef311542774d25071c5_Screenshot%202024-05-16%20015954-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef311542774d25071c5_Screenshot%202024-05-16%20015954.png 2559w"
                  className="image-13"
                />
              </div>
              <div
                role="listitem"
                className="collection-item-4 w-dyn-item w-dyn-repeater-item w-col w-col-6"
              >
                <PortfolioImage
                  src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2493430b048c61a9f_Level2.0024.png"
                  loading="lazy"
                  alt=""
                  sizes="(max-width: 767px) 96vw, (max-width: 991px) 46vw, 460px"
                  srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2493430b048c61a9f_Level2.0024-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2493430b048c61a9f_Level2.0024-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2493430b048c61a9f_Level2.0024-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671aeef2493430b048c61a9f_Level2.0024.png 1280w"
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
              "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FLd1ueB3lhb8%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DLd1ueB3lhb8&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FLd1ueB3lhb8%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube"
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
