import Image from "next/image";
import type { StockPhoto } from "@/data/photos";

interface StockPhotoFigureProps {
  photo: StockPhoto;
  /** Rendered width at each screen size, so the browser loads a suitable file. */
  sizes: string;
  preload?: boolean;
}

/** Every photo is labelled, so it cannot be mistaken for the real clinic. */
export function StockPhotoFigure({
  photo,
  sizes,
  preload = false,
}: StockPhotoFigureProps) {
  return (
    <figure>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        preload={preload}
        className="aspect-3/2 w-full rounded-card object-cover object-top"
      />
      <figcaption className="mt-2 text-sm text-muted">Stock photo</figcaption>
    </figure>
  );
}
