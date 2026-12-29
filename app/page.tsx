import { Beneficios } from "@/components/Beneficios";
import { Cabecera } from "@/components/Cabecera";
import { Demostracion } from "@/components/Demostracion";
import { Funciones } from "@/components/Funciones";
import { Hero } from "@/components/Hero";
import { Cierre, Pie } from "@/components/Cierre";
import { Mantenimiento } from "@/components/Mantenimiento";
import { Panel } from "@/components/Panel";
import { Precios } from "@/components/Precios";
import { Preguntas } from "@/components/Preguntas";
import { Proceso } from "@/components/Proceso";

export default function Pagina() {
  return (
    <>
      <a className="salto" href="#contenido">Saltar al contenido</a>
      <Cabecera />
      <main id="contenido">
        <Hero />
        <Demostracion />
        <Panel />
        <Funciones />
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
