import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Términos y condiciones" };

const puntos: [string, string][] = [
  ["Qué se contrata", "El desarrollo, la personalización y la puesta en funcionamiento de una página web para peluquerías o barberías, con su panel de administración. El detalle de cada proyecto es el que figura en el presupuesto aceptado."],
  ["Presupuesto y pagos", "El precio, la forma de pago y los plazos se acuerdan por escrito antes de empezar. La inversión inicial y el mantenimiento mensual se informan por separado."],
  ["Servicios de terceros", "El dominio, el hosting y las integraciones externas los prestan otras empresas, con sus propias condiciones y costos. El presupuesto indica cómo se paga cada uno."],
  ["Material del cliente", "El logo, las fotos, los precios y los textos los aporta el cliente, que debe tener derecho a usarlos."],
  ["Aprobación y publicación", "Antes de publicar mostramos el resultado para su aprobación. Con la publicación se entregan los accesos al panel."],
  ["Accesos y datos", "Los accesos al panel son personales. El cliente es responsable de cuidarlos y de usar los datos de quienes reservan solo para atender sus turnos."],
  ["Cambios y funciones nuevas", "Lo que no figure en el presupuesto se cotiza aparte y se empieza cuando el cliente lo acepta."],
];

export default function Terminos() {
  return <Legal titulo="Términos y condiciones" puntos={puntos} />;
}
