import { basePath } from "../config/base";

/**
 * Prefix a root-relative path ("/blog/") with the site's base path.
 * Absolute URLs, hashes and already-prefixed paths are returned untouched.
 * Safe to import from astro.config.mjs (no import.meta.env).
 */
export const u = (path: string): string => {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  return path === "/" ? `${basePath}/` : `${basePath}${path}`;
};
