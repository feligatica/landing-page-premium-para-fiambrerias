"use client";

import { useEffect, useRef, useState } from "react";
import { Aparece } from "./Aparece";
import s from "./Sistema.module.css";

const pasos = [
  { titulo: "Cambiás el precio", texto: "En tu panel, el corte pasa de $14.000 a $15.000." },
  { titulo: "Guardás", texto: "Un toque. No hay que avisarle a nadie." },
  { titulo: "Tu página ya lo muestra", texto: "El próximo cliente que entra ve el precio nuevo." },
];
const panel = ["panel-14", "panel-15", "panel-guardado"];

export function Sistema() {
  const [paso, setPaso] = useState(-1);
  const escena = useRef<HTMLDivElement>(null);
  const relojes = useRef<ReturnType<typeof setTimeout>[]>([]);

  const parar = () => { relojes.current.forEach(clearTimeout); relojes.current = []; };

  // Se reproduce una sola vez, cuando la escena entra en pantalla. Después manda el usuario.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      relojes.current = [setTimeout(() => setPaso(0), 1200), setTimeout(() => setPaso(1), 3000), setTimeout(() => setPaso(2), 4000)];
    }, { threshold: 0.6 });
    if (escena.current) io.observe(escena.current);
    return () => { io.disconnect(); parar(); };
  }, []);

  // -1 = antes de empezar. Al guardar, la luz cruza la bisagra y cambia la web.
  const capaPanel = Math.min(paso + 1, 2);
  return (
    <section id="sistema" className={s.seccion}>
      <div className="marco">
        <Aparece className={s.cabeza}>
          <h2>Dos herramientas, un solo sistema.</h2>
          <p>El panel y la página comparten la misma información. Lo que tocás de un lado aparece del otro, sin pedirle cada cambio de precio o de horario a un desarrollador.</p>
        </Aparece>

        <div ref={escena} className={s.escena} data-paso={paso}>
          <figure className={`${s.hoja} ${s.izq}`}>
            <figcaption>Panel de administración</figcaption>
            <div className={s.vidrio}>
              {panel.map((x, n) => <img key={x} src={`/capturas/${x}.webp`} width={700} height={638} data-activa={n === capaPanel} aria-hidden={n !== capaPanel} alt={n === capaPanel ? `Precio del corte en el panel: ${n ? "15000" : "14000"}` : ""} loading="lazy" />)}
            </div>
          </figure>
          <div className={s.bisagra}><i aria-hidden="true" /><span>Actualización de contenido</span></div>
          <figure className={`${s.hoja} ${s.der}`}>
            <figcaption>Página web pública</figcaption>
            <div className={s.vidrio}>
              {["web-14", "web-15"].map((x, n) => { const si = (paso === 2) === (n === 1); return <img key={x} src={`/capturas/${x}.webp`} width={700} height={606} data-activa={si} aria-hidden={!si} alt={si ? `Precio del corte en la página: $${n ? "15.000" : "14.000"}` : ""} loading="lazy" />; })}
              <b className={s.marca} aria-hidden="true" />
            </div>
          </figure>
        </div>

        <ol className={s.pasos}>
          {pasos.map((p, n) => (
            <li key={p.titulo}>
              <button type="button" aria-current={n === paso ? "step" : undefined} onClick={() => { parar(); setPaso(n); }}>
                <strong>{p.titulo}</strong>
                <span>{p.texto}</span>
              </button>
            </li>
          ))}
        </ol>

        <p className={s.vuelta}><strong>También funciona al revés.</strong> Un cliente reserva en la web y el turno aparece en tu agenda. Bloqueás una tarde en el panel y esos horarios dejan de ofrecerse.</p>
      </div>
    </section>
  );
}
