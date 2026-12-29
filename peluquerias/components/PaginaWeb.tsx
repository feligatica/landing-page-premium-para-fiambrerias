"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { contacto, pantallasWeb } from "@/config/landing";
import { Aparece } from "./Aparece";
import { Escena } from "./Escena";
import s from "./PaginaWeb.module.css";

export function PaginaWeb() {
  const [activa, setActiva] = useState<string>("barberos");
  const p = pantallasWeb.find((x) => x.id === activa)!;
  return (
    <section id="web" className={s.seccion}>
      <div className="marco">
        <Aparece className={s.cabeza}>
          <h2>La página que tus clientes van a abrir.</h2>
          <div>
            <p>Esta barbería es nuestra demostración. Está online y funciona: podés recorrerla entera antes de decidir.</p>
            <a className="boton boton-negro" href={contacto.demoUrl} target="_blank" rel="noopener">Visitar la demostración <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </Aparece>
        <div className={s.recorrido}>
          <div className={s.lista} role="group" aria-label="Partes de la página">
            {pantallasWeb.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === activa} onClick={() => setActiva(x.id)}>{x.nombre}</button>
            ))}
          </div>
          <div className={s.vista}><Escena pantallas={pantallasWeb} activa={activa} que="página de demostración" /></div>
          <p className={s.detalle} aria-live="polite">{p.texto}</p>
        </div>
      </div>
    </section>
  );
}
