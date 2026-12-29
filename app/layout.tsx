import type { Metadata, Viewport } from "next";
import { Archivo, Unna } from "next/font/google";
import "./globals.css";

const unna = Unna({ weight: "400", subsets: ["latin"], variable: "--f-unna", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], variable: "--f-archivo", display: "swap" });

export const metadata: Metadata = {
  title: "Páginas web para fiambrerías | feligatica_",
  description:
    "Diseñamos páginas web exclusivas para fiambrerías: catálogo, combos, WhatsApp y Google Maps. Mirá una demostración real y conocé los precios.",
  openGraph: {
    title: "Tu fiambrería merece una presencia digital a su altura",
    description: "Páginas web exclusivas para fiambrerías. Mirá la demostración y los precios.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#4b0d1c" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${unna.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
