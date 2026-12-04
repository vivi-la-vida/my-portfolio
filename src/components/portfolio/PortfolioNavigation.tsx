"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { PortfolioBrand } from "./PortfolioBrand";
import { portfolioLinks } from "./links";

const primaryLinks = portfolioLinks.slice(1);
const svgNamespace = "http://www.w3.org/2000/svg";

type ScribbleTarget = { start: number; length: number };

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const header = useRef<HTMLElement>(null);
  const activeIndex = primaryLinks.findIndex(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  );
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);
  const [focusedLink, setFocusedLink] = useState<number | null>(null);
  const [animateScribble, setAnimateScribble] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const targets = useRef<{ total: number; loops: ScribbleTarget[] }>({
    total: 0,
    loops: [],
  });
  const targetIndex = hoveredLink ?? focusedLink ?? (activeIndex >= 0 ? activeIndex : null);
  const targetIndexRef = useRef(targetIndex);

  useEffect(() => {
    const bar = header.current;
    if (!bar) return;
    const hero = pathname === "/" ? document.getElementById("home-hero") : null;
    const root = document.documentElement;
    const updateReveal = () => {
      if (hero) setPastHero(hero.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom + 1);
    };
    const measure = () => {
      root.style.setProperty("--portfolio-header-height", `${bar.offsetHeight}px`);
      updateReveal();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    if (hero) {
      observer.observe(hero);
      window.addEventListener("scroll", updateReveal, { passive: true });
    }
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateReveal);
      root.style.removeProperty("--portfolio-header-height");
    };
  }, [pathname]);

  useEffect(() => {
    targetIndexRef.current = targetIndex;

    const drawing = path.current;
    const { total, loops } = targets.current;
    const target =
      targetIndex === null ? undefined : loops[targetIndex];
    if (!drawing) return;
    if (!target || total === 0) {
      drawing.style.opacity = "0";
      return;
    }

    drawing.style.strokeDasharray = `${target.length} ${total}`;
    drawing.style.strokeDashoffset = `${-target.start}`;
    drawing.style.opacity = "1";
  }, [targetIndex]);

  useEffect(() => {
    const nav = menu.current;
    const drawing = path.current;
    const overlay = svg.current;
    if (!nav || !drawing || !overlay) return;

    const format = (value: number) => value.toFixed(2);
    const measure = (data: string) => {
      const measurement = document.createElementNS(svgNamespace, "path");
      measurement.setAttribute("d", data);
      overlay.appendChild(measurement);
      const length = measurement.getTotalLength();
      measurement.remove();
      return length;
    };

    const applyTarget = (index: number | null) => {
      const target = index === null ? undefined : targets.current.loops[index];
      if (!target || targets.current.total === 0) {
        drawing.style.opacity = "0";
        return;
      }

      drawing.style.strokeDasharray = `${target.length} ${targets.current.total}`;
      drawing.style.strokeDashoffset = `${-target.start}`;
      drawing.style.opacity = "1";
    };

    const updatePath = () => {
      const bounds = nav.getBoundingClientRect();
      const boxes = linkRefs.current.map((link) => {
        const rect = link?.getBoundingClientRect();
        return rect && bounds.width > 0
          ? {
              x: rect.left - bounds.left,
              y: rect.top - bounds.top,
              width: rect.width,
              height: rect.height,
            }
          : null;
      });

      if (
        bounds.width === 0 ||
        bounds.height === 0 ||
        boxes.some((box) => box === null)
      ) {
        drawing.setAttribute("d", "");
        targets.current = { total: 0, loops: [] };
        drawing.style.opacity = "0";
        return;
      }

      const loops = boxes.map((box) => {
        const { x, y, width, height } = box!;
        const cx = x + width / 2;
        const cy = y + height / 2;
        const rx = width / 2 + 5;
        const ry = height / 2 + 5;
        const start = { x: cx + rx, y: cy };
        const commands = [
          `C ${format(cx + rx * 1.05)} ${format(cy - ry * 0.95)} ${format(cx + rx * 0.36)} ${format(cy - ry * 1.22)} ${format(cx)} ${format(cy - ry)}`,
          `C ${format(cx - rx * 0.92)} ${format(cy - ry * 1.12)} ${format(cx - rx * 1.2)} ${format(cy + ry * 0.4)} ${format(cx)} ${format(cy + ry)}`,
          `C ${format(cx + rx * 0.48)} ${format(cy + ry * 1.12)} ${format(cx + rx * 1.22)} ${format(cy + ry * 0.52)} ${format(start.x)} ${format(start.y)}`,
        ].join(" ");

        return {
          start,
          ry,
          commands,
          length: measure(`M ${format(start.x)} ${format(start.y)} ${commands}`),
        };
      });

      const route: string[] = [];
      const targetRanges: ScribbleTarget[] = [];
      let distance = 0;

      loops.forEach((loop, index) => {
        if (index === 0) {
          route.push(`M ${format(loop.start.x)} ${format(loop.start.y)}`);
        }

        targetRanges.push({ start: distance, length: loop.length });
        route.push(loop.commands);
        distance += loop.length;

        const next = loops[index + 1];
        if (!next) return;

        let connector: string;
        if (Math.abs(loop.start.y - next.start.y) < 8) {
          const guideY = Math.min(
            loop.start.y - loop.ry,
            next.start.y - next.ry,
          ) - 5;
          const span = next.start.x - loop.start.x;
          connector = `C ${format(loop.start.x + span * 0.35)} ${format(guideY)} ${format(next.start.x - span * 0.35)} ${format(guideY)} ${format(next.start.x)} ${format(next.start.y)}`;
        } else {
          const guideX = Math.max(loop.start.x, next.start.x) + 16;
          connector = `C ${format(guideX)} ${format(loop.start.y)} ${format(guideX)} ${format(next.start.y)} ${format(next.start.x)} ${format(next.start.y)}`;
        }

        distance += measure(
          `M ${format(loop.start.x)} ${format(loop.start.y)} ${connector}`,
        );
        route.push(connector);
      });

      drawing.setAttribute("d", route.join(" "));
      targets.current = { total: drawing.getTotalLength(), loops: targetRanges };
      applyTarget(targetIndexRef.current);
    };

    const observer = new ResizeObserver(updatePath);
    observer.observe(nav);
    linkRefs.current.forEach((link) => {
      if (link) observer.observe(link);
    });
    window.addEventListener("resize", updatePath);
    updatePath();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, []);

  return (
    <header
      ref={header}
      className="cf-navigation-4-container portfolio-site-header"
      data-brand-name-hidden={pathname === "/" && !pastHero}
    >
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
          <PortfolioBrand
            className="rl_navbar1_logo-link portfolio-brand w-nav-brand"
            current={pathname === "/"}
          />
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
            ref={menu}
            className={`rl_navbar1_menu scribble-nav w-nav-menu${open ? " portfolio-menu-open" : ""}`}
          >
            <svg
              ref={svg}
              className={`scribble-nav-overlay${animateScribble ? " scribble-nav-animated" : ""}`}
              aria-hidden="true"
              focusable="false"
            >
              <path ref={path} />
            </svg>
            {primaryLinks.map(({ href, label }, index) => {
              const current = index === activeIndex;
              return (
                <Link
                  key={href}
                  ref={(element) => {
                    linkRefs.current[index] = element;
                  }}
                  href={href}
                  className={`rl_navbar1_link scribble-nav-link w-nav-link${current ? " w--current" : ""}`}
                  aria-current={pathname === href ? "page" : current ? "location" : undefined}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "touch") return;
                    setAnimateScribble(true);
                    setHoveredLink(index);
                  }}
                  onPointerLeave={() => setHoveredLink(null)}
                  onPointerCancel={() => setHoveredLink(null)}
                  onFocus={(event) => {
                    if (!event.currentTarget.matches(":focus-visible")) return;
                    setAnimateScribble(true);
                    setFocusedLink(index);
                  }}
                  onBlur={() => setFocusedLink(null)}
                  onClick={() => {
                    setHoveredLink(null);
                    setFocusedLink(null);
                    setOpen(false);
                  }}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

function CurrentNavigation() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

export function PortfolioNavigation() {
  return (
    <Suspense fallback={<Navigation pathname="" />}>
      <CurrentNavigation />
    </Suspense>
  );
}
