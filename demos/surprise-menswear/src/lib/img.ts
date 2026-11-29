const base = import.meta.env.BASE_URL;

/** Width variants generated for each image in /public/img */
const widthsFor = (name: string) => (name === "hero" ? [800, 1600] : [640, 1280]);

export const imgSet = (name: string, fmt: "avif" | "webp") =>
  widthsFor(name)
    .map((w) => `${base}img/${name}-${w}.${fmt} ${w}w`)
    .join(", ");

export const imgSrc = (name: string, large = false) => {
  const [s, l] = widthsFor(name);
  return `${base}img/${name}-${large ? l : s}.webp`;
};
