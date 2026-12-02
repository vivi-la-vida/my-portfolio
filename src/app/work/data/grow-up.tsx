import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "grow-up",
  title: "Grow Up",
  subtitle: "An FPS game where you enter childhood TV shows and movies, but they're not how you remember it to be...",
  tools: "Unity, Meta Quest 3, Blender",
  role: "VR, Level Designer, UI, Project Manager",
  timeline: "April 2024 - May 2024",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1).png",
    alt: "Grow Up",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1).png 3840w"
  },
  summary: {
    overview: "A VR game in which players enter distorted versions of familiar childhood media.",
    process: "Worked on level design, UI, and project coordination using Unity and Meta Quest 3.",
    challenges: "Making familiar environments support the game’s unsettling reinterpretation.",
    learningOutcomes: "Practiced rigging character models and implementing animations.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755.png",
      alt: "Grow Up project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640df9f22b9070765fdd38_Screenshot%202026-01-11%20154755.png 3171w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116.png",
      alt: "Grow Up project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d92cb27286f22f411b0_Screenshot%202026-01-11%20155116.png 2634w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831.png",
      alt: "Grow Up project image 3",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69640d6c26e24c80ffeb27d2_Screenshot%202024-05-05%20155831.png 2193w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2).png",
      alt: "Grow Up project image 4",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2)-p-3200.png 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c6c12f543ecc5e3af9af_Grow%20Up%20Title%20Slides(2).png 3840w"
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
                    {"Enter the world of childhood media "}
                    <em>{"Minions"}</em>
                    {", "}
                    <em>{"Barney"}</em>
                    {", and "}
                    <em>{"Teletubbies, "}</em>
                    {
                      "but the twist is that they're not how you remembered them to be. Instead of the happy childhood memories, these characters are out to get you and the goal is to revert them back to their original form. In this FPS game, you save your childhood by shooting the evil characters to turn them back to good and return to your world!"
                    }
                  </p>
                  <p>
                    {
                      "This was my first project in game design and development. While it's no where near what we originally intended the game to be, it ended up being a very fun project to work on. I mainly worked on the environment and character model implementation, as well as the UI and some game mechanics such as the gun. I also converted the game to VR, specifically for Meta Quest 3."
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
                      "- Having fun with teammates and working together to solve issues that we each had. For instance, when the programmer had an issue with the gun not working properly, I would take a look and try to solve it as well."
                    }
                  </p>
                  <p>
                    {
                      "- Pivoting ideas and implementing new ones as we go if something doesn't work out in the first place."
                    }
                  </p>
                  <p>{"- Character model rigging and animation implementation"}</p>
                  <p>{"‍"}</p>
                  <figure className="w-richtext-align-center w-richtext-figure-type-image">
                    <div>
                      <PortfolioImage
                        alt=""
                        src="https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696efd324b5ac09ac8091d69_Screenshot%202026-01-11%20154453(1).png"
                        loading="lazy"
                      />
                    </div>
                  </figure>
                  <p>{"‍"}</p>
                </div>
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
                    "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FepY1lpPqK4w%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DepY1lpPqK4w&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FepY1lpPqK4w%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube"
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
