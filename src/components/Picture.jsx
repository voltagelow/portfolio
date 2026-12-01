// Responsive <picture> with AVIF and WebP sources and a JPEG fallback.
// Files follow the naming produced by scripts/generate-images.mjs:
// `${base}-${width}.{avif,webp,jpg}`.
export default function Picture({ base, widths, width, height, alt, sizes, eager = false, className }) {
  const set = (ext) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
  const fallback = widths[Math.min(1, widths.length - 1)];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${base}-${fallback}.jpg`}
        srcSet={set("jpg")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  );
}
