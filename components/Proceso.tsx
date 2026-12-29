"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { pasos } from "@/config/landing";
import s from "./Proceso.module.css";

/** La web se arma mientras se baja: las mismas piezas pasan de la mesa a la página. */
export function Proceso() {
  const [etapa, setEtapa] = useState(0);
  const lista = useRef<HTMLOListElement>(null);

  const { scrollY } = useScroll();

  // El paso activo es el último cuyo borde superior cruzó la línea de lectura.
  useMotionValueEvent(scrollY, "change", () => {
    const linea = innerHeight * (innerWidth <= 900 ? 0.78 : 0.55);
    const cruzados = [...(lista.current?.children ?? [])].filter((li) => li.getBoundingClientRect().top < linea).length;
    setEtapa(Math.max(0, cruzados - 1));
  });

  return (
    <section id="proceso" className={s.seccion}>
      <div className={`marco ${s.columnas}`}>
        <div className={s.lado}>
          <h2>De la charla a tu web, en cinco pasos.</h2>
          <ol ref={lista} className={s.pasos}>
            {pasos.map((p, n) => (
              <li key={p.titulo} data-paso={n} data-estado={n === etapa ? "actual" : n < etapa ? "hecho" : "falta"}>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className={s.fijo} aria-hidden="true">
          <div className={s.mesa} data-etapa={etapa}>
            <div className={s.navegador}>
              <div className={s.barra}><i /><i /><i /><span><b>www.tufiambreria.com.ar</b></span></div>
              <div className={s.lienzo}><div className={s.renglones}><i /><i /><i /></div></div>
              <img className={s.captura} src="/landing/inicio-escritorio-1000.webp" srcSet="/landing/inicio-escritorio-1000.webp 1000w, /landing/inicio-escritorio-1800.webp 1800w" sizes="(max-width: 900px) 90vw, 640px" width={1440} height={900} loading="lazy" alt="" />
            </div>
            <div className={`${s.objeto} ${s.libreta}`}><strong>Tu negocio</strong><ul><li>Qué vendés</li><li>Cómo te compran hoy</li><li>Quiénes son tus clientes</li><li>Qué querés lograr</li></ul></div>
            <div className={`${s.objeto} ${s.fotoA}`}><img src="/landing/jamon-crudo.webp" loading="lazy" alt="" /></div>
            <div className={`${s.objeto} ${s.fotoB}`}><img src="/landing/tybo.webp" loading="lazy" alt="" /></div>
            <div className={`${s.objeto} ${s.logo}`}>tu logo</div>
            <div className={`${s.objeto} ${s.precio}`}><span>Jamón crudo</span><b>$2.900</b><small>los 100 g</small></div>
            <div className={`${s.objeto} ${s.nota} ${s.notaA}`}>¿Ponemos primero los combos?</div>
            <div className={`${s.objeto} ${s.nota} ${s.notaB}`}>¡Me encanta esta foto!</div>
            <div className={`${s.objeto} ${s.movil}`}><img src="/landing/inicio-celular.webp" loading="lazy" alt="" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
