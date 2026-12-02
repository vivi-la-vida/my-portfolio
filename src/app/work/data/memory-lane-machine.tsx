import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "memory-lane-machine",
  title: "Memory Lane Machine",
  subtitle: "A 3D model claw machine containing other 3D models I created for a course called \"CAD for Virtual and Reality\".",
  tools: "Fusion360",
  role: "Solo Project",
  timeline: "May 2023",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1.PNG",
    alt: "Memory Lane Machine",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1.PNG 1280w"
  },
  summary: {
    overview: "A modeled claw machine that contains objects from earlier 3D modeling projects.",
    process: "Modeled and rendered the machine and its contents in Fusion 360.",
    challenges: "Bringing earlier models together into a cohesive scene.",
    learningOutcomes: "Used the project to reflect on the progression of earlier modeling work.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine.jpg",
      alt: "Memory Lane Machine project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine.jpg 2388w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555.png",
      alt: "Memory Lane Machine project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5050b5649dc6a4fef00b_Final_MemoryLaneMachine_2023-May-03_03-57-25PM-000_CustomizedView17390149555.png 1920w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357.png",
      alt: "Memory Lane Machine project image 3",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c504fe6fbff166b4fd328_Final_MemoryLaneMachine_2023-May-03_03-47-00PM-000_CustomizedView7242160357.png 1920w"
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
