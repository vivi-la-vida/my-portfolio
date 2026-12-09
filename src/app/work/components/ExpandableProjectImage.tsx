"use client";

import { useRef, useState, type ReactNode } from "react";
import type { ProjectImage } from "../data/types";
import { ProjectImageDialog } from "./ProjectImageDialog";
import styles from "./case-study.module.css";

export function ExpandableProjectImage({ image, children }: { image: ProjectImage; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const description = image.alt || image.caption;

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={styles.expandImage}
        aria-haspopup="dialog"
        aria-label={description ? `Enlarge: ${description}` : "Enlarge project image"}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {children}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6" />
        </svg>
      </button>
      <ProjectImageDialog
        dialog={dialog}
        image={open ? image : null}
        label="Enlarged project image"
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      />
    </>
  );
}
