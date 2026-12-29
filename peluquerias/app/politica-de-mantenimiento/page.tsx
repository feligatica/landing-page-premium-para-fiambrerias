import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { mantenimiento } from "@/config/landing";

export const metadata: Metadata = { title: "Política de mantenimiento" };

const puntos: [string, string][] = [
  ...mantenimiento.incluye.map(([t, d]) => [t, d] as [string, string]),
  ["Qué no incluye", `${mantenimiento.aparte.map((x, n) => (n ? x[0].toLowerCase() + x.slice(1) : x)).join(", ")}. Todo eso se presupuesta aparte, antes de hacerlo.`],
  ["Qué manejás vos", "Los turnos, los bloqueos y los precios se administran desde el panel, sin intervención nuestra."],
  ["Baja del servicio", "Si se deja de abonar, se interrumpen la supervisión, las correcciones y el soporte. Lo que ocurre con el hosting y el dominio depende de cómo se hayan contratado y queda detallado en el presupuesto."],
];

export default function Politica() {
  return <Legal titulo="Política de mantenimiento" puntos={puntos} />;
}
