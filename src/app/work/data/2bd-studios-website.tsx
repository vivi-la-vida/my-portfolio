import styles from "../components/case-study.module.css";
import type { ProjectCaseStudy, ProjectImage } from "./types";

const images = "/images/projects/2bd-studios";
const heroImage: ProjectImage = {
  src: `${images}/hero.png`,
  alt: "An illustrated mug mascot beneath the 2BD Studios logo on a cloudy lavender background",
  caption: "The 2BD Studios hero introduces the mascot and the studio’s mission.",
};

const study: ProjectCaseStudy = {
  slug: "2bd-studios-website",
  title: "2BD Studios Website",
  subtitle: "A website for 2BD Studios, the game studio behind To Be Seen.",
  tools: "Next.js, React, Codex",
  role: "Web Developer, UI/UX Designer",
  timeline: "Oct 2026 – Nov 2026",
  liveSite: { href: "https://www.2bdstudios.com/", label: "Visit Live Website ↗" },
  heroImage,
  overview: "I designed and built the website for 2BD Studios, the 10-person student team behind To Be Seen. The site introduces the studio and gives playtesters, recruiters, and publishers a place to meet the team, explore the game, and wishlist it on Steam.",
  carouselImages: [
    heroImage,
    {
      src: `${images}/gallery-game.png`,
      alt: "To Be Seen game page with a dusk woodland scene and Steam wishlist link",
      caption: "To Be Seen has a dedicated page for its story, mechanics, and Steam wishlist links.",
    },
    {
      src: `${images}/gallery-home.png`,
      alt: "2BD Studios home page with a studio introduction above an illustrated game teaser",
      caption: "The final home page gives visitors a clear path to learn about the studio or explore the game.",
    },
    {
      src: `${images}/gallery-contact.png`,
      alt: "Postcard-style contact form beside postage-stamp social icons",
      caption: "The contact page pairs custom stamp icons with a form that opens a pre-filled email draft.",
    },
  ],
  sections: [
    {
      id: "context-and-problem",
      title: "Context and Problem",
      blocks: [{
        kind: "text",
        paragraphs: [
          "Our 10-person student studio is developing To Be Seen as a capstone in Duke University’s Game Design, Development, and Innovation program. Treating the studio as a professional team meant sharing who we were as well as what we were building.",
          "As we approached launch and met recruiters, developers, and publishers at industry events, we needed a destination they could revisit after a conversation. The site gives visitors a place to explore the game, follow development updates, and meet the team.",
        ],
      }],
    },
    {
      id: "research-and-findings",
      title: "Research and Findings",
      blocks: [
        {
          kind: "text",
          paragraphs: ["I tested two versions. Version 1 put the game and studio on a single game-first page. Version 2 led with the studio and gave the game a dedicated page. Two participants compared both versions, and two tested Version 2 exclusively."],
        },
        {
          kind: "existing",
          content: (
            <aside className={styles.callout} data-tint="ocean" aria-label="Key findings">
              <ul>
                <li><strong>Multi-page clarity.</strong> Both participants who compared the versions preferred Version 2 and found the studio and game easier to distinguish.</li>
                <li><strong>Navigation habits.</strong> Most visitors used the top navigation, with on-page buttons offering another route. One Version 2 tester mistook a loading transition for a jump within the same page.</li>
                <li><strong>Scroll cue visibility.</strong> The hero hides the navigation until the visitor scrolls. One tester wanted a larger, higher-contrast scroll indicator.</li>
              </ul>
            </aside>
          ),
        },
      ],
    },
    {
      id: "design-decisions",
      title: "Design Decisions",
      blocks: [
        {
          kind: "split",
          paragraphs: ["I looked at indie studio sites such as Gardens Interactive, then sketched layouts for Home, Game, About, and Contact. I used those sketches to prompt an initial ChatGPT mockup and built the first interactive prototype in Figma Make."],
          image: {
            src: `${images}/process-sketches.png`,
            alt: "Hand-drawn wireframes for the home, game, studio, and contact pages",
            caption: "Early sketches explored navigation, content hierarchy, and team and contact layouts.",
          },
        },
        {
          kind: "split",
          imageFirst: true,
          paragraphs: ["The first version put most of the focus on To Be Seen. Since the domain belongs to the studio, I rebuilt Home around 2BD Studios and moved game-specific details to the Game page. That reduced repetition and gave the studio room to feature future titles."],
          image: {
            src: `${images}/process-v1-mockup.png`,
            alt: "Tall single-page mockup using illustrated game scenery behind the content",
            caption: "The game-first mockup from the first iteration.",
          },
        },
        {
          kind: "split",
          paragraphs: [
            "I carried To Be Seen’s postcard motif into the team carousel and social icons through postage-stamp frames. The carousel presents nine team profiles.",
            "I wrote a CSS design system to keep the AI-assisted layouts consistent, paired a handwritten display face with a rounded serif for body copy, and removed repetitive eyebrow labels.",
          ],
          image: {
            src: `${images}/process-team-stamps.png`,
            alt: "Nine team portraits displayed in postage-stamp frames",
            caption: "Stamp-shaped portraits let visitors select individual team profiles.",
          },
        },
      ],
    },
    {
      id: "final-experience",
      title: "Outcome",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "The final site has four focused pages. Home introduces the studio and teases the game. About explains the studio’s philosophy and lets visitors explore the team carousel. Game covers the story, mechanics, gameplay video, and Steam wishlist links. Contact opens a pre-filled email draft from an interactive postcard.",
            "Separate routes made the code easier to maintain and encouraged reuse across buttons and cards. I reworked an early paperclip-style social banner into a postcard component with the same stamp icons used elsewhere on the site.",
          ],
        },
        {
          kind: "media",
          image: {
            src: `${images}/process-socials-comparison.png`,
            alt: "Early paperclip-style social banner above the final postcard-style social component",
            caption: "Before (top) and after (bottom). The postcard version brings the social links into the site’s shared visual style.",
          },
        },
      ],
    },
    {
      id: "reflection",
      title: "Reflection",
      blocks: [{
        kind: "text",
        paragraphs: [
          "I’d like to bring more of the game into the site by incorporating our jellyfish model and replacing remaining placeholder art with in-game screenshots. I’d also prioritize the mobile experience, since many industry contacts will first open the link on their phones at events.",
          "Sketching before prompting helped me make the design decisions myself. ChatGPT, Figma Make, and Codex sped up prototyping and implementation, while a clear design system and repeated user testing helped the site feel cohesive.",
        ],
      }],
    },
  ],
};

export default study;
