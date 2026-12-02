"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "./projects";

// The weighted tracks follow the attached Originkit Dynamic Grid Gallery.
function tracks(count: number, active: number | null) {
  return Array.from({ length: count }, (_, index) => {
    const weight = active === null ? 1 : index === active ? 1.95 : 0.9;
    return `minmax(0, ${weight}fr)`;
  }).join(" ");
}

function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  const grid = event.currentTarget;
  const links = [...grid.querySelectorAll<HTMLAnchorElement>("a")];
  const current = links.findIndex((link) => link === event.target);
  if (current < 0) return;

  const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
  const column = current % columns;
  const step = {
    ArrowLeft: column > 0 ? -1 : 0,
    ArrowRight: column < columns - 1 ? 1 : 0,
    ArrowUp: -columns,
    ArrowDown: columns,
  }[event.key];
  if (step === undefined) return;

  event.preventDefault();
  if (step) links[current + step]?.focus();
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const active = hovered ?? focused;

  const desktopRows = Math.ceil(projects.length / 3);
  const tabletRows = Math.ceil(projects.length / 2);
  const style = {
    "--works-grid-columns": tracks(3, active === null ? null : active % 3),
    "--works-grid-rows": tracks(
      desktopRows,
      active === null ? null : Math.floor(active / 3),
    ),
    "--works-grid-desktop-row-count": desktopRows,
    "--works-grid-tablet-columns": tracks(2, active === null ? null : active % 2),
    "--works-grid-tablet-rows": tracks(
      tabletRows,
      active === null ? null : Math.floor(active / 2),
    ),
    "--works-grid-tablet-row-count": tabletRows,
  } as CSSProperties;

  return (
    <div
      className="dynamic-works-grid"
      role="list"
      style={style}
      onPointerLeave={() => setHovered(null)}
      onPointerCancel={() => setHovered(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null);
      }}
      onKeyDown={moveFocus}
    >
      {projects.map((project, index) => (
        <div
          key={project.href}
          role="listitem"
          data-expanded={active === index}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") {
              setHovered(index);
            }
          }}
          onFocus={(event) => {
            if (event.target.matches(":focus-visible")) {
              setHovered(null);
              setFocused(index);
            }
          }}
        >
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}
