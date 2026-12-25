// A partner's logo. Without a logo file it shows the fallback, or nothing.
export default function PartnerLogo({ partner, alt, className, fallback = null }) {
  if (!partner.src) return fallback;

  return (
    // Logos are SVG or already optimized, so a normal <img> is enough.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={partner.src}
      alt={alt}
      width={partner.width ?? undefined}
      height={partner.height ?? undefined}
      loading="lazy"
      decoding="async"
    />
  );
}
