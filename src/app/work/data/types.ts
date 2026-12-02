import type { ReactNode } from "react";

export type ProjectImage = {
  src: string;
  alt: string;
  srcSet?: string;
  caption?: string;
  width?: number;
  height?: number;
};

type BentoTile = {
  title?: string;
  paragraphs?: string[];
  content?: ReactNode;
  images?: ProjectImage[];
  span?: "wide" | "tall";
};

export type ContentBlock =
  | { kind: "text"; paragraphs: string[] }
  | { kind: "media"; image: ProjectImage }
  | { kind: "video"; src: string; title: string; caption?: string }
  | { kind: "split"; image: ProjectImage; paragraphs: string[]; imageFirst?: boolean }
  | { kind: "callout"; text: string; tint?: "ocean" | "sunshine" }
  | { kind: "grid"; images: ProjectImage[]; columns?: 2 | 3 }
  | { kind: "bento"; tiles: BentoTile[] }
  | { kind: "existing"; content: ReactNode };

export type ProcessSection = { id: string; title: string; blocks: ContentBlock[] };

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  tools: string;
  role: string;
  timeline: string;
  tags?: string[];
  heroImage: ProjectImage;
  overview: string;
  liveSite?: { href: string; label: string };
  carouselImages: ProjectImage[];
  sections: ProcessSection[];
};
