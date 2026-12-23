/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build plain HTML files into out/. There is no server.
  output: "export",
  // Photos are already optimized before they are added, so Next.js serves them as they are.
  images: { unoptimized: true },
};

export default nextConfig;
