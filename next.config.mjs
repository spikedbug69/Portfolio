/** @type {import('next').NextConfig} */
// Static export: works on Vercel and GitHub Pages. For a GitHub Pages project site, add basePath: "/your-repo".
const nextConfig = { output: "export", images: { unoptimized: true } };
export default nextConfig;
