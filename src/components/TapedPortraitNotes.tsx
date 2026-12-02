"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ComponentProps } from "react";
import { PortfolioImage } from "./portfolio/PortfolioImage";
import styles from "./taped-portrait-notes.module.css";

const notes = ["Designer", "Artist", "Game Dev", "Creative"];
const directions: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
};

function StickyNote({ label, bringForward, onMove }: {
  label: string;
  bringForward: (note: HTMLButtonElement) => void;
  onMove: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const position = useRef({ x: 0, y: 0 });
  const drag = useRef<{
    id: number; x: number; y: number; left: number; top: number;
    lastX: number; lastY: number; time: number; vx: number; vy: number;
  } | null>(null);
  const frame = useRef(0);
  const [lifted, setLifted] = useState(false);
  const [dragging, setDragging] = useState(false);

  function place(note: HTMLButtonElement, x: number, y: number, elasticity = 0) {
    const field = note.parentElement!;
    // Reserve space for the rotated corners and the ink shadow.
    const inset = note.offsetWidth * .64;
    const left = note.offsetLeft;
    const top = note.offsetTop;
    const limit = (value: number, min: number, max: number) => {
      const bounded = Math.max(min, Math.min(max, value));
      return bounded + Math.max(-8, Math.min(8, (value - bounded) * elasticity));
    };
    const next = {
      x: limit(x, inset - left, field.clientWidth - inset - left),
      y: limit(y, inset - top, field.clientHeight - inset - top),
    };
    position.current = next;
    note.style.setProperty("--x", `${next.x}px`);
    note.style.setProperty("--y", `${next.y}px`);
  }

  useEffect(() => {
    const note = ref.current;
    if (!note?.parentElement) return;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame.current);
      place(note, position.current.x, position.current.y);
    });
    observer.observe(note.parentElement);
    observer.observe(note);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function pickUp(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const note = event.currentTarget;
    cancelAnimationFrame(frame.current);
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: position.current.x, top: position.current.y,
      lastX: event.clientX, lastY: event.clientY, time: event.timeStamp, vx: 0, vy: 0,
    };
    bringForward(note);
    note.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (Math.hypot(dx, dy) > 3) onMove();
    place(event.currentTarget, current.left + dx, current.top + dy, .25);
    const dt = Math.max(8, event.timeStamp - current.time);
    current.vx = (event.clientX - current.lastX) / dt;
    current.vy = (event.clientY - current.lastY) / dt;
    current.lastX = event.clientX;
    current.lastY = event.clientY;
    current.time = event.timeStamp;
  }

  function drop(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
    const note = event.currentTarget;
    const start = position.current;
    const toss = event.type === "pointerup" && event.timeStamp - current.time < 85;
    const momentum = (velocity: number) => toss ? Math.max(-110, Math.min(110, velocity * 115)) : 0;
    place(note, start.x, start.y);
    const atEdge = start.x !== position.current.x || start.y !== position.current.y;
    place(note, start.x + momentum(current.vx), start.y + momentum(current.vy));
    const end = position.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(note, start.x, start.y);
      return;
    }
    if (start.x === end.x && start.y === end.y) return;
    const released = performance.now();
    const duration = atEdge ? 550 : 350;
    function settle(now: number) {
      const t = Math.min(1, (now - released) / duration);
      const seconds = t * duration / 1000;
      const eased = atEdge && t < 1
        ? 1 - Math.exp(-7.5 * seconds) * Math.cos(Math.sqrt(600 - 7.5 ** 2) * seconds)
        : 1 - (1 - t) ** 3;
      place(note, start.x + (end.x - start.x) * eased, start.y + (end.y - start.y) * eased, 1);
      if (t < 1) frame.current = requestAnimationFrame(settle);
    }
    place(note, start.x, start.y, 1);
    frame.current = requestAnimationFrame(settle);
  }

  function moveByKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!event.repeat) {
        bringForward(event.currentTarget);
        setLifted((value) => !value);
      }
      return;
    }
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    cancelAnimationFrame(frame.current);
    bringForward(event.currentTarget);
    const [x, y] = direction;
    place(event.currentTarget, position.current.x + x * 16, position.current.y + y * 16);
    onMove();
  }

  return (
    <button
      ref={ref}
      type="button"
      className={styles.note}
      aria-label={`${label} sticky note. Drag or use arrow keys to move. Press Space or Enter to lift.`}
      aria-pressed={lifted}
      data-dragging={dragging}
      onPointerDown={pickUp}
      onPointerMove={move}
      onPointerUp={drop}
      onPointerCancel={drop}
      onLostPointerCapture={drop}
      onKeyDown={moveByKey}
      onClick={(event) => {
        if (event.detail !== 0) return;
        bringForward(event.currentTarget);
        setLifted((value) => !value);
      }}
    >
      {label}
    </button>
  );
}

const portraitImage: ComponentProps<typeof PortfolioImage> = {
  src: "https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391.JPG",
  loading: "eager",
  sizes: "(max-width: 760px) 52vw, (max-width: 1500px) 32vw, 480px",
  alt: "Portrait of Vivianna Mo",
  srcSet: "https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-500.jpg 500w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-800.jpg 800w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-1080.jpg 1080w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-1600.jpg 1600w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391-p-2000.jpg 2000w, https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/6712dbe6c47755a6db0097df_IMG_1391.JPG 2536w",
};

export function TapedPortraitNotes({ layout = "about" }: { layout?: "home" | "about" }) {
  const [moved, setMoved] = useState(false);
  const layer = useRef(2);

  return (
    <section className={styles.workspace} data-layout={layout} aria-label={layout === "home" ? "Portrait and sticky notes" : "About workspace"}>
      <figure className={styles.portrait}>
        <div className={styles.frame}>
          <PortfolioImage {...portraitImage} />
        </div>
        <figcaption className={styles.dragHint} data-moved={moved} aria-hidden="true">
          Interactive! Drag me!
        </figcaption>
      </figure>
      <div className={styles.hints} data-moved={moved} aria-hidden="true">
        <div className={styles.moveHint}>Try moving us!</div>
        <svg className={styles.moveArrow} viewBox="0 0 34 30">
          <path className={styles.dottedCurve} d="M2 3c13-3 22 4 22 19" />
          <path d="m18 21 6 6 7-7" />
        </svg>
        <svg className={styles.secondaryHint} viewBox="0 0 960 470" preserveAspectRatio="none">
          <path d="M847 371 Q812 408 782 367 M783 377 L781 366 792 371" />
        </svg>
      </div>
      {notes.map((label) => (
        <StickyNote
          key={label}
          label={label}
          bringForward={(note) => { note.style.zIndex = String(++layer.current); }}
          onMove={() => setMoved(true)}
        />
      ))}
    </section>
  );
}
