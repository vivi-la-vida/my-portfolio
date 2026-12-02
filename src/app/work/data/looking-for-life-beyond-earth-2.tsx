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
  overview:
    "B(I)OOM is a Three.js story about overcoming challenges that unfolds as visitors scroll. In the final scene, I used the visitor’s camera to cast them as the sun and bring them into the story’s metaphor. Building toward that reveal taught me how to connect a personalized interaction to the narrative that precedes it.",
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
        kind: "bento",
        tiles: [
          {
            title: "A scroll-driven story",
            span: "wide",
            content: (
              <>
                <p>
                  {
                    "B(I)OOM is a scroll-based interaction telling the story of growth, challenge, and overcoming where the final scene utilizes the camera to capture the user's face. The idea is to convey that you are the sun that can overcome your challenges and continue to grow. This project was created using three.js."
                  }
                </p>
              </>
            ),
            images: [{
              src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164148df701f075746054_671163f96c58ef2c2437a493_Screenshot%25202024-10-17%2520at%252015-22-08%2520Adobe%2520Portfolio%2520Build%2520your%2520own%2520personalized%2520website.png",
              alt: "Screenshot of the B(I)OOM experience",
            }],
          },
          {
            images: [{
              src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9b00fb78a6bc0acd5f3d_672a9a5f5a8351a4013fc766_B(I)OOM-2.png",
              alt: "Second scene from B(I)OOM",
            }],
          },
          {
            images: [{
              src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9b00fb78a6bc0acd5f45_672a99ac90b6722fb5adb3a9_B(I)OOM-3.png",
              alt: "Third scene from B(I)OOM",
            }],
          },
        ],
      }],
    },
  ],
} satisfies ProjectCaseStudy;
