"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { workProjects } from "../work/components/projects";
import styles from "../home.module.css";

const featured = new Set([
  "/work/to-be-seen",
  "/work/2bd-studios-website",
  "/work/the-misadventures-of-skylar-knight",
  "/work/overpriced",
]);
const slides = workProjects.filter(({ href }) => featured.has(href));
const angles = [-4, 3, -2, 4];
const wrap = (index: number) => ((index % slides.length) + slides.length) % slides.length;

export function HeroMiniCarousel() {
  const [turn, setTurn] = useState(0);
  const [held, setHeld] = useState(false);
  const position = useRef(0);
  const destination = useRef(0);
  const frame = useRef(0);
  const drag = useRef<{
    id: number; x: number; from: number; step: number;
    lastX: number; lastTime: number; velocity: number; distance: number; hit: number | null;
  } | null>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function paint(next: number) {
    position.current = next;
    setTurn(next);
  }

  function glide(target: number) {
    cancelAnimationFrame(frame.current);
    destination.current = target;
    const from = position.current;
    if (from === target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(target);
      return;
    }
    const start = performance.now();
    function animate(now: number) {
      const elapsed = Math.max(0, Math.min(1, (now - start) / 540));
      paint(from + (target - from) * (1 - (1 - elapsed) ** 4));
      if (elapsed < 1) frame.current = requestAnimationFrame(animate);
    }
    frame.current = requestAnimationFrame(animate);
  }

  function select(index: number) {
    const current = Math.round(position.current);
    const forward = wrap(index - current);
    glide(current + (forward > slides.length / 2 ? forward - slides.length : forward));
  }

  function pickUp(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const stage = event.currentTarget;
    cancelAnimationFrame(frame.current);
    const hit = (event.target as HTMLElement).closest<HTMLElement>("[data-snapshot]")?.dataset.snapshot;
    drag.current = {
      id: event.pointerId, x: event.clientX, from: position.current,
      step: Math.max(70, stage.clientWidth * .3), lastX: event.clientX,
      lastTime: event.timeStamp, velocity: 0, distance: 0, hit: hit === undefined ? null : Number(hit),
    };
    stage.setPointerCapture(event.pointerId);
    setHeld(true);
  }

  function swipe(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    current.distance = Math.max(current.distance, Math.abs(dx));
    current.velocity = (current.velocity + (event.clientX - current.lastX) / Math.max(8, event.timeStamp - current.lastTime)) / 2;
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;
    paint(current.from - dx / current.step);
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    setHeld(false);
    if (event.type === "pointerup" && current.distance < 5 && current.hit !== null) {
      select(current.hit);
      return;
    }
    const flick = event.type === "pointerup" && event.timeStamp - current.lastTime < 100
      ? Math.max(-2, Math.min(2, -current.velocity * 150 / current.step))
      : 0;
    glide(Math.round(position.current + flick));
  }

  if (!slides.length) return null;
  const active = wrap(Math.round(turn));

  return (
    <div
      role="group"
      aria-label="Project snapshots"
      aria-describedby="home-snapshot-keys"
      tabIndex={0}
      className={styles.mini}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        glide(destination.current + (event.key === "ArrowLeft" ? -1 : 1));
      }}
    >
      <span id="home-snapshot-keys" className={styles.visuallyHidden}>
        Swipe or use the left and right arrow keys to browse.
      </span>
      <div
        className={styles.miniStage}
        data-held={held}
        onPointerDown={pickUp}
        onPointerMove={swipe}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
      >
        {slides.map(({ href, image, title }, index) => {
          // Originkit's circular orbit keeps cards moving through the seam in the same direction.
          const angle = (index - turn) * 2 * Math.PI / slides.length;
          const frontness = (Math.cos(angle) + 1) / 2;
          const x = Math.sin(angle) * 28;
          const y = -(1 - frontness) * 17;
          const scale = .65 + frontness * .35;

          return (
            <div
              key={href}
              data-snapshot={index}
              data-front={index === active}
              aria-hidden={index !== active}
              className={styles.miniSlot}
              style={{
                transform: `translate(calc(-50% + ${x}%), calc(-50% + ${y}%)) rotate(${angles[index]}deg) scale(${scale})`,
                zIndex: Math.round(frontness * 100),
              }}
            >
              <div className={styles.miniCard}>
                <PortfolioImage
                  {...image}
                  sizes="(max-width: 767px) 68vw, 370px"
                  alt={title}
                  draggable={false}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
