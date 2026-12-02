import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "overpriced",
  title: "Overpriced",
  subtitle: "A 3-day \"Pay-To-Win\" game jam project where players have to collect \"Face Card\" currency to progress through the game.",
  tools: "Unreal Engine",
  role: "Level Designer, UI, Artist, Voice Actor",
  timeline: "November 2025",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011.png",
    alt: "Overpriced",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011.png 2540w"
  },
  summary: {
    overview: "A pay-to-win satire where progress depends on collecting Face Cards.",
    process: "Designed levels, gathered and made assets, and recorded voice lines during a three-day jam.",
    challenges: "Making levels intuitive and challenging within a short production window.",
    learningOutcomes: "Practiced taking levels from draft to final and collaborating under time pressure.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229.png",
      alt: "Overpriced project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d85e95d5e16d53a7144_Screenshot%202025-11-17%20111229.png 2553w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357.png",
      alt: "Overpriced project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d860df3312feb8163db_Screenshot%202025-11-17%20111357.png 2546w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422.png",
      alt: "Overpriced project image 3",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d8579cf74d51eb580e6_Screenshot%202025-11-17%20111422.png 2549w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234.png",
      alt: "Overpriced project image 4",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641cca73c06ee76636079f_Screenshot%202025-11-17%20112234.png 2535w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047.png",
      alt: "Overpriced project image 5",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641d852a0dce5f45d5c3e4_Screenshot%202025-11-17%20112047.png 2554w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526.png",
      alt: "Overpriced project image 6",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69641ccb52120388fb869af4_Screenshot%202025-11-17%20111526.png 2552w"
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
                    <em>{"Overpriced"}</em>
                    <strong>
                      <em> </em>
                    </strong>
                    {
                      'is a satirical, Stanley Parable-inspired title created by a four-person team for a "Pay-To-Win" game jam. In this project, we explored how far microtransactions could be pushed by making all progression entirely dependent on the in-game currency, "Face Cards." Try the game out yourself '
                    }
                    <a target="_blank" href="https://justhmmph.itch.io/overpriced">
                      <strong>{"here"}</strong>
                    </a>
                    {"!"}
                  </p>
                  <p>
                    {
                      'Throughout the development process I worked on the level design of each section. I collected assets to add the the level as well as created my own. For each level, I wanted to make it consistent, but visually appealing and suitable to the theme. Since it was a game jam, this project was a chance develop a playable game in a constrained amount of time. We ended up receiving an award for "Best Audio Design", which was recorded by a teammate and me.'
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
                      "- Collaboration with teammates and rapid development in a short amount of time."
                    }
                  </p>
                  <p>
                    {
                      "- Produce ideas with others and execute them to match the game theme."
                    }
                  </p>
                  <p>
                    {
                      "- Create levels that are intuitive but also challenging for players."
                    }
                  </p>
                  <p>
                    {
                      "- Understand the pipeline of drafting a level, iterating through ideas, and finalizing it."
                    }
                  </p>
                  <p>{"- Have fun!"}</p>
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
                    "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FHm3dMcvFrrE%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DHm3dMcvFrrE&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FHm3dMcvFrrE%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube"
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
