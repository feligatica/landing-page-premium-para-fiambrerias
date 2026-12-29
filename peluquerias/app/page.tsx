import { Beneficios } from "@/components/Beneficios";
import { Cabecera } from "@/components/Cabecera";
import { Cierre } from "@/components/Cierre";
import { Hero } from "@/components/Hero";
import { Incluye } from "@/components/Incluye";
import { Mantenimiento } from "@/components/Mantenimiento";
import { PaginaWeb } from "@/components/PaginaWeb";
import { Panel } from "@/components/Panel";
import { Pie } from "@/components/Pie";
import { Precios } from "@/components/Precios";
import { Preguntas } from "@/components/Preguntas";
import { Proceso } from "@/components/Proceso";
import { Sistema } from "@/components/Sistema";

export default function Pagina() {
  return (
    <>
      <a className="salto" href="#contenido">Saltar al contenido</a>
      <Cabecera />
      <main id="contenido">
        <Hero />
        <PaginaWeb />
        <Panel />
        <Sistema />
        <Incluye />
        <Proceso />
        <Precios />
        <Mantenimiento />
        <Beneficios />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
    </>
  );
}
