"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import styles from "../sandbox.module.css";
import type { Artwork } from "./artworks";

type Offset = { x: number; y: number };

function center(rect: DOMRect): Offset {
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

function prefersMotion() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function photoMotion(element: HTMLElement, stack: DOMRect, closing = false) {
  const rect = element.getBoundingClientRect();
  const from = center(stack);
  const to = center(rect);
  const tucked = {
    transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${Math.min(stack.width / rect.width, 0.85)})`,
    opacity: 0,
  };
  const spread = {
    transform: "none",
    opacity: closing ? Number(getComputedStyle(element).opacity) : 1,
  };

  return element.animate(closing ? [spread, tucked] : [tucked, spread], {
    duration: closing ? 310 : 420,
    easing: "cubic-bezier(.3,.1,.2,1)",
    fill: closing ? "forwards" : "none",
  });
}

export function PhotoStack({ title, images }: { title: string; images: Artwork[] }) {
  const dialogId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = useRef<Array<HTMLLIElement | null>>([]);
  const photoButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const preview = useRef<HTMLElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [offsets, setOffsets] = useState<Offset[]>([]);
  const previewing = selected !== null;
  const artwork = selected === null ? undefined : images[selected];

  useLayoutEffect(() => {
    if (!open || !trigger.current || !prefersMotion()) return;

    const from = trigger.current.getBoundingClientRect();
    const animations = photos.current.flatMap((photo) =>
      photo ? [photoMotion(photo, from)] : [],
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [open]);

  useLayoutEffect(() => {
    if (previewing) back.current?.focus({ preventScroll: true });
  }, [previewing]);

  useLayoutEffect(() => {
    if (selected === null || !preview.current || !prefersMotion()) return;

    const from = photos.current[selected]?.getBoundingClientRect();
    if (from) {
      const animation = photoMotion(preview.current, from);
      return () => animation.cancel();
    }
  }, [selected]);

  function focusPhoto(index: number) {
    const threshold = Math.min(window.innerWidth, window.innerHeight) * 0.16;
    setOffsets(photos.current.map((photo) => {
      if (!photo) return { x: 0, y: 0 };

      const point = center(photo.getBoundingClientRect());
      const x = point.x - window.innerWidth / 2;
      const y = point.y - window.innerHeight / 2;
      const distance = Math.hypot(x, y) || 1;
      return { x: x / distance * threshold, y: y / distance * threshold };
    }));
    setSelected(index);
  }

  function showGallery() {
    if (selected === null || closing.current) return;

    const index = selected;
    setSelected(null);
    requestAnimationFrame(() => photoButtons.current[index]?.focus({ preventScroll: true }));
  }

  function move(step: number) {
    if (closing.current) return;
    setSelected((index) =>
      index === null ? null : (index + step + images.length) % images.length,
    );
  }

  async function closeStack() {
    if (!dialog.current?.open || closing.current) return;
    closing.current = true;

    const animations: Animation[] = [];
    if (trigger.current && prefersMotion()) {
      const target = trigger.current.getBoundingClientRect();
      const cards = photos.current.filter(
        (photo, index): photo is HTMLLIElement => photo !== null && index !== selected,
      );
      const visibleCards = preview.current ? [...cards, preview.current] : cards;
      animations.push(...visibleCards.map((photo) => photoMotion(photo, target, true)));
      await Promise.allSettled(animations.map((animation) => animation.finished));
    }

    dialog.current?.close();
    // The dialog reuses these cards on reopening. Release the filled close styles once hidden.
    animations.forEach((animation) => animation.cancel());
  }

  return (
    <>
      <button
        className={styles.stack}
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open ${title}, ${images.length} images`}
        {...{ commandfor: dialogId, command: "show-modal" }}
        onClick={(event) => {
          event.preventDefault();
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        {images.slice(0, 3).reverse().map(({ src, srcSet }) => (
          <span className={styles.photo} key={src}>
            <PortfolioImage src={src} srcSet={srcSet} sizes="280px" alt="" loading="lazy" />
          </span>
        ))}
        <span className={styles.count} aria-hidden="true">{images.length}</span>
      </button>
      <dialog
        id={dialogId}
        ref={dialog}
        className={styles.scene}
        aria-label={title}
        suppressHydrationWarning
        onClose={() => {
          closing.current = false;
          setSelected(null);
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onCancel={(event) => {
          event.preventDefault();
          void closeStack();
        }}
        onClick={(event) => {
          if (event.target instanceof Element && !event.target.closest("button, a, figure")) {
            if (previewing) {
              showGallery();
            } else {
              void closeStack();
            }
          }
        }}
        onKeyDown={(event) => {
          if (selected === null || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <button
          className={styles.closeStack}
          type="button"
          {...{ commandfor: dialogId, command: "close" }}
          onClick={(event) => {
            event.preventDefault();
            void closeStack();
          }}
        >
          Close stack
        </button>
        <div className={styles.stage}>
          <ul className={styles.contactSheet} data-compact={images.length <= 2} inert={previewing}>
            {images.map(({ src, srcSet, label }, index) => (
              <li
                key={src}
                ref={(element) => { photos.current[index] = element; }}
                data-selected={selected === index}
                style={{
                  "--recede-x": `${offsets[index]?.x ?? 0}px`,
                  "--recede-y": `${offsets[index]?.y ?? 0}px`,
                } as CSSProperties}
              >
                <button
                  className={styles.galleryPhoto}
                  ref={(element) => { photoButtons.current[index] = element; }}
                  type="button"
                  onClick={() => focusPhoto(index)}
                  aria-label={`View ${label}`}
                >
                  <PortfolioImage
                    src={src}
                    srcSet={srcSet}
                    sizes="(max-width: 640px) 44vw, 280px"
                    alt=""
                    loading="lazy"
                  />
                  <span>{label}</span>
                </button>
              </li>
            ))}
          </ul>
          {artwork && (
            <div className={styles.preview}>
              <button type="button" ref={back} onClick={showGallery}>
                Back to gallery
              </button>
              <figure ref={preview} key={artwork.src} className={styles.previewPhoto}>
                <PortfolioImage src={artwork.src} alt={artwork.label} />
                <figcaption aria-live="polite">{artwork.label}</figcaption>
              </figure>
              <nav className={styles.previewActions} aria-label="Photo controls">
                <button type="button" onClick={() => move(-1)}>Previous</button>
                {artwork.href && <Link href={artwork.href}>View project</Link>}
                <button type="button" onClick={() => move(1)}>Next</button>
              </nav>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
