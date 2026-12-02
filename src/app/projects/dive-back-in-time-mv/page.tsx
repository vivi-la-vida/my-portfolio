import type { Metadata } from "next";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { ProjectLayout } from "../components/ProjectLayout";

export const metadata: Metadata = {
  title: "Vivianna Portfolio",
};

export default function DiveBackInTimeMvPage() {
  return (
    <ProjectLayout
      title="Dive Back in Time MV"
      summary="A music video created in Unreal Engine that reminisces on a time that I wish I could return to."
      details={
        <>
          <h4 className="project-tools-heading">{"tools"}</h4>
          <p className="efi-paragraph-2">
            {"Unreal Engine 5.1, Quixel Bridge, Sketchfab, Adobe AfterEffects"}
          </p>
          <h4 className="project-tools-heading">{"Role"}</h4>
          <p className="efi-paragraph-2">{"Solo Project"}</p>
          <h4 className="project-tools-heading">{"TIMELINE"}</h4>
          <p className="efi-paragraph-2">{"February 2023"}</p>
        </>
      }
      hero={
        <PortfolioImage
          src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo.png"
          loading="lazy"
          width="4000"
          alt=""
          sizes="100vw"
          srcSet="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo.png 2393w"
          className="image-11"
        />
      }
    >
      <section className="section-4">
        <div>
          <div className="rich-text-block w-richtext">
            <p>
              {
                'The goal for this project was to create a short music video using Unreal Engine 5.1. The song I chose was "Dive Back in Time", which made me think about a time I wanted to go back to. The video starts with a white room where the outside is dark and stormy. It pans to a string of photos, which are from the time I reminisce about. As the video continues, it moves to a new scene, jumping into the photo. At the end of the video, the room is no longer white and the outside is no longer storming. This represents that although that time was memorable, it has to stay a memory and time will continue moving so you have to cherish the moments in the present.'
              }
            </p>
            <p>
              {
                "This project uses assets from the Epic Games Marketplace, Quixel Bridge Mega Scans, and SketchFab. The 3D model of the room can be found "
              }
              <a href="https://sketchfab.com/3d-models/tiny-isometric-room-6db0b351424141099e30834c6115f40a">
                {"here"}
              </a>
              {"."}
            </p>
          </div>
        </div>
        <div>
          <div className="rich-text-block w-dyn-bind-empty w-richtext" />
        </div>
      </section>
      <section className="section-3">
        <div className="w-layout-blockcontainer container-6 w-container">
          <div className="w-dyn-list">
            <div role="list" className="w-dyn-items w-row w-dyn-hide" />
            <div className="empty-state w-dyn-empty" />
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
              "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2F6ZyGwdTzLSo%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D6ZyGwdTzLSo&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2F6ZyGwdTzLSo%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube"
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
