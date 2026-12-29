import type { NextConfig } from "next";

// Página 100% estática: se puede publicar en Netlify o en cualquier hosting.
const nextConfig: NextConfig = { output: "export", images: { unoptimized: true } };

export default nextConfig;
