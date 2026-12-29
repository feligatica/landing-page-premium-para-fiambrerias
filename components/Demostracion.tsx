"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { contacto, pantallas } from "@/config/landing";
import { Celular, Notebook } from "./Dispositivos";
import s from "./Demostracion.module.css";

export function Demostracion() {
  const [i, setI] = useState(0);
  const lista = useRef<HTMLDivElement>(null);
  const actual = pantallas[i];

  const teclas = (e: KeyboardEvent) => {
    const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const n = (i + paso + pantallas.length) % pantallas.length;
    setI(n);
    (lista.current?.children[n] as HTMLElement)?.focus();
  };

  return (
    <section id="demostracion" className={s.seccion}>
      <div className="marco">
        <div className={s.encabezado}>
          <h2>Así se ve una fiambrería online.</h2>
          <p>Esta web ya funciona. Es nuestra demostración y podés recorrerla como si fueras un cliente.</p>
        </div>
        <div ref={lista} className={s.pestanas} role="tablist" aria-label="Secciones de la demostración" onKeyDown={teclas}>
          {pantallas.map((p, n) => (
            <button key={p.id} type="button" role="tab" id={`tab-${p.id}`} aria-selected={n === i} aria-controls="vista-demo" tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}>{p.nombre}</button>
          ))}
        </div>
        <div id="vista-demo" role="tabpanel" aria-labelledby={`tab-${actual.id}`} className={s.vista}>
          <div className={s.notebook}><Notebook pantallas={pantallas} activa={actual.id} tamano="(max-width: 900px) 92vw, 960px" /></div>
          <div className={s.celular}><Celular pantallas={pantallas} activa={actual.id} /></div>
        </div>
        <div className={s.pie}>
          <p>{actual.texto}</p>
          <a className="boton boton-vino" href={contacto.demoUrl} target="_blank" rel="noopener">Visitar la demostración completa <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
