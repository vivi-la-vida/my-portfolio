"use client";

import { useRef, useState, type ReactNode } from "react";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";

type GalleryLightboxProps = {
  src: string;
  label: string;
  children: ReactNode;
};

export function GalleryLightbox({
  src,
  label,
  children,
}: GalleryLightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);

  return (
    <>
      <button
        className="lightbox-link w-inline-block portfolio-lightbox-trigger"
        type="button"
        aria-label={`View ${label}`}
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
      <dialog
        className="portfolio-lightbox"
        ref={dialog}
        aria-label={label}
        onClose={() => setOpened(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          className="w-lightbox-control w-lightbox-close"
          aria-label="Close image"
          onClick={() => dialog.current?.close()}
        />
        {opened && <PortfolioImage src={src} alt={label} />}
      </dialog>
    </>
  );
}
