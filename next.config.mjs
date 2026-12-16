/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Puts everything the server needs to run into .next/standalone, which is
  // what the Dockerfile copies. Vercel builds the site as before.
  output: "standalone",
  // Pins the workspace root so Turbopack doesn't pick up the unrelated
  // package.json/package-lock.json that happens to sit at the user's home directory.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
