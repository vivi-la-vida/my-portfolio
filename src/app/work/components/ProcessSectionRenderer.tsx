import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ContentBlock, ProcessSection, ProjectImage } from "../data/types";
import styles from "./case-study.module.css";

function Media({ image, sizes = "(max-width: 850px) 90vw, 780px" }: { image: ProjectImage; sizes?: string }) {
  const { src, alt, srcSet, caption } = image;
  return (
    <figure className={styles.media}>
      <PortfolioImage src={src} alt={alt} srcSet={srcSet} sizes={sizes} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function renderBlock(block: ContentBlock) {
  switch (block.kind) {
    case "text":
      return block.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>);
    case "media":
      return <Media image={block.image} />;
    case "video":
      return (
        <figure className={styles.media}>
          <iframe src={block.src} title={block.title} loading="lazy" allowFullScreen />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "split":
      return (
        <div className={styles.split} data-image-first={block.imageFirst}>
          <div>{block.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          <Media image={block.image} sizes="(max-width: 680px) 90vw, 390px" />
        </div>
      );
    case "callout":
      return <blockquote className={styles.callout} data-tint={block.tint}>{block.text}</blockquote>;
    case "grid":
      return <div className={styles.imageGrid} data-columns={block.columns ?? 2}>
        {block.images.map((image) => <Media key={image.src} image={image} sizes="(max-width: 680px) 90vw, 390px" />)}
      </div>;
    case "existing":
      return <div className={styles.existing}>{block.content}</div>;
  }
}

export function ProcessSectionRenderer({ sections }: { sections: ProcessSection[] }) {
  return (
    <div className={styles.process}>
      {sections.map(({ id, title, blocks }) => (
        <section key={id} id={id}>
          <h2>{title}</h2>
          {blocks.map((block, index) => <div key={index}>{renderBlock(block)}</div>)}
        </section>
      ))}
    </div>
  );
}
