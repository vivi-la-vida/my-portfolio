"use client";

import { useEffect, useRef, useState } from "react";
import type { ProcessSection } from "../data/types";
import styles from "./case-study.module.css";

type SectionLink = Pick<ProcessSection, "id" | "title">;

export function ScrollProgressOutline({ sections }: { sections: SectionLink[] }) {
  const rail = useRef<HTMLElement>(null);
  const track = useRef<SVGPathElement>(null);
  const arrow = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(0);

  const x = (index: number) => index % 2 ? 8 : 25;
  const y = (index: number) => 28 + index * 56;
  const path = sections.map((_, index) => index === 0 ? "M25 28" :
    "C " + x(index - 1) + " " + (y(index) - 30) + ", " + x(index) + " " + (y(index) - 26) + ", " + x(index) + " " + y(index)).join(" ");

  useEffect(() => {
    const anchors = sections.map(({ id }) => document.getElementById(id));
    const line = track.current;
    const size = line?.getTotalLength() ?? 0;
    let frame = 0;

    function update() {
      frame = 0;
      const marker = window.matchMedia("(max-width: 850px)").matches
        ? (rail.current?.getBoundingClientRect().bottom ?? 0) + 30
        : 140;
      const top = anchors.map((anchor) => anchor?.getBoundingClientRect().top ?? Infinity);
      let index = 0;
      while (index + 1 < top.length && top[index + 1] <= marker) index++;
      if ((top.at(-1) ?? Infinity) < window.innerHeight &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        index = top.length - 1;
      }
      const span = top[index + 1] - top[index];
      const fraction = Number.isFinite(span) && span > 0
        ? Math.max(0, Math.min(1, (marker - top[index]) / span))
        : 0;
      const progress = (index + fraction) / Math.max(1, top.length - 1);
      rail.current?.style.setProperty("--section-progress", String(progress));
      if (line && size > 0) {
        const position = line.getPointAtLength(size * progress);
        arrow.current?.setAttribute("transform", "translate(" + position.x + " " + position.y + ")");
      }
      setActive(index);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    const article = rail.current?.closest("article");
    if (article) observer.observe(article);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  return (
    <aside ref={rail} className={styles.rail} aria-label="Project sections">
      <nav aria-label="On this page">
        <p className={styles.railTitle}>On this page</p>
        <div className={styles.railItems}>
          <svg viewBox={"0 0 38 " + sections.length * 56} className={styles.track} aria-hidden="true">
            <path d={path} ref={track} className={styles.trackBase} />
            <path d={path} pathLength={1} className={styles.trackFill} />
            {sections.map(({ id }, index) => (
              <circle key={id} cx={x(index)} cy={y(index)} r="4" data-passed={index <= active} />
            ))}
            {sections.length > 1 && <path ref={arrow} d="M-5 -2 L0 5 L5 -2" className={styles.trackArrow} />}
          </svg>
          <ol>
            {sections.map(({ id, title }, index) => (
              <li key={id}>
                <a href={"#" + id} aria-current={active === index ? "location" : undefined}>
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
