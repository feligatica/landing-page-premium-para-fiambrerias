"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { contacto, enlaceWhatsapp } from "@/config/landing";
import { Celular, Notebook } from "./Dispositivos";
import s from "./Hero.module.css";

const inicio = [{ id: "inicio", nombre: "Inicio" }];
const producto = [{ id: "producto", nombre: "Ficha de producto" }];
const resorte = { stiffness: 70, damping: 18 };

export function Hero() {
  const seccion = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start start", "end start"] });
  const giroTabla = useTransform(scrollYProgress, [0, 1], [-8, 34]);
  const subeCelular = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const rotateY = useSpring(-17, resorte);
  const rotateX = useSpring(-13, resorte);

  const mover = (e: PointerEvent<HTMLElement>) => {
    if (quieto || e.pointerType !== "mouse") return;
    rotateY.set(-17 + (e.clientX / innerWidth - 0.5) * 9);
    rotateX.set(-13 - (e.clientY / innerHeight - 0.5) * 6);
  };
  const soltar = () => { rotateY.set(-17); rotateX.set(-13); };

  return (
    <section ref={seccion} className={s.hero} onPointerMove={mover} onPointerLeave={soltar}>
      <div className={`marco ${s.contenido}`}>
        <div className={s.texto}>
          <h1>Tu fiambrería merece una presencia digital a su altura.</h1>
          <p>Diseñamos páginas web exclusivas para fiambrerías que quieren mostrar sus productos, atraer nuevos clientes y vender más.</p>
          <div className={s.acciones}>
            <a className="boton boton-claro" href={enlaceWhatsapp()} target="_blank" rel="noopener">Quiero mi página web</a>
            <a className="boton boton-linea" href={contacto.demoUrl} target="_blank" rel="noopener">Ver demostración <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={s.escena}>
          <motion.img className={s.tabla} style={{ rotate: quieto ? 0 : giroTabla }} src="/landing/tabla-redonda.webp" width={1040} height={1040} alt="" fetchPriority="high" />
          <motion.div className={s.notebook} style={{ rotateX, rotateY }}>
            <Notebook pantallas={inicio} activa="inicio" abre prioridad />
          </motion.div>
          <motion.div className={s.celular} style={{ y: quieto ? 0 : subeCelular }}>
            <motion.div className={s.celularGiro} style={{ rotateY: useTransform(rotateY, (v) => v + 1), rotateX: useTransform(rotateX, (v) => v + 15) }}>
              <Celular pantallas={producto} activa="producto" prioridad />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
