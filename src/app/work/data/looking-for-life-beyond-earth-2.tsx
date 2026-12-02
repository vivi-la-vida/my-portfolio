import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "looking-for-life-beyond-earth-2",
  title: "B(I)OOM",
  subtitle: "A scroll-based three.js interaction that tells a story of growth, challenge, and overcoming.",
  tools: "Three.js",
  role: "Solo Project",
  timeline: "December 2023",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640.png",
    alt: "B(I)OOM",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640.png 1024w"
  },
  summary: {
    overview: "A Three.js story about growth and overcoming challenges that responds to scrolling.",
    process: "Built a scroll-driven sequence and used the visitor’s camera in the final scene.",
    challenges: "Connecting the final camera interaction to the story’s metaphor.",
    learningOutcomes: "Combined scroll-based storytelling with a personalized ending.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2.png",
      alt: "B(I)OOM project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9a5f5a8351a4013fc766_B(I)OOM-2.png 2187w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3.png",
      alt: "B(I)OOM project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a99ac90b6722fb5adb3a9_B(I)OOM-3.png 2400w"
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
              <div className="w-dyn-bind-empty w-video w-embed" />
            </div>
        ),
      }],
    },
  ],
} satisfies ProjectCaseStudy;
