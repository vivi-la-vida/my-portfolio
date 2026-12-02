"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Works", href: "/works" },
  { label: "Play", href: "/play" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <Link className="brand-contact" href="/about" aria-label="Contact Vivanna" prefetch={false}>
            <svg viewBox="0 0 30 24" fill="none" aria-hidden="true">
              <path d="M2.5 3.5c7-.2 17-.2 25-.3l-.1 17.4c-6 .3-17 .2-25 .2zM3 4l12 9L27 4" />
            </svg>
          </Link>
          <Link href="/" className="brand-name" aria-current={pathname === "/" ? "page" : undefined}>
            Vivanna Mo
          </Link>
        </div>
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  prefetch={false}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <svg className="header-line" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 7C8 12 27 12 81 12L681 12C882 12 1130 11 1200 1" />
      </svg>
    </header>
  );
}
