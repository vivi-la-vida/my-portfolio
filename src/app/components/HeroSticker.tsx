import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./hero-sticker.module.css";

type HeroStickerProps = {
  artwork: string;
  label: string;
  angle: number;
  peelDepth?: number;
  href?: string;
};

export function HeroSticker({ artwork, label, angle, peelDepth = 26, href }: HeroStickerProps) {
  const src = `/images/hero/${artwork}.webp`;
  const style = {
    "--sticker-art": `url("${src}")`,
    "--sticker-angle": `${angle}deg`,
    "--sticker-depth": `${peelDepth}%`,
  } as CSSProperties;

  const layers = (
    <span className={styles.layers} aria-hidden="true">
      <span className={styles.shadow} />
      <span className={styles.surface}>
        <span className={styles.face}>
          <Image src={src} alt="" width={416} height={416} unoptimized draggable={false} />
        </span>
        <span className={styles.fold}>
          <span className={styles.backing} />
        </span>
      </span>
    </span>
  );

  return href ? (
    <Link href={href} className={styles.sticker} style={style} aria-label={label} title={label}>
      {layers}
    </Link>
  ) : (
    <span className={styles.sticker} style={style} role="img" tabIndex={0} aria-label={label} title={label}>
      {layers}
    </span>
  );
}
