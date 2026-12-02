import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "wall-e",
  title: "WALL-E",
  subtitle: "3D model of WALL-E created in Fusion360.",
  tools: "Fusion360",
  role: "Solo Project",
  timeline: "March 2023",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final.jpg",
    alt: "WALL-E",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final.jpg 1920w"
  },
  summary: {
    overview: "A Fusion 360 model of WALL-E.",
    process: "Modeled the robot as a solo CAD project.",
    challenges: "Recreating a recognizable character in a CAD workflow.",
    learningOutcomes: "Applied 3D modeling to a recognizable character form.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1.jpg",
      alt: "WALL-E project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae07f86be967f71071_walle1.jpg 1200w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2.jpg",
      alt: "WALL-E project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0aeae1c4a1d1ad82473_walle2.jpg 1200w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3.jpg",
      alt: "WALL-E project image 3",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0af9fbc1db21ae9ff4a_walle3.jpg 1200w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4.jpg",
      alt: "WALL-E project image 4",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa0ae1d6bf14ef4598b21_walle4.jpg 1200w"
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
