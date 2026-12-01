"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { PortfolioImage } from "./PortfolioImage";
import { portfolioLinks } from "./links";

const primaryLinks = portfolioLinks.slice(1);
const signature =
  "https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/67097ccc9fb586347f06b6e9_LOGO_%231";

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div className="cf-navigation-4-container">
      <div
        className="cf-navigation-2-bar w-nav"
        data-collapse="small"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <div className="rl_navbar1_container">
          <Link
            href="/"
            className="rl_navbar1_logo-link w-nav-brand"
            aria-label="Home"
          >
            <PortfolioImage
              className="rl_navbar1_logo"
              src={`${signature}-p-500.png`}
              alt=""
            />
          </Link>
          <button
            ref={toggle}
            className={`w-nav-button portfolio-menu-toggle${open ? " w--open" : ""}`}
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="portfolio-menu"
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden="true" className="icon w-icon-nav-menu" />
          </button>
          <nav
            id="portfolio-menu"
            aria-label="Main navigation"
            className={`rl_navbar1_menu w-nav-menu${open ? " portfolio-menu-open" : ""}`}
          >
            {primaryLinks.map(({ href, label }) => {
              const current = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rl_navbar1_link w-nav-link${current ? " w--current" : ""}`}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}

export function PortfolioNavigation() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}
