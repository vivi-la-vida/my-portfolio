import twoBdStudiosWebsite from "./2bd-studios-website";
import allPartOfTheGame from "./all-part-of-the-game";
import awokenByAMeme from "./awoken-by-a-meme";
import cookOffChaos from "./cook-off-chaos";
import diveBackInTimeMv from "./dive-back-in-time-mv";
import feedNoFace20 from "./feed-no-face-2-0";
import growUp from "./grow-up";
import iDoAftermath from "./i-do-aftermath";
import lookingForLifeBeyondEarth2 from "./looking-for-life-beyond-earth-2";
import memoryLaneMachine from "./memory-lane-machine";
import overpriced from "./overpriced";
import theMisadventuresOfSkylarKnight from "./the-misadventures-of-skylar-knight";
import toBeSeen from "./to-be-seen";
import wallE from "./wall-e";
import wistarWager from "./wistar-wager";
import { projects } from "../components/projects";
import type { ProjectCaseStudy } from "./types";

const caseStudies: ProjectCaseStudy[] = [
  twoBdStudiosWebsite,
  allPartOfTheGame,
  awokenByAMeme,
  cookOffChaos,
  diveBackInTimeMv,
  feedNoFace20,
  growUp,
  iDoAftermath,
  lookingForLifeBeyondEarth2,
  memoryLaneMachine,
  overpriced,
  theMisadventuresOfSkylarKnight,
  toBeSeen,
  wallE,
  wistarWager,
];

export const studies = projects.flatMap((project) => {
  const study = caseStudies.find(({ slug }) => project.href === `/work/${slug}`);
  return study ? [{ ...study, tags: project.tags }] : [];
});
