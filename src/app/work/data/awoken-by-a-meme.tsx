import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "awoken-by-a-meme",
  title: "Have You Ever Had a Dream Like This?",
  subtitle: "Have you ever had a dream that you, um, you had, your, you- you could do anything?",
  tools: "Unreal Engine 5.1, Polycam, Blender, SketchFab",
  role: "Solo Project",
  timeline: "May 2023",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4.png",
    alt: "Have You Ever Had a Dream Like This?",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4.png 2215w"
  },
  summary: {
    overview: "A real-time performance inside a chaotic environment filled with memes.",
    process: "Used Unreal Engine Blueprints, scanned assets, custom materials, and 3D models.",
    challenges: "Making the environment feel deliberately chaotic while keeping the performance lighthearted.",
    learningOutcomes: "Combined scanned and modeled assets with real-time interaction in Unreal.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1.png",
      alt: "Have You Ever Had a Dream Like This? project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3be7b43f5c1f048e2_meme1.png 2212w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2.png",
      alt: "Have You Ever Had a Dream Like This? project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9db3b880da268e3564ac_meme2.png 2210w"
    }
  ]
};

export default {
  ...data,
  sections: [
    {
      id: "project-details-1",
      title: "Project details",
      blocks: [{
        kind: "existing",
        content: (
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
        ),
      }],
    },
    {
      id: "project-media-2",
      title: "Project media",
      blocks: [{
        kind: "existing",
        content: (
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
        ),
      }],
    },
  ],
} satisfies ProjectCaseStudy;
