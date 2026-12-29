import type { NextConfig } from "next";

// Sitio 100% estático e independiente de la landing de fiambrerías, la demo y el panel.
const nextConfig: NextConfig = { output: "export", images: { unoptimized: true }, turbopack: { root: import.meta.dirname } };

export default nextConfig;
