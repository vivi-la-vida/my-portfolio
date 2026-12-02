"use client";

import { useEffect, useRef, useState } from "react";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectImage } from "../data/types";
import styles from "./case-study.module.css";

const advanceDelay = 3600;

function nearestStop(stops: number[], position: number) {
  return stops.reduce((nearest, stop, index) =>
    Math.abs(stop - position) < Math.abs(stops[nearest] - position) ? index : nearest, 0);
}

export function ProjectCarousel({ images }: { images: ProjectImage[] }) {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const stops = useRef<number[]>([]);
  const [{ active, count }, setPosition] = useState({ active: 0, count: 0 });
  const [selected, setSelected] = useState<ProjectImage | null>(null);

  function go(index: number) {
    const left = stops.current[index];
    if (left === undefined) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.current?.scrollTo({ left, behavior: reducedMotion ? "instant" : "smooth" });
  }

  useEffect(() => {
    const list = strip.current;
    const carousel = section.current;
    const viewer = dialog.current;
    if (!list || !carousel) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let hovered = false;
    let interacting = false;
    let timer = 0;

    function schedule() {
      window.clearTimeout(timer);
      if (!list || !carousel || stops.current.length < 2 || !visible || hovered ||
          interacting || motion.matches || document.hidden || viewer?.open ||
          carousel.querySelector(":focus-visible")) return;

      timer = window.setTimeout(() => {
        if (!list) return;
        const index = nearestStop(stops.current, list.scrollLeft);
        go((index + 1) % stops.current.length);
      }, advanceDelay);
    }

    function sync() {
      if (!list) return;
      const next = { active: nearestStop(stops.current, list.scrollLeft), count: stops.current.length };
      setPosition((previous) => previous.active === next.active && previous.count === next.count ? previous : next);
      schedule();
    }

    function measure() {
      if (!list) return;
      const max = Math.max(0, list.scrollWidth - list.clientWidth);
      const positions = [0];
      for (const item of Array.from(list.children) as HTMLElement[]) {
        const center = item.offsetLeft + item.offsetWidth / 2;
        const position = Math.min(max, Math.max(0, center - list.clientWidth / 2));
        if (position - positions[positions.length - 1] > 1) positions.push(position);
      }
      stops.current = positions;
      sync();
    }

    function enter(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      hovered = true;
      schedule();
    }

    function leave() {
      hovered = false;
      schedule();
    }

    function startInteraction() {
      interacting = true;
      schedule();
    }

    function endInteraction() {
      interacting = false;
      schedule();
    }

    function afterFocus() {
      // Wait for the browser to update activeElement when focus leaves the carousel.
      queueMicrotask(schedule);
    }

    const resize = new ResizeObserver(measure);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { threshold: .25 });
    resize.observe(list);
    intersection.observe(list);
    measure();
    list.addEventListener("scroll", sync, { passive: true });
    carousel.addEventListener("pointerenter", enter);
    carousel.addEventListener("pointerleave", leave);
    carousel.addEventListener("pointerdown", startInteraction);
    window.addEventListener("pointerup", endInteraction);
    window.addEventListener("pointercancel", endInteraction);
    carousel.addEventListener("focusin", schedule);
    carousel.addEventListener("focusout", afterFocus);
    viewer?.addEventListener("close", schedule);
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      visible = false;
      window.clearTimeout(timer);
      resize.disconnect();
      intersection.disconnect();
      list.removeEventListener("scroll", sync);
      carousel.removeEventListener("pointerenter", enter);
      carousel.removeEventListener("pointerleave", leave);
      carousel.removeEventListener("pointerdown", startInteraction);
      window.removeEventListener("pointerup", endInteraction);
      window.removeEventListener("pointercancel", endInteraction);
      carousel.removeEventListener("focusin", schedule);
      carousel.removeEventListener("focusout", afterFocus);
      viewer?.removeEventListener("close", schedule);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [images]);

  if (!images.length) return null;

  return (
    <section ref={section} className={styles.carousel} aria-labelledby="project-highlights">
      <h2 id="project-highlights">Project Highlights</h2>
      <div className={styles.carouselRow} onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        go(Math.max(0, Math.min(count - 1, active + (event.key === "ArrowRight" ? 1 : -1))));
      }}>
        {count > 1 && <button type="button" className={styles.arrow} aria-label="Previous highlights" onClick={() => go((active + count - 1) % count)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 9 8M7 12l13 1" /></svg>
        </button>}
        <ul ref={strip} className={styles.slides} tabIndex={0} aria-label="Highlights, use arrow keys to scroll">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                className={styles.highlight}
                aria-haspopup="dialog"
                aria-label={image.alt ? "Enlarge: " + image.alt : "Enlarge highlight " + (index + 1)}
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setSelected(image);
                  dialog.current?.showModal();
                }}
              >
                <PortfolioImage src={image.src} alt="" srcSet={image.srcSet} sizes="(max-width: 680px) 85vw, 550px" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
        {count > 1 && <button type="button" className={styles.arrow} aria-label="Next highlights" onClick={() => go((active + 1) % count)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-9 8M7 12l13 1" /></svg>
        </button>}
      </div>
      {count > 1 && <div className={styles.carouselControls}>
        {Array.from({ length: count }, (_, index) => (
          <button type="button" key={index} className={styles.dot} aria-label={"Show slide " + (index + 1)} aria-current={index === active ? "true" : undefined} onClick={() => go(index)} />
        ))}
      </div>}
      <dialog
        ref={dialog}
        className={styles.highlightDialog}
        aria-label="Enlarged project highlight"
        onClose={() => {
          setSelected(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <button type="button" className={styles.closeHighlight} onClick={() => dialog.current?.close()}>Close</button>
        {selected && (
          <figure>
            <PortfolioImage src={selected.src} alt={selected.caption ? selected.alt : ""} srcSet={selected.srcSet} sizes="92vw" />
            {(selected.caption || selected.alt) && <figcaption>{selected.caption || selected.alt}</figcaption>}
          </figure>
        )}
      </dialog>
    </section>
  );
}
