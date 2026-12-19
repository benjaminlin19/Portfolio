/**
 * Next.js configuration.
 *
 * On Vercel you don't need to change anything here.
 *
 * Want to keep hosting on GitHub Pages instead? Set GITHUB_PAGES=true when
 * building (see README.md). That switches on "static export", which turns the
 * whole site into plain HTML/CSS/JS files in the /out folder.
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";

// If your GitHub Pages URL is username.github.io/REPO-NAME, put "/REPO-NAME" here.
// If it is just username.github.io, leave it as "".
const repoBasePath = process.env.BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  ...(isGithubPages && {
    output: "export",
    basePath: repoBasePath,
    trailingSlash: true,
  }),
  images: isGithubPages
    ? { unoptimized: true } // GitHub Pages can't resize images on the fly
    : {
        // Vercel serves small, modern-format (AVIF/WebP) copies of your photos
        formats: ["image/avif", "image/webp"],
      },
};

export default nextConfig;
