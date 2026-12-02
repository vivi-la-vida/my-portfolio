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
  overview:
    "I modeled WALL-E as a solo project in Fusion 360. Recreating a familiar character challenged me to use CAD tools to capture the forms that make the robot recognizable and gave me practice applying those tools to character modeling.",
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
        kind: "bento",
        tiles: [
          {
            title: "Modeling WALL-E",
            span: "wide",
            content: (
              <>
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
              </>
            ),
          },
          {
            images: [{
              src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa12c04fa50bb9c4912a9_672aa0b8aba53296b112736c_front.gif",
              alt: "Animated view of the front of the WALL-E model",
              caption: "Process of creating the body",
            }],
          },
          {
            images: [{
              src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672aa12b04fa50bb9c491283_672aa10ddeb39dd8cec5f5b8_back.gif",
              alt: "Animated view of the back of the WALL-E model",
              caption: "Process of creating the back",
            }],
          },
        ],
      }],
    },
  ],
} satisfies ProjectCaseStudy;
