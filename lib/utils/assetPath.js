// Prefix public asset paths with the base path when the site is served from a sub-path
// (for example a GitHub Pages project site at /Arad-mohammadian).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path) {
  if (!path || !path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
