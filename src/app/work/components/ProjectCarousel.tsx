"use client";

import { useEffect, useRef, useState } from "react";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectImage } from "../data/types";
import styles from "./case-study.module.css";

const advanceDelay = 5500;

export function ProjectCarousel({ images }: { images: ProjectImage[] }) {
  const strip = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [last, setLast] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const list = strip.current;
    if (!list) return;

    function sync() {
      if (!list) return;
      const first = list.children[0] as HTMLElement | undefined;
      const next = list.children[1] as HTMLElement | undefined;
      const step = first && next ? next.offsetLeft - first.offsetLeft : 0;
      const max = list.scrollWidth - list.clientWidth;
      setLast(step > 0 ? Math.round(max / step) : 0);
      setActive(step > 0 ? Math.round(list.scrollLeft / step) : 0);
    }

    const resize = new ResizeObserver(sync);
    const intersection = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotion = () => { if (motion.matches) setPaused(true); };
    handleMotion();
    motion.addEventListener("change", handleMotion);
    resize.observe(list);
    intersection.observe(list);
    list.addEventListener("scroll", sync, { passive: true });
    return () => {
      resize.disconnect();
      intersection.disconnect();
      list.removeEventListener("scroll", sync);
      motion.removeEventListener("change", handleMotion);
    };
  }, []);

  function go(index: number) {
    const list = strip.current;
    const item = list?.children[index] as HTMLElement | undefined;
    const first = list?.children[0] as HTMLElement | undefined;
    if (!list || !item || !first) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: item.offsetLeft - first.offsetLeft, behavior: reducedMotion ? "instant" : "smooth" });
  }

  useEffect(() => {
    if (paused || !visible || !last) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) go(active >= last ? 0 : active + 1);
    }, advanceDelay);
    const restartWhenVisible = () => {
      if (!document.hidden) go(active >= last ? 0 : active + 1);
    };
    document.addEventListener("visibilitychange", restartWhenVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", restartWhenVisible);
    };
  }, [active, last, paused, visible]);

  if (!images.length) return null;

  return (
    <section
      className={styles.carousel}
      aria-labelledby="project-highlights"
      onPointerEnter={(event) => { if (event.pointerType !== "touch") setPaused(true); }}
      onPointerDown={(event) => {
        if (!(event.target instanceof Element) || !event.target.closest("[data-rotation-control]")) setPaused(true);
      }}
      onWheel={() => setPaused(true)}
      onFocus={(event) => {
        if (!(event.target instanceof Element) || !event.target.closest("[data-rotation-control]")) setPaused(true);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        setPaused(true);
        go(Math.max(0, Math.min(last, active + (event.key === "ArrowRight" ? 1 : -1))));
      }}
    >
      <h2 id="project-highlights">Project Highlights</h2>
      <div className={styles.carouselRow}>
        {last > 0 && <button type="button" className={styles.arrow} aria-label="Previous highlights" onClick={() => go(active === 0 ? last : active - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 9 8M7 12l13 1" /></svg>
        </button>}
        <ul
          ref={strip}
          className={styles.slides}
          data-visible-slides={Math.min(3, Math.max(1, images.length - 1))}
          tabIndex={0}
          aria-label="Highlights, use arrow keys to scroll"
        >
          {images.map(({ src, alt, caption, srcSet }) => (
            <li key={src}>
              <figure>
                <PortfolioImage src={src} alt={alt} srcSet={srcSet} sizes="(max-width: 600px) 75vw, (max-width: 1100px) 35vw, 220px" loading="lazy" />
                {caption && <figcaption>{caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
        {last > 0 && <button type="button" className={styles.arrow} aria-label="Next highlights" onClick={() => go(active >= last ? 0 : active + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-9 8m9-8-13 1" /></svg>
        </button>}
      </div>
      {last > 0 && <div className={styles.carouselControls}>
        {Array.from({ length: last + 1 }, (_, index) => (
          <button type="button" key={index} className={styles.dot} aria-label={"Show slide " + (index + 1)} aria-current={index === active ? "true" : undefined} onClick={() => go(index)} />
        ))}
        <button type="button" className={styles.rotation} data-rotation-control onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>}
    </section>
  );
}
