import Link from "next/link";
import type { ReactNode } from "react";

type SketchButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "ocean" | "sunshine" | "paper";
  download?: string;
};

export function SketchButton({ href, children, variant = "ocean", download }: SketchButtonProps) {
  const className = `sketch-button sketch-button--${variant}`;

  if (download || href.startsWith("#")) {
    return <a className={className} href={href} download={download}>{children}</a>;
  }

  return <Link className={className} href={href}>{children}</Link>;
}
