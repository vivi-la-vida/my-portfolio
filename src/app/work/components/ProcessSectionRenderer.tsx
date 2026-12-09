import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import type { ContentBlock, ProcessSection, ProjectImage } from "../data/types";
import { ExpandableProjectImage } from "./ExpandableProjectImage";
import styles from "./case-study.module.css";

function Media({ image, sizes = "(max-width: 850px) 90vw, 780px", expandable = false }: {
  image: ProjectImage;
  sizes?: string;
  expandable?: boolean;
}) {
  const { src, alt, srcSet, caption, width, height } = image;
  const photo = <PortfolioImage src={src} alt={expandable ? "" : alt} srcSet={srcSet} sizes={sizes} width={width} height={height} loading="lazy" />;
  return (
    <figure className={styles.media}>
      {expandable ? <ExpandableProjectImage image={image}>{photo}</ExpandableProjectImage> : photo}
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
          <iframe src={block.src} title={block.title} loading="lazy" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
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
    case "bento":
      return (
        <div className={styles.bentoContainer}>
          <div className={styles.bento} data-has-tall-tile={block.tiles.some(({ span }) => span === "tall")}>
            {block.tiles.map(({ title, paragraphs, content, images, span }) => (
              <div key={title ?? images?.[0]?.src} className={styles.bentoTile} data-span={span}>
                {(title || paragraphs || content) && (
                  <div>
                    {title && <h3>{title}</h3>}
                    {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {content}
                  </div>
                )}
                {images?.length ? (
                  <div className={styles.bentoImages} data-paired={images.length > 1}>
                    {images.map((image) => <Media key={image.src} image={image} expandable />)}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      );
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
