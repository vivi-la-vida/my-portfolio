import type { RefObject } from "react";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ProjectImage } from "../data/types";
import styles from "./case-study.module.css";

export function ProjectImageDialog({ dialog, image, label, onClose }: {
  dialog: RefObject<HTMLDialogElement | null>;
  image: ProjectImage | null;
  label: string;
  onClose: () => void;
}) {
  return (
    <dialog
      ref={dialog}
      className={styles.highlightDialog}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <button type="button" className={styles.closeHighlight} onClick={() => dialog.current?.close()}>Close</button>
      {image && (
        <figure>
          <PortfolioImage src={image.src} alt={image.caption ? image.alt : ""} srcSet={image.srcSet} sizes="92vw" />
          {(image.caption || image.alt) && <figcaption>{image.caption || image.alt}</figcaption>}
        </figure>
      )}
    </dialog>
  );
}
