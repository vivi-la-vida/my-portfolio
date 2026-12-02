import Link from "next/link";
import type { ReactNode } from "react";

export function SketchCard({ children, href }: { children: ReactNode; href?: string }) {
  if (href) {
    return (
      <Link className="sketch-card sketch-card--link" href={href} prefetch={false}>
        {children}
      </Link>
    );
  }

  return <div className="sketch-card">{children}</div>;
}
