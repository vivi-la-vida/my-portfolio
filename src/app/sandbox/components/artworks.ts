export const categories = [
  { id: "code", title: "p5.js" },
  { id: "modeling", title: "3D Modeling" },
  { id: "random", title: "Random" },
  { id: "environment", title: "Environment Art" },
  { id: "hobbies", title: "Journaling, Painting, etc." },
] as const;

export type Artwork = {
  label: string;
  category: (typeof categories)[number]["id"];
  src: string;
  srcSet?: string;
  sizes?: string;
  href?: string;
};

export const artworks: Artwork[] = [
  {
    label: "Memory Lane Machine",
    category: "modeling",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a89e3e34cf5c7e0ebba1c_MemoryLane-1.PNG",
    href: "/projects/memory-lane-machine",
  },
  {
    label: "WALL-E",
    category: "modeling",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a9130258952c3b0ddc5c0_walle-final.jpg",
    href: "/projects/wall-e",
  },
  {
    label: "Memory Lane Machine concept sketch",
    category: "modeling",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671a8f75b0663931419cc9c3_memory_machine.jpg",
    href: "/projects/memory-lane-machine",
  },
  {
    label: "I Do(?) Aftermath",
    category: "environment",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671ab5254e058fe285201371_w2_aftermath-0.jpg",
    href: "/projects/i-do-aftermath",
  },
  {
    label: "I Do(?) Aftermath environment detail",
    category: "environment",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc77aaff87b28d5e25_w2_aftermath-4.jpg",
    href: "/projects/i-do-aftermath",
  },
  {
    label: "I Do(?) Aftermath alternate view",
    category: "environment",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/672a9fbc2b579be0908aa6d7_w2_aftermath-5.jpg",
    href: "/projects/i-do-aftermath",
  },
  {
    label: "For the Mems",
    category: "code",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c6335fcbe13a7ba0415cd_ForTheMems.gif",
  },
  {
    label: "3D web experiment",
    category: "random",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c60f6eca51b63d2b37afc_3js.gif",
  },
  {
    label: "p5.js portrait",
    category: "code",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c60c9c0a6d8654bb073c7_p5portrait.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c60c9c0a6d8654bb073c7_p5portrait-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c60c9c0a6d8654bb073c7_p5portrait.png 625w",
  },
  {
    label: "Programming sketch",
    category: "code",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c600eb0d8732370f83e87_prog4.png",
  },
  {
    label: "Flying with Kiki",
    category: "code",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5ff2249480e4a61c5228_FlyingWithKiki.gif",
  },
  {
    label: "Data visualization",
    category: "code",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5fcedd05a74a5753853e_dataviz.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5fcedd05a74a5753853e_dataviz-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5fcedd05a74a5753853e_dataviz.png 768w",
  },
  {
    label: "Game experiment",
    category: "random",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5d3b0486a663fb1caba3_game.gif",
  },
  {
    label: "Bullet journal",
    category: "hobbies",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c597605faeb5e1b3cb454_bujo-ezgif.com-speed.gif",
  },
  {
    label: "Digital portrait 5",
    category: "environment",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58f1710782b99c2205d8_w1_portrait-5.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58f1710782b99c2205d8_w1_portrait-5-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58f1710782b99c2205d8_w1_portrait-5-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58f1710782b99c2205d8_w1_portrait-5-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58f1710782b99c2205d8_w1_portrait-5-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58f1710782b99c2205d8_w1_portrait-5-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58f1710782b99c2205d8_w1_portrait-5.png 2273w",
  },
  {
    label: "Digital portrait 2",
    category: "environment",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58e06dc441bf175f6a83_w1_portrait-2.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58e06dc441bf175f6a83_w1_portrait-2-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58e06dc441bf175f6a83_w1_portrait-2-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58e06dc441bf175f6a83_w1_portrait-2-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58e06dc441bf175f6a83_w1_portrait-2-p-1600.png 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58e06dc441bf175f6a83_w1_portrait-2-p-2000.png 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58e06dc441bf175f6a83_w1_portrait-2.png 2147w",
  },
  {
    label: "p5.js sketch",
    category: "code",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5855235f0f9b121a9168_Screenshot%202023-03-24%20at%2009-45-57%20p5.js%20sketch.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5855235f0f9b121a9168_Screenshot%202023-03-24%20at%2009-45-57%20p5.js%20sketch-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5855235f0f9b121a9168_Screenshot%202023-03-24%20at%2009-45-57%20p5.js%20sketch-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5855235f0f9b121a9168_Screenshot%202023-03-24%20at%2009-45-57%20p5.js%20sketch.png 995w",
  },
  {
    label: "Strawberry",
    category: "hobbies",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5837cfdadc90274f1ed6_Strawberry-crop.jpg",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5837cfdadc90274f1ed6_Strawberry-crop-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5837cfdadc90274f1ed6_Strawberry-crop-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5837cfdadc90274f1ed6_Strawberry-crop-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5837cfdadc90274f1ed6_Strawberry-crop-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c5837cfdadc90274f1ed6_Strawberry-crop.jpg 1897w",
  },
  {
    label: "Painting",
    category: "hobbies",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c581ee5ee65bfddf45444_painting-0-1024w.jpg",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c581ee5ee65bfddf45444_painting-0-1024w-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c581ee5ee65bfddf45444_painting-0-1024w-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c581ee5ee65bfddf45444_painting-0-1024w-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c581ee5ee65bfddf45444_painting-0-1024w.jpg 1431w",
  },
  {
    label: "April 2020 artwork",
    category: "hobbies",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231.jpg",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231-p-2600.jpg 2600w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c58019944ff0652e3351f_20200414_124231.jpg 3145w",
  },
  {
    label: "Buds",
    category: "modeling",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57efa6351e198d310aea_buds3.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57efa6351e198d310aea_buds3-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57efa6351e198d310aea_buds3-p-800.png 800w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57efa6351e198d310aea_buds3-p-1080.png 1080w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57efa6351e198d310aea_buds3.png 1270w",
  },
  {
    label: "Shadow study",
    category: "modeling",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57dde6fbff166b533a94_em-shadow.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57dde6fbff166b533a94_em-shadow-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57dde6fbff166b533a94_em-shadow.png 736w",
  },
  {
    label: "Yakult",
    category: "modeling",
    src: "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57b5710782b99c219865_yakult1.png",
    sizes:
      "(max-width: 767px) 96vw, (max-width: 991px) 31vw, (max-width: 1439px) 32vw, 33vw",
    srcSet:
      "https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57b5710782b99c219865_yakult1-p-500.png 500w, https://cdn.prod.website-files.com/67097c8a73b17c9359b39d58/671c57b5710782b99c219865_yakult1.png 736w",
  },
];
