"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { enlaceWhatsapp, preguntas } from "@/config/landing";
import s from "./Preguntas.module.css";

export function Preguntas() {
  const [abierta, setAbierta] = useState<number | null>(0);
  return (
    <section id="preguntas" className={s.seccion}>
      <div className={`marco ${s.columnas}`}>
        <div className={s.titulo}>
          <h2>Lo que suelen preguntar.</h2>
          <p>¿Tenés otra duda? <a href={enlaceWhatsapp("Hola, tengo una consulta sobre las páginas web para fiambrerías.")} target="_blank" rel="noopener">Escribinos por WhatsApp</a>.</p>
        </div>
        <div>
          {preguntas.map((q, n) => {
            const si = abierta === n;
            return (
              <div key={q.p} className={s.item} data-abierta={si}>
                <h3><button type="button" id={`p-${n}`} aria-expanded={si} aria-controls={`r-${n}`} onClick={() => setAbierta(si ? null : n)}>{q.p}<Plus size={22} aria-hidden="true" /></button></h3>
                <div id={`r-${n}`} role="region" aria-labelledby={`p-${n}`} className={s.respuesta} inert={!si}><div><p>{q.r}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
