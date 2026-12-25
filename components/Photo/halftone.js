// The dotted drawings from the prototype. Each drawing is a function that gets a position
// (u and v, from 0 to 1) and returns how bright that point is. Brighter points get bigger dots.

// Random numbers that are always the same for the same seed.
function randomFrom(seed) {
  let t = seed * 9301 + 49297;
  return () => {
    t = (t * 9301 + 49297) % 233280;
    return t / 233280;
  };
}

// Head and shoulders of one person
function person(seed) {
  const random = randomFrom(seed);
  const shift = (random() - 0.5) * 0.1;
  return (u, v) => {
    let bright = 0.07;
    const headX = (u - 0.5 - shift) / 0.2;
    const headY = (v - 0.42) / 0.25;
    if (headX ** 2 + headY ** 2 < 1) {
      bright = 0.45 + 0.45 * Math.max(0, 1 - Math.hypot(u - 0.42 - shift, v - 0.34) / 0.3);
    }
    const bodyX = (u - 0.5) / 0.42;
    const bodyY = (v - 1.05) / 0.42;
    if (bodyX ** 2 + bodyY ** 2 < 1) bright = Math.max(bright, 0.36);
    return bright;
  };
}

// A few people in front of a screen
function group(seed) {
  const random = randomFrom(seed + 3);
  const count = 3 + Math.floor(random() * 4);
  const people = [];
  for (let i = 0; i < count; i++) {
    people.push({
      x: 0.12 + (0.76 * (i + 0.5)) / count + (random() - 0.5) * 0.08,
      y: 0.42 + random() * 0.12,
      size: 0.8 + random() * 0.4,
    });
  }
  const screen = { x: 0.15 + random() * 0.4, width: 0.3 + random() * 0.2 };
  return (u, v) => {
    let bright = 0.08 + 0.08 * v;
    if (v > 0.08 && v < 0.38 && u > screen.x && u < screen.x + screen.width) bright = 0.7;
    for (const p of people) {
      const headX = (u - p.x) / (0.055 * p.size);
      const headY = (v - p.y) / (0.08 * p.size);
      if (headX ** 2 + headY ** 2 < 1) bright = Math.max(bright, 0.55 + 0.35 * (1 - headX));
      const bodyX = (u - p.x) / (0.12 * p.size);
      const bodyY = (v - (p.y + 0.36 * p.size)) / (0.26 * p.size);
      if (bodyX ** 2 + bodyY ** 2 < 1) bright = Math.max(bright, 0.38);
    }
    return bright;
  };
}

export function drawPlaceholder(canvas, { kind, seed, filled }) {
  if (!canvas) return; // the visitor just left the page
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  // Hidden, or already drawn at this size
  if (!pixelWidth || !pixelHeight) return;
  if (canvas.width === pixelWidth && canvas.height === pixelHeight) return;
  canvas.width = pixelWidth;
  canvas.height = pixelHeight;

  const css = getComputedStyle(canvas);
  const color = (name) => css.getPropertyValue(name).trim();
  const sky = color("--sky");
  const blue = color("--blue");
  const deep = color("--deep");
  const dark = color("--on-sky");
  const mid = color("--blue-dark");
  const dotColor = filled
    ? (bright) => (bright > 0.55 ? dark : mid)
    : (bright) => (bright > 0.62 ? sky : bright > 0.32 ? blue : deep);

  const brightness = kind === "person" ? person(seed) : group(seed);
  const pen = canvas.getContext("2d");
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  const gap = Math.max(6, width / 44);
  for (let x = gap / 2; x < width; x += gap) {
    for (let y = gap / 2; y < height; y += gap) {
      const bright = Math.max(0, Math.min(1, brightness(x / width, y / height)));
      if (bright < 0.04) continue;
      pen.fillStyle = dotColor(bright);
      pen.beginPath();
      pen.arc(x, y, gap * 0.5 * bright, 0, 7);
      pen.fill();
    }
  }
}
