import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "i-do-aftermath",
  title: "I Do(?) Aftermath",
  subtitle: "What happened after the wedding?",
  tools: "Unreal Engine 5.1, Quixel Bridge",
  role: "Solo Project",
  timeline: "February 2023",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0.jpg",
    alt: "I Do(?) Aftermath",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0.jpg 1920w"
  },
  summary: {
    overview: "An Unreal Engine environment that asks what happened after a wedding.",
    process: "Assembled and staged the scene in Unreal Engine using Quixel Bridge assets.",
    challenges: "Suggesting an off-screen event through the environment alone.",
    learningOutcomes: "Used the setting as the primary means of telling the story.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4.jpg",
      alt: "I Do(?) Aftermath project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4.jpg 2560w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5.jpg",
      alt: "I Do(?) Aftermath project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5.jpg 2560w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3.jpg",
      alt: "I Do(?) Aftermath project image 3",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbbf0aec3f72005d9de_w2_aftermath-3.jpg 2560w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7.jpg",
      alt: "I Do(?) Aftermath project image 4",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbd16d71f17e07344c2_w2_aftermath-7.jpg 2560w"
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
