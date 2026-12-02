"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { ProcessSection } from "../data/types";
import styles from "./case-study.module.css";

type SectionLink = Pick<ProcessSection, "id" | "title">;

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
  const requestedSection = useRef<number | null>(null);
  const [active, setActive] = useState(0);

  const x = (index: number) => index % 2 ? 8 : 25;
  const y = (index: number) => 28 + index * 56;
  const path = sections.map((_, index) => index === 0 ? "M25 28" :
    "C " + x(index - 1) + " " + (y(index) - 30) + ", " + x(index) + " " + (y(index) - 26) + ", " + x(index) + " " + y(index)).join(" ");

  useEffect(() => {
    const outline = rail.current;
    if (!outline) return;
    const line = track.current;
    const progressLine = fill.current;
    const article = outline.closest("article");
    let frame = 0;
    let resetRequest = 0;

    function update() {
      frame = 0;
      if (!outline) return;
      const mobile = window.matchMedia("(max-width: 850px)").matches;
      const marker = mobile
        ? Math.max(outline.getBoundingClientRect().bottom + 12, 80)
        : Math.min(112, window.innerHeight * .2);
      const top = sections.map(({ id }) =>
        document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
      );
      let index = 0;
      while (index + 1 < top.length && top[index + 1] <= marker) index++;
      if ((top.at(-1) ?? Infinity) < window.innerHeight &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        index = top.length - 1;
      }
      const requested = requestedSection.current;
      if (requested !== null && (index === requested || (top[requested] >= 0 && top[requested] <= marker))) {
        index = requested;
        requestedSection.current = null;
      }
      const span = top[index + 1] - top[index];
      const fraction = Number.isFinite(span) && span > 0
        ? Math.max(0, Math.min(1, (marker - top[index]) / span))
        : 0;
      const progress = (index + fraction) / Math.max(1, top.length - 1);
      outline.style.setProperty("--section-progress", String(progress));
      if (!mobile && line && progressLine) {
        const length = line.getTotalLength();
        const distance = length * progress;
        progressLine.style.strokeDashoffset = String(1 - progress);
        if (length > 0) {
          const position = line.getPointAtLength(distance);
          const before = line.getPointAtLength(Math.max(0, distance - 1));
          const after = line.getPointAtLength(Math.min(length, distance + 1));
          const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI - 90;
          arrow.current?.setAttribute("transform", `translate(${position.x} ${position.y}) rotate(${angle})`);
        }
      }
      setActive(requestedSection.current ?? index);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onJump() {
      const index = sections.findIndex(({ id }) => location.hash === "#" + id);
      if (index >= 0) {
        requestedSection.current = index;
        setActive(index);
        window.clearTimeout(resetRequest);
        resetRequest = window.setTimeout(() => {
          requestedSection.current = null;
          schedule();
        }, 1000);
      }
      schedule();
    }

    const observer = new ResizeObserver(schedule);
    if (article) observer.observe(article);
    observer.observe(outline);
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", onJump);
    onJump();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resetRequest);
      observer.disconnect();
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", onJump);
    };
  }, [sections]);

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
    <aside ref={rail} className={styles.rail} aria-label="Project sections">
      <nav aria-label="On this page">
        <p className={styles.railTitle}>On this page</p>
        <div className={styles.railItems}>
          <svg viewBox={"0 0 38 " + sections.length * 56} className={styles.track} aria-hidden="true">
            <path d={path} ref={track} className={styles.trackBase} />
            <path d={path} ref={fill} pathLength={1} className={styles.trackFill} />
            {sections.map(({ id }, index) => (
              <circle key={id} cx={x(index)} cy={y(index)} r="4" data-passed={index <= active} />
            ))}
            {sections.length > 1 && <path ref={arrow} d="M-5 -2 L0 5 L5 -2" className={styles.trackArrow} />}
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
