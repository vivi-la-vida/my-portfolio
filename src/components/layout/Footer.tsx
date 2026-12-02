import Link from "next/link";
import { StarDivider } from "@/components/ui/StarDivider";

export function Footer() {
  return (
    <footer className="site-footer">
      <StarDivider />
      <div className="container footer-inner">
        <p>© 2026 Vivanna Mo</p>
        <Link href="/about" prefetch={false}>Contact</Link>
      </div>
    </footer>
  );
}
