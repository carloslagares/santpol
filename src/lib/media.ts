/** Base path when served from a sub-folder (e.g. GitHub Pages project site). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Resolve an image source: remote Unsplash photos get size/quality params, local files get the base path. */
export function media(src: string, w = 1600, q = 72) {
  if (src.startsWith("http")) return `${src}?auto=format&fit=crop&w=${w}&q=${q}`;
  return src.startsWith("/") ? `${BASE_PATH}${src}` : src;
}
