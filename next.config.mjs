// GitHub Pages serves a project site from /<repo-name>/. The workflow sets
// BASE_PATH to that folder; local builds leave it empty.
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
