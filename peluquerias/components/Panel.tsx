"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { pantallasPanel } from "@/config/landing";
import { Aparece } from "./Aparece";
import { Escena } from "./Escena";
import s from "./Panel.module.css";

export function Panel() {
  const [activa, setActiva] = useState<string>("agenda");
  const pasos = useRef<HTMLDivElement>(null);

  // La captura cambia según el bloque de texto que está en el medio de la pantalla.
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiva((e.target as HTMLElement).dataset.id!)),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    pasos.current?.querySelectorAll("[data-id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="panel" className={`oscuro ${s.seccion}`}>
      <div className="marco">
        <Aparece className={s.cabeza}>
          <h2>Tu página web, tus reglas.</h2>
          <p>Administrá la información de tu peluquería desde un solo lugar.</p>
          <p>Turnos, bloqueos y precios, en un panel privado al que entrás con tu correo y tu contraseña.</p>
        </Aparece>

        <div className={s.recorrido}>
          <div className={s.fija}>
            <Escena pantallas={pantallasPanel} activa={activa} que="panel de administración" soloMonitor />
            <p className={s.nota}>Pantallas reales del panel, con clientes de ejemplo.</p>
          </div>
          <div ref={pasos}>
            {pantallasPanel.map((p) => (
              <article key={p.id} data-id={p.id} className={s.paso} data-activa={p.id === activa}>
                <div className={s.retrato}><img src={`/capturas/${p.id}-celular.webp`} width={620} height={1342} alt={`${p.nombre} del panel en un celular`} loading="lazy" decoding="async" /></div>
                <div>
                  <p className={s.nombre}>{p.nombre}</p>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                  <ul>{p.puntos.map((x) => <li key={x}><Check size={19} aria-hidden="true" />{x}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        <Aparece className={s.resto}>
          <h3>¿Y el resto de la página?</h3>
          <p>Las fotos, los barberos, los servicios, el horario general y los textos los cargamos nosotros. Lo que cambia todos los días lo manejás vos.</p>
        </Aparece>
      </div>
    </section>
  );
}
