import { PortfolioBrand } from "./PortfolioBrand";
import { DiscordContact } from "./DiscordContact";
import styles from "./portfolio-footer.module.css";

const socials: { label: string; href?: string; icon: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viviannamo/", icon: "M5 9v11M5 4v.1M11 20V9m0 5c1-6 9-6 9 0v6" },
  { label: "Email", href: "mailto:vkm9594@nyu.edu", icon: "M3 6q8-1 18 0l-.3 13q-9 .5-17 0zM3 7l9 7 9-7" },
  { label: "Discord", icon: "M8 7 6 5c-2 1-4 5-4 11l4 3 2-3m8-9 2-2c2 1 4 5 4 11l-4 3-2-3M6 15q6 3 12 0M8 7q4-2 8 0m-7 5h.1m5.8 0h.1" },
  { label: "Instagram", href: "https://www.instagram.com/vvnanamo", icon: "M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4zm9 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0zm1.6-5.5h.1" },
];

export function PortfolioFooter() {
  return (
    <footer className={styles.footer}>
      <ul className={styles.socials} aria-label="Social and contact">
        {socials.map(({ label, href, icon }) => {
          const mark = <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>;
          return (
            <li key={label}>
              {href
                ? <a href={href} aria-label={label} title={label}>{mark}</a>
                : <DiscordContact>{mark}</DiscordContact>}
            </li>
          );
        })}
      </ul>
      <PortfolioBrand className={styles.brand} />
      <p className={styles.copyright}>© 2026 Vivianna Mo.</p>
    </footer>
  );
}
