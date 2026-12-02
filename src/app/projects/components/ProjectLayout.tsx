import Link from "next/link";
import type { ReactNode } from "react";

type ProjectLayoutProps = {
  title: string;
  summary: string;
  details: ReactNode;
  hero: ReactNode;
  children: ReactNode;
};

export function ProjectLayout({
  title,
  summary,
  details,
  hero,
  children,
}: ProjectLayoutProps) {
  return (
    <article className="efi-ft-03">
      <Link href="/works">‹ Back to Projects</Link>
      <div className="efi-ft-02">
        <div className="efi-ft-02-container">
          <div className="w-layout-grid efi-ft-02-grid">
            <div
              className="efi-ft-02-cell"
              id="w-node-_21c852d1-93e8-7975-76f8-8e7f783bafbd-59b39d5f"
            >
              <h2 className="efi-h2-2">{title}</h2>
              <p className="efi-paragraph-2">{summary}</p>
            </div>
            <div
              className="efi-ft-02-cell"
              id="w-node-_21c852d1-93e8-7975-76f8-8e7f783bafc0-59b39d5f"
            >
              {details}
            </div>
          </div>
          <div className="efi-ft-02-image-wrapper">{hero}</div>
        </div>
        {children}
      </div>
    </article>
  );
}
