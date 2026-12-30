import Placeholder from "./Placeholder";
import styles from "./Photo.module.css";

// A photo that fills its box. The box needs "position: relative" and a size.
// Without a photo it shows a dotted drawing instead.
// - photo: an item from lib/content.js (uses src, width, height and the optional focus)
// - kind: the drawing to show, "person" or "group"
// - seed: any number; it changes the drawing a little
// - loading: use "eager" only for a photo that's visible as soon as the page opens
export default function Photo({ photo, alt, kind = "group", seed = 1, filled = false, loading = "lazy" }) {
  if (!photo.src) return <Placeholder kind={kind} seed={seed} filled={filled} />;

  return (
    // Photos are already optimized, so a normal <img> is enough.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`${styles.photo} ${kind === "person" ? styles.person : ""}`}
      src={photo.src}
      alt={alt}
      width={photo.width ?? undefined}
      height={photo.height ?? undefined}
      loading={loading}
      decoding="async"
      style={photo.focus ? { objectPosition: photo.focus } : undefined}
    />
  );
}
