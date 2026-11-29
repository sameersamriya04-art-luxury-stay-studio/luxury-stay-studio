import { imgSet, imgSrc } from "../lib/img";

interface Props {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

/** <picture> with AVIF → WebP fallback, responsive srcset and lazy loading by default. */
export default function Img({ name, alt, sizes = "(min-width: 1024px) 33vw, 100vw", className, imgClassName, priority, width = 640, height = 800 }: Props) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={imgSet(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={imgSet(name, "webp")} sizes={sizes} />
      <img
        src={imgSrc(name)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        // eslint-disable-next-line react/no-unknown-property
        {...(priority ? { fetchpriority: "high" } : {})}
        className={imgClassName}
        draggable={false}
      />
    </picture>
  );
}
