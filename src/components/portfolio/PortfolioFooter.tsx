import Link from "next/link";
import { PortfolioImage } from "./PortfolioImage";
import { portfolioLinks } from "./links";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/viviannamo/",
    label: "LinkedIn",
    icon: "6712c788bcb0f9b2e7546d7f_linkedin.png",
  },
  {
    href: "https://wp.nyu.edu/viviannamo/",
    label: "WordPress",
    icon: "6712c788bcb0f9b2e7546d98_wordpress.png",
  },
  {
    href: "https://github.com/vkm9594",
    label: "GitHub",
    icon: "6712e48a1f308d434ae709e1_github.png",
  },
  {
    href: "mailto:vkm9594@nyu.edu",
    label: "Email",
    icon: "6712c788bcb0f9b2e7546dd1_mail-p-500.png",
  },
];

export function PortfolioFooter() {
  return (
    <footer className="footer">
      <div className="container-5">
        <div className="footer-wrapper-three">
          <nav className="footer-block-three" aria-label="Footer navigation">
            {portfolioLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="footer-link-three">
                {label}
              </Link>
            ))}
          </nav>
          <div className="footer-social-block-three">
            {socialLinks.map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                className="footer-social-link-three w-inline-block"
                aria-label={label}
              >
                <PortfolioImage
                  src={`https://cdn.prod.website-files.com/67097c8973b17c9359b39d03/${icon}`}
                  loading="lazy"
                  width={20}
                  height={20}
                  alt=""
                />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-divider-two" />
        <div className="footer-bottom">
          <div className="footer-copyright">© 2026 Vivianna Mo.</div>
        </div>
      </div>
    </footer>
  );
}
