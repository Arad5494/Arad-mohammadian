/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Build plain HTML/CSS/JS files so GitHub Pages can host the site without a Node server.
  output: "export",
  // GitHub Pages has no image optimizer, so serve images as they are.
  images: { unoptimized: true },
  // GitHub Pages serves each route as /route/index.html.
  trailingSlash: true,
  // Project sites live under /<repo-name>. Leave empty for a custom domain.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
