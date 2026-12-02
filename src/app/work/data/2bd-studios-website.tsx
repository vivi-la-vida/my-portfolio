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
          "Our 9-person student studio is developing To Be Seen as a capstone in Duke University’s Game Design, Development, and Innovation program. Treating the studio as a professional team meant sharing who we were as well as what we were building.",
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
      blocks: [{
        kind: "bento",
        tiles: [
          {
            title: "Sketching the site",
            paragraphs: ["I looked at indie studio sites such as Gardens Interactive, then sketched Home, Game, About, and Contact. Those sketches guided the initial ChatGPT mockup and my first interactive prototype in Figma Make."],
            images: [
              {
                src: `${images}/wireframes-core.webp`,
                width: 1600,
                height: 1076,
                alt: "Four hand-drawn wireframes showing the Home, Games, and About layouts",
                caption: "Early layouts for Home, Game, and About.",
              },
              {
                src: `${images}/wireframes-team-contact.webp`,
                width: 1600,
                height: 656,
                alt: "Hand-drawn layouts for team portraits and a contact page with social links and a form",
                caption: "Ideas for introducing the team and getting in touch.",
              },
            ],
          },
          {
            title: "From game to studio",
            span: "tall",
            paragraphs: ["The first version put To Be Seen at the center. After testing, I rebuilt Home around 2BD Studios and gave the game its own page, leaving room for future titles."],
            images: [
              {
                src: `${images}/game-first-mockup.webp`,
                width: 360,
                height: 1080,
                alt: "Tall single-page mockup with illustrated woodland scenery behind the game, team, and contact sections",
                caption: "Version 1 put the game, team, and contact form on one page.",
              },
            ],
          },
          {
            title: "Postage stamps",
            paragraphs: ["I carried the game’s postcard motif into the team carousel and social links. A shared CSS design system kept those details consistent across pages, including a handwritten display face and rounded body type."],
            images: [
              {
                src: `${images}/team-stamps.webp`,
                width: 979,
                height: 238,
                alt: "Nine team portraits in postage-stamp frames with the selected portrait outlined in lavender",
                caption: "Visitors select a stamp to explore a team profile.",
              },
              {
                src: `${images}/contact-stamps.webp`,
                width: 711,
                height: 441,
                alt: "Hand-drawn Instagram, LinkedIn, YouTube, Steam, and email icons on postage stamps",
                caption: "The same stamp frames carry over to Contact.",
              },
            ],
          },
        ],
      }],
    },
    {
      id: "final-experience",
      title: "Outcome",
      blocks: [
        {
          kind: "text",
          paragraphs: ["The final site has four focused pages. Home introduces 2BD Studios, About introduces the team, Game covers To Be Seen and its Steam wishlist, and Contact uses a postcard form to open a pre-filled email draft. Separate routes made it easier to reuse buttons and cards across pages."],
        },
        {
          kind: "bento",
          tiles: [
            {
              title: "Paperclip banner",
              images: [
                {
                  src: `${images}/social-paperclip.webp`,
                  width: 1600,
                  height: 707,
                  alt: "A cream paper note held by a paperclip with LinkedIn, Instagram, and YouTube stamps",
                },
              ],
            },
            {
              title: "Postcard draft",
              images: [
                {
                  src: `${images}/social-postcard-draft.webp`,
                  width: 1440,
                  height: 459,
                  alt: "A flat lavender postcard with follow text, a postmark, and four social stamps",
                },
              ],
            },
            {
              title: "Final social postcard",
              span: "wide",
              paragraphs: ["I refined the banner into a layered postcard. Its postmark and four stamp links carry the same visual style as the team and contact pages."],
              images: [
                {
                  src: `${images}/social-postcard-final.webp`,
                  width: 1600,
                  height: 472,
                  alt: "The final Follow Us design with layered lavender postcards, a postmark, and four stamp links",
                },
              ],
            },
          ],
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
