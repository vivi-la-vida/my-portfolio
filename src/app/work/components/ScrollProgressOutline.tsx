"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import type { ProcessSection } from "../data/types";
import styles from "./case-study.module.css";

type SectionLink = Pick<ProcessSection, "id" | "title">;

const rowHeight = 84;
const tailLength = 18;
const nodeX = (index: number) => index % 2 ? 8 : 25;
const nodeY = (index: number) => rowHeight / 2 + index * rowHeight;

function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(id);
  if (!section) return;

  event.preventDefault();
  const hash = event.currentTarget.hash;
  if (location.hash !== hash) window.history.pushState(null, "", hash);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
}

export function ScrollProgressOutline({ sections }: { sections: SectionLink[] }) {
  const rail = useRef<HTMLElement>(null);
  const track = useRef<SVGPathElement>(null);
  const fill = useRef<SVGPathElement>(null);
  const arrow = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(0);

  const lastIndex = sections.length - 1;
  const path = sections.map((_, index) => index === 0 ? `M${nodeX(0)} ${nodeY(0)}` :
    `C ${nodeX(index - 1)} ${nodeY(index) - rowHeight / 2}, ${nodeX(index)} ${nodeY(index) - rowHeight / 2}, ${nodeX(index)} ${nodeY(index)}`
  ).join(" ") + ` V${nodeY(lastIndex) + tailLength}`;

  useEffect(() => {
    const outline = rail.current;
    const article = outline?.closest("article");
    if (!outline || !article || !sections.length) return;
    const line = track.current;
    const progressLine = fill.current;
    const pointer = arrow.current;
    const targets = sections.map(({ id }) => document.getElementById(id));
    const mobile = window.matchMedia("(max-width: 850px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let position: number | undefined;
    let goal = 0;
    let needsMeasurement = true;
    let length = 0;
    let currentSection = -1;

    function update(now: number) {
      frame = 0;
      if (!outline || !article) return;

      if (needsMeasurement) {
        needsMeasurement = false;
        const viewport = window.innerHeight;
        const scrollTop = window.scrollY;
        const bounds = article.getBoundingClientRect();
        const maxScroll = (document.scrollingElement ?? document.documentElement).scrollHeight - viewport;
        const headerOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const marker = mobile.matches
          ? headerOffset + outline.offsetHeight + 12
          : Math.max(headerOffset + 12, Math.min(112, viewport * .2));
        const end = Math.min(maxScroll, bounds.bottom + scrollTop - marker);
        const stops = targets.map((section, index) => {
          if (index === 0) return bounds.top + scrollTop - marker;
          if (!section) return end;
          const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
          return Math.min(end, section.getBoundingClientRect().top + scrollTop - Math.max(marker, headerOffset + margin));
        });
        stops.push(end);

        let index = 0;
        while (index < lastIndex && stops[index + 1] <= scrollTop + .5) index++;
        if (index !== currentSection) {
          currentSection = index;
          setActive(index);
        }
        const span = stops[index + 1] - stops[index];
        const fraction = span > 0 ? Math.max(0, Math.min(1, (scrollTop - stops[index]) / span)) : 1;
        goal = index + fraction;
        if (!mobile.matches && !length) length = line?.getTotalLength() ?? 0;
      }

      // Ease toward the scroll position only while the outline is catching up.
      if (position === undefined || reducedMotion.matches || Math.abs(goal - position) < .001) {
        position = goal;
      } else {
        position += (goal - position) * (1 - Math.exp(-(lastTime ? now - lastTime : 16) / 85));
      }
      const tailFraction = tailLength / rowHeight;
      const progress = (Math.min(position, lastIndex) + Math.max(0, position - lastIndex) * tailFraction)
        / (lastIndex + tailFraction);
      outline.style.setProperty("--section-progress", String(progress));

      if (!mobile.matches && line && progressLine && pointer && length > 0) {
        // Each curve is a mirror of the previous one and has the same length.
        const rowLength = (length - tailLength) / Math.max(1, lastIndex);
        const distance = Math.min(position, lastIndex) * rowLength + Math.max(0, position - lastIndex) * tailLength;
        const point = line.getPointAtLength(distance);
        const before = line.getPointAtLength(Math.max(0, distance - 1));
        const after = line.getPointAtLength(Math.min(length, distance + 1));
        const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI - 90;
        progressLine.setAttribute("stroke-dasharray", `${distance} ${length}`);
        pointer.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      }
      lastTime = position === goal ? 0 : now;
      if (lastTime) frame = requestAnimationFrame(update);
    }

    function schedule() {
      needsMeasurement = true;
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    observer.observe(outline);
    targets.forEach((section) => { if (section) observer.observe(section); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    reducedMotion.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, [lastIndex, sections]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 850px)").matches) return;
    const list = rail.current?.querySelector("ol");
    const link = list?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!list || !link) return;
    const bounds = list.getBoundingClientRect();
    const selected = link.getBoundingClientRect();
    if (selected.left < bounds.left || selected.right > bounds.right) {
      list.scrollBy({ left: selected.left - bounds.left - (bounds.width - selected.width) / 2 });
    }
  }, [active]);

  return (
    <aside ref={rail} className={styles.rail} aria-label="Project sections" style={{ "--outline-row-height": `${rowHeight}px` } as CSSProperties}>
      <nav aria-label="Project outline">
        <a href="#" className={styles.railTitle}><span aria-hidden="true">↑ </span>Back to top</a>
        <div className={styles.railItems}>
          <svg viewBox={`0 0 38 ${sections.length * rowHeight}`} className={styles.track} aria-hidden="true">
            <path d={path} ref={track} className={styles.trackBase} />
            <path d={path} ref={fill} strokeDasharray="0 10000" className={styles.trackFill} />
            {sections.map(({ id }, index) => (
              <circle key={id} cx={nodeX(index)} cy={nodeY(index)} r="4" data-passed={index <= active} />
            ))}
            <path ref={arrow} d="M-5 -2 L0 5 L5 -2" className={styles.trackArrow} />
          </svg>
          <ol>
            {sections.map(({ id, title }, index) => (
              <li key={id}>
                <a
                  href={"#" + id}
                  aria-current={active === index ? "location" : undefined}
                  onClick={(event) => scrollToSection(event, id)}
                >
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </aside>
  );
}
