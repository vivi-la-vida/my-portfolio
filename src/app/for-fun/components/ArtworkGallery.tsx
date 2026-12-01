import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { GalleryLightbox } from "./GalleryLightbox";
import { artworks } from "./artworks";

export function ArtworkGallery() {
  return (
    <div role="list" className="collection-list w-dyn-items w-row">
      {artworks.map(({ label, ...image }) => (
        <div
          key={image.src}
          role="listitem"
          className="w-dyn-item w-col w-col-4"
        >
          <GalleryLightbox src={image.src} label={label}>
            <PortfolioImage
              {...image}
              className="image-14"
              loading="lazy"
              alt=""
            />
          </GalleryLightbox>
        </div>
      ))}
    </div>
  );
}
