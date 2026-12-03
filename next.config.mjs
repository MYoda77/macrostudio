/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pins the workspace root so Turbopack doesn't pick up the unrelated
  // package.json/package-lock.json that happens to sit at the user's home directory.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
