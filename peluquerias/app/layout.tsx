import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], variable: "--f-jost", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--f-instrument", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Página web y panel para peluquerías | feligatica_", template: "%s | feligatica_" },
  description:
    "Una página web profesional para tu peluquería o barbería y un panel privado para manejar turnos, bloqueos y precios. Mirá la demostración real.",
  openGraph: {
    title: "Tu peluquería merece mucho más que una simple página web",
    description: "Una página web profesional y un panel de administración, conectados.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#e9e5de" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${jost.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
