import type { ProjectCaseStudy } from "./types";

const data = {
  slug: "to-be-seen",
  title: "To Be Seen",
  subtitle: "A cozy, narrative-driven puzzle adventure about a wandering spirit navigating the space between life and death to find her way home.",
  tools: "Unreal Engine 5.6",
  role: "Creative Director, Level Designer, Technical Artist, UI Designer, Audio Engineer, Narrative Designer",
  timeline: "Oct 2025 - Present",
  heroImage: {
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152.png",
    alt: "To Be Seen",
    srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152.png 2067w"
  },
  overview:
    "In To Be Seen, a wandering spirit searches for a way home by reliving family memories. I led a nine-person team across art, gameplay, and narrative, and designed the flow of the third-person levels to guide players into first-person memories. I took those levels from sketches through polish, built a spline tool to speed up that work, and implemented the game’s base audio subsystem.",
  carouselImages: [
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3.png",
      alt: "To Be Seen project image 1",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639ac8e2ffc6068ee1_TBSMenu-C2O6Vby3.png 1919w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f962c68d97f9ad6d4498_ScreenRecording2026-11-10154012-ezgif.com-video-to-gif-converter.gif",
      alt: "To Be Seen project image 2"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image.png",
      alt: "To Be Seen project image 3",
      srcSet: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f9639762b5ec84b4d9dc_image.png 2035w"
    },
    {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5f96d7d0cbb7aaca40240_ScreenRecording2026-11-10152845-ezgif.com-video-to-gif-converter.gif",
      alt: "To Be Seen project image 4"
    }
  ]
};
export default {
  ...data,
  sections: [
    {
      id: "ideation",
      title: "Ideation",
      blocks: [{
        kind: "text",
        paragraphs: ["To Be Seen is a narrative-driven puzzle exploration game set in the space between life and death. You play as a wandering spirit in the In-Between, searching for a way back home. To move forward, you must possess your family members from a third-person view and relive their memories from a first-person perspective. Through this, you experience their joys, regrets, and hidden truths through their eyes. By understanding how they see the world– and how they see you– you uncover what it truly means to be seen."],
      }],
    },
    {
      id: "process",
      title: "Process",
      blocks: [{
        kind: "bento",
        tiles: [
          {
            title: "Creative direction",
            paragraphs: ["As the Creative Director on a 9 person team, I led the direction of the game from art, gameplay mechanics, and narrative."],
            images: [data.carouselImages[0]],
          },
          {
            title: "Level design",
            paragraphs: [
              "Aside from the overall game direction, I worked on level design, specifically the player flow for the levels in the In Between.",
              "I mapped the flow of the In-Between levels from sketches and top-down maps through blockout and polish.",
            ],
            images: [data.carouselImages[1]],
          },
        ],
      }],
    },
    {
      id: "challenges",
      title: "Challenges",
      blocks: [{ kind: "callout", text: "Guide players intentionally between third-person exploration and first-person memories." }],
    },
    {
      id: "learning-outcomes",
      title: "Learning Outcomes",
      blocks: [{ kind: "text", paragraphs: ["I built a base audio subsystem in C++ and Blueprints and created a spline tool for faster level design."] }],
    },
    {
      id: "project-media",
      title: "Project Video",
      blocks: [{ kind: "video", title: "To Be Seen project video", src: "https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2Ftdk6lrjkPFo%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dtdk6lrjkPFo&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2Ftdk6lrjkPFo%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube" }],
    },
  ],
} satisfies ProjectCaseStudy;
