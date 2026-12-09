import { PortfolioBrand } from "./PortfolioBrand";
import { SocialLinks } from "./SocialLinks";
import styles from "./portfolio-footer.module.css";

export function PortfolioFooter() {
  return (
    <footer className={styles.footer}>
      <SocialLinks className={styles.socials} copyEmail />
      <PortfolioBrand className={styles.brand} />
      <p className={styles.copyright}>© 2026 Vivianna Mo.</p>
    </footer>
  );
}
