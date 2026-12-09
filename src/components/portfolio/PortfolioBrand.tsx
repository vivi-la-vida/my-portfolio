import Link from "next/link";
import { PortfolioImage } from "./PortfolioImage";

export function PortfolioBrand({ className, current }: { className: string; current?: boolean }) {
  return (
    <Link href="/" className={className} aria-label="Vivianna Mo" aria-current={current ? "page" : undefined}>
      <PortfolioImage className="portfolio-brand-icon" src="/portfolio-icon.png" width={86} height={144} alt="" />
      <span className="portfolio-brand-name">Vivianna Mo</span>
    </Link>
  );
}
