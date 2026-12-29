"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { pasos } from "@/config/landing";
import s from "./Proceso.module.css";

/** La línea de tiempo es un peine: los dientes se llenan a medida que se baja. */
export function Proceso() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const avance = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section id="proceso" className={s.seccion}>
      <div className="marco">
        <h2>Cómo se crea tu página.</h2>
        <div ref={ref} className={s.linea}>
          <div className={s.peine} aria-hidden="true">
            <motion.div className={s.lleno} style={{ "--avance": avance } as never} />
          </div>
          <ol>
            {pasos.map((p) => <li key={p.titulo}><h3>{p.titulo}</h3><p>{p.texto}</p></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
