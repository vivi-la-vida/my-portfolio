import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "the-misadventures-of-skylar-knight",
  title: "The Misadventures of Skylar Knight",
  subtitle: "A 2D/3D platformer game where you explore an island with enchanted books scattered around.",
  tools: "Unreal Engine",
  role: "3D Level Design, Environment Artist, UI/UX, Audio",
  timeline: "January 2026",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu.png",
    alt: "The Misadventures of Skylar Knight",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu.png 2484w"
  },
  summary: {
    overview: "A 2D/3D platformer about exploring an island and finding enchanted books.",
    process: "Designed the 3D environment and level, contributed to UI, and gathered music and sound effects.",
    challenges: "Balancing platforming difficulty and fun in a week-long game jam.",
    learningOutcomes: "Iterated on platforming challenges through level design and playtesting.",
  },
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b96da221f0302445ff_Screenshot%202026-01-26%20180908.png",
      alt: "The Misadventures of Skylar Knight project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b96da221f0302445ff_Screenshot%202026-01-26%20180908-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b96da221f0302445ff_Screenshot%202026-01-26%20180908-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b96da221f0302445ff_Screenshot%202026-01-26%20180908-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b96da221f0302445ff_Screenshot%202026-01-26%20180908-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b96da221f0302445ff_Screenshot%202026-01-26%20180908-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b96da221f0302445ff_Screenshot%202026-01-26%20180908.png 2231w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8909a6d1410b6ea4c_Screenshot%202026-01-26%20001232.png",
      alt: "The Misadventures of Skylar Knight project image 2",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8909a6d1410b6ea4c_Screenshot%202026-01-26%20001232-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8909a6d1410b6ea4c_Screenshot%202026-01-26%20001232-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8909a6d1410b6ea4c_Screenshot%202026-01-26%20001232-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8909a6d1410b6ea4c_Screenshot%202026-01-26%20001232-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8909a6d1410b6ea4c_Screenshot%202026-01-26%20001232.png 1948w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78db8576bde9c5329859_Screenshot%202026-01-26%20160316.png",
      alt: "The Misadventures of Skylar Knight project image 3",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78db8576bde9c5329859_Screenshot%202026-01-26%20160316-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78db8576bde9c5329859_Screenshot%202026-01-26%20160316-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78db8576bde9c5329859_Screenshot%202026-01-26%20160316-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78db8576bde9c5329859_Screenshot%202026-01-26%20160316-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78db8576bde9c5329859_Screenshot%202026-01-26%20160316-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78db8576bde9c5329859_Screenshot%202026-01-26%20160316.png 2293w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b89246c7e09004b669_image.png",
      alt: "The Misadventures of Skylar Knight project image 4",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b89246c7e09004b669_image-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b89246c7e09004b669_image-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b89246c7e09004b669_image-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b89246c7e09004b669_image-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b89246c7e09004b669_image.png 1859w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8e20be1c8eebf9a30_image4.png",
      alt: "The Misadventures of Skylar Knight project image 5",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8e20be1c8eebf9a30_image4-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8e20be1c8eebf9a30_image4-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8e20be1c8eebf9a30_image4-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8e20be1c8eebf9a30_image4-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b8e20be1c8eebf9a30_image4.png 1917w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b90ff2de41b176d47a_image2.png",
      alt: "The Misadventures of Skylar Knight project image 6",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b90ff2de41b176d47a_image2-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b90ff2de41b176d47a_image2-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b90ff2de41b176d47a_image2-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b90ff2de41b176d47a_image2-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697e78b90ff2de41b176d47a_image2.png 1911w"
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
                    <em>{"The Misadventures of Skylar Knight"}</em>
                    {
                      ' is a 3D/2D platformer game created for a week long game jam with the theme "Diving Deeper". This was a collaborative project with a total of 6 members.'
                    }
                  </p>
                  <p>
                    {
                      "Enter the books to defeat the final wizard boss at the top by exploring the fantasy island! Jump on magical mushrooms and spooky skeletons, cross treacherous waterfalls, and scale mountains to reach each book. Dive deeper into the stories and eventually reach the wizard to leave the world. Download the game "
                    }
                    <a href="https://vsvwnl.itch.io/themisadventuresofskylarknight">
                      <strong>{"here"}</strong>
                    </a>
                    {"!"}
                  </p>
                  <p>
                    {
                      "As the sole 3D environment artist and level designer, I worked on creating a level that combines both challenges and fun. I also worked on the UI and gathered some audio for the game, including background music and SFX. "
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
                      "- Familiarity with the workflow of white-boxing and understanding where to place certain platforming elements."
                    }
                  </p>
                  <p>
                    {
                      "- The importance of source control and communicating with team members when certain levels or blueprints are checked out."
                    }
                  </p>
                  <p>
                    {
                      "- Iterating over multiple level design choices, playtesting, and balancing platforming challenges."
                    }
                  </p>
                  <p>
                    {
                      'Every placement and design choice in a level is intentional, even with environment elements that are there to "look pretty".'
                    }
                  </p>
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
                    "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FZ_t7Hs3AwJU%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DZ_t7Hs3AwJU&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FZ_t7Hs3AwJU%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube"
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
