"use client";

import { useId, type KeyboardEvent } from "react";
import { ProjectCard } from "@/components/ProjectCard";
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
  const id = useId();
  const grid = `[id="${id}"]`;
  // Generate the track weights for this gallery's item count. CSS selects the
  // active cell directly, including before the keyboard handler hydrates.
  const rules = [3, 2].map((columns) => {
    const rows = Math.ceil(projects.length / columns);
    const viewport = columns === 3 ? "(width > 900px)" : "(540px < width <= 900px)";
    const weights = (index: number | null) => `
      --works-grid-columns: ${tracks(columns, index === null ? null : index % columns)};
      --works-grid-rows: ${tracks(rows, index === null ? null : Math.floor(index / columns))};
    `;
    const selection = projects.map((_, index) => {
      const cell = `> [role="listitem"]:nth-child(${index + 1})`;
      return {
        focus: `${grid}:has(${cell} > a:focus-visible) { ${weights(index)} }`,
        hover: `${grid}:has(${cell}:hover) { ${weights(index)} }`,
      };
    });
    return `@media ${viewport} {
      ${grid} { --works-grid-column-count: ${columns}; --works-grid-row-count: ${rows}; ${weights(null)} }
      ${selection.map(({ focus }) => focus).join("\n")}
      @media (any-hover: hover) { ${selection.map(({ hover }) => hover).join("\n")} }
    }`;
  }).join("\n");

  return (
    <>
      <style>{rules}</style>
      <div id={id} className="dynamic-works-grid" role="list" onKeyDown={moveFocus}>
        {projects.map((project) => (
          <div key={project.href} role="listitem">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </>
  );
}
