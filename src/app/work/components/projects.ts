export type Project = {
  href: string;
  category: "recent" | "archive" | "playground";
  title: string;
  tags: string[];
  description: string;
  imagePosition?: string;
  image: { src: string; sizes?: string; srcSet?: string };
};

const twoBdStudiosProject: Project = {
  href: "/work/2bd-studios-website",
  category: "recent",
  title: "2BD Studios Website",
  tags: ["Website", "Solo"],
  description: "A website for 2BD Studios, the game studio behind To Be Seen.",
  image: { src: "/images/projects/2bd-studios/hero.png" },
};

export const projects: Project[] = [
  {
    href: "/work/to-be-seen",
    category: "recent",
    title: "To Be Seen",
    tags: ["3D Game", "Group (9)"],
    description:
      "A cozy, narrative-driven puzzle adventure about a wandering spirit navigating the space between life and death to find her way home.",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6af5eee168eeb7f1a19876c3_Screenshot_2026-09-14_230152.png 2067w",
    },
  },
  twoBdStudiosProject,
  {
    href: "/work/the-misadventures-of-skylar-knight",
    category: "recent",
    title: "The Misadventures of Skylar Knight",
    imagePosition: "left center",
    tags: ["2D/3D Game", "Group (6)"],
    description:
      "A 2D/3D platformer game where you explore an island with enchanted books scattered around.",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/697b87ff3bfb0c6c5b0ca008_StartMenu.png 2484w",
    },
  },
  {
    href: "/work/wistar-wager",
    category: "archive",
    title: "Wistar Wager",
    tags: ["3D Game", "Group (6)"],
    description:
      "As a lone test subject in a mysterious facility, navigate through puzzles and lead yourself deeper into a labyrinth in hopes of finding your way out! ",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/69657f2f1f3d10d8b26fe5b2_wistar-wager.png 1489w",
    },
  },
  {
    href: "/work/overpriced",
    category: "recent",
    title: "Overpriced",
    imagePosition: "right center",
    tags: ["2.5D Game", "Group (4)"],
    description:
      'A 3-day "Pay-To-Win" game jam project where players have to collect "Face Card" currency to progress through the game.',
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696422bbefe1f7d7246d175b_Screenshot%202025-11-17%20111011.png 2540w",
    },
  },
  {
    href: "/work/all-part-of-the-game",
    category: "recent",
    title: "All Part of the Game",
    tags: ["Digi-Physical Game", "Solo"],
    description:
      "A two player immersive experience exploring the use of video games to foster connection.",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/696f039848f1f34ad5267f62_Screenshot%202026-01-19%20232438.png 2544w",
    },
  },
  {
    href: "/work/grow-up",
    category: "archive",
    title: "Grow Up",
    tags: ["3D Game", "Group (3)"],
    description:
      "An FPS game where you enter childhood TV shows and movies, but they're not how you remember it to be...",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1).png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1)-p-2600.png 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/6904c756b7eacc67245447cb_Grow%20Up%20Title%20Slides(1)(1).png 3840w",
    },
  },
  {
    href: "/work/cook-off-chaos",
    category: "recent",
    title: "Cook-Off Chaos",
    tags: ["Board Game", "Group (3)"],
    description:
      "A board game where you play as a chef to collect ingredients and cook-off!",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg.jpg",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671314751ca3d103681f1f29_Cook-Off_Chaos_2024-Jun-19_08-29-57PM-000_CustomizedView1263522598_jpg.jpg 1920w",
    },
  },
  {
    href: "/work/looking-for-life-beyond-earth-2",
    category: "archive",
    title: "B(I)OOM",
    tags: ["Web-Based ", "Solo"],
    description:
      "A scroll-based three.js interaction that tells a story of growth, challenge, and overcoming.",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671164238894be064025ce45_Screenshot-2023-12-10-124123-1024x640.png 1024w",
    },
  },
  {
    href: "/work/memory-lane-machine",
    category: "playground",
    title: "Memory Lane Machine",
    tags: ["3D Modeling", "Solo"],
    description:
      'A 3D model claw machine containing other 3D models I created for a course called "CAD for Virtual and Reality".',
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1.PNG",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1.PNG 1280w",
    },
  },
  {
    href: "/work/awoken-by-a-meme",
    category: "archive",
    title: "Have You Ever Had a Dream Like This?",
    tags: ["3D Realtime Video", "Solo"],
    description:
      "Have you ever had a dream that you, um, you had, your, you- you could do anything?",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/67197261e84657e3d509a578_meme4.png 2215w",
    },
  },
  {
    href: "/work/wall-e",
    category: "playground",
    title: "WALL-E",
    tags: ["3D Modeling", "Solo"],
    description: "3D model of WALL-E created in Fusion360.",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final.jpg",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final.jpg 1920w",
    },
  },
  {
    href: "/work/dive-back-in-time-mv",
    category: "archive",
    title: "Dive Back in Time MV",
    tags: ["3D Video", "Solo"],
    description:
      "A music video created in Unreal Engine that reminisces on a time that I wish I could return to.",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo.png",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a93c0c2a61831ab0b1037_w6-MusicVideo.png 2393w",
    },
  },
  {
    href: "/work/i-do-aftermath",
    category: "playground",
    title: "I Do(?) Aftermath",
    tags: ["3D Art", "Solo"],
    description: "What happened after the wedding?",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0.jpg",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0.jpg 1920w",
    },
  },
  {
    href: "/work/feed-no-face-2-0",
    category: "archive",
    title: "Feed No Face 2.0",
    imagePosition: "center 10%",
    tags: ["Digi-Physical Game", "Solo"],
    description:
      "A catch-and-eat game using physical interactions which are reflected in the digital game. ",
    image: {
      src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace.jpg",
      sizes:
        "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
      srcSet:
        "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace-p-3200.jpg 3200w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a96efb25963cea8088dd7_FeedNoFace.jpg 3647w",
    },
  },
];

export const workProjects = projects.filter(({ category }) => category === "recent" || category === "archive");
