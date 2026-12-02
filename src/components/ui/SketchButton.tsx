import Link from "next/link";
import type { ReactNode } from "react";

type SketchButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "ocean" | "sunshine" | "paper";
};

export function SketchButton({ href, children, variant = "ocean" }: SketchButtonProps) {
  const className = `sketch-button sketch-button--${variant}`;

  if (href.startsWith("#")) {
    return <a className={className} href={href}>{children}</a>;
  }

  return <Link className={className} href={href}>{children}</Link>;
}
