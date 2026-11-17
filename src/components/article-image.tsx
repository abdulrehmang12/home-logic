import Image from "next/image";
import { publishedEntries } from "@/data/editorial";

type Props = {
  slug: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  showCredit?: boolean;
};

export function ArticleImage({
  slug,
  className = "",
  sizes = "(max-width: 768px) 100vw, 720px",
  preload = false,
  showCredit = false,
}: Props) {
  const image = publishedEntries.find((entry) => entry.slug === slug)?.image;
  if (!image) return null;

  const imageFrame = (
    <div className={`relative aspect-[16/9] overflow-hidden bg-[#edf1ef] ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
      />
    </div>
  );

  if (!showCredit || !image.sourceUrl || !image.creditName || !image.sourceName) return imageFrame;

  return (
    <figure>
      {imageFrame}
      <figcaption className="mt-2 text-xs leading-5 text-[#536170]">
        Photo by {image.creditName} on <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{image.sourceName}</a>
      </figcaption>
    </figure>
  );
}
