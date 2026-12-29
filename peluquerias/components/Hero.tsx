"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { contacto, enlaceWhatsapp } from "@/config/landing";
import s from "./Hero.module.css";

const resorte = { stiffness: 60, damping: 18 };

/** Captura real: horizontal en computadora, vertical en celular. */
function Captura({ id, alt }: { id: string; alt: string }) {
  return (
    <picture>
      <source media="(max-width: 700px)" srcSet={`/capturas/${id}-celular.webp`} width={620} height={1342} />
      <img src={`/capturas/${id}-escritorio-1000.webp`} srcSet={`/capturas/${id}-escritorio-1000.webp 1000w, /capturas/${id}-escritorio-1800.webp 1800w`} sizes="46vw" width={1440} height={900} alt={alt} fetchPriority="high" />
    </picture>
  );
}

export function Hero() {
  const seccion = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start start", "end start"] });
  // El espejo se abre un poco más a medida que se baja.
  const izquierda = useTransform(scrollYProgress, [0, 0.8], [24, 4]);
  const derecha = useTransform(izquierda, (v) => -v);
  const rotateY = useSpring(0, resorte);
  const rotateX = useSpring(0, resorte);

  const mover = (e: PointerEvent<HTMLElement>) => {
    if (quieto || e.pointerType !== "mouse") return;
    rotateY.set((e.clientX / innerWidth - 0.5) * 10);
    rotateX.set((e.clientY / innerHeight - 0.5) * -4);
  };
  const soltar = () => { rotateY.set(0); rotateX.set(0); };

  return (
    <section ref={seccion} className={s.hero} onPointerMove={mover} onPointerLeave={soltar}>
      <div className={`marco ${s.texto}`}>
        <h1>Tu peluquería merece mucho más que una simple página web.</h1>
        <div>
          <p>Una página web profesional y un panel de administración para que tengas el control de la presencia digital de tu negocio.</p>
          <div className={s.acciones}>
            <a className="boton boton-negro" href={enlaceWhatsapp()} target="_blank" rel="noopener">Quiero mi página web</a>
            <a className="boton boton-linea" href={contacto.demoUrl} target="_blank" rel="noopener">Ver demostración <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <div className={s.escena}>
        <motion.div className={s.espejo} style={{ rotateY, rotateX }}>
          <div className={`${s.entra} ${s.entraIzq}`}>
            <motion.figure className={`${s.hoja} ${s.izq}`} style={{ rotateY: quieto ? 14 : izquierda }}>
              <div className={s.vidrio}><Captura id="inicio" alt="Página web de demostración de una barbería, con su nombre en grande y un botón para reservar turno" /></div>
              <figcaption>La página que ven tus clientes</figcaption>
            </motion.figure>
          </div>
          <div className={s.bisagra} aria-hidden="true"><i /><i /><i /></div>
          <div className={`${s.entra} ${s.entraDer}`}>
            <motion.figure className={`${s.hoja} ${s.der}`} style={{ rotateY: quieto ? -14 : derecha }}>
              <div className={s.vidrio}><Captura id="agenda" alt="Panel de administración con los turnos del día, ordenados por horario" /></div>
              <figcaption>El panel que manejás vos</figcaption>
            </motion.figure>
          </div>
        </motion.div>
        <div className={s.sombra} aria-hidden="true" />
      </div>
    </section>
  );
}
