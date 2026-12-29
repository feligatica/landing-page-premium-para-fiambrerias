"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { contacto, enlaceWhatsapp, navegacion } from "@/config/landing";
import s from "./Cierre.module.css";

export function Cierre() {
  const ref = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const giro = useTransform(scrollYProgress, [0, 1], [-50, 0]);
  return (
    <section ref={ref} className={s.cierre}>
      <motion.img className={s.tabla} style={{ rotate: quieto ? 0 : giro }} src="/landing/tabla-redonda.webp" width={1040} height={1040} loading="lazy" alt="" />
      <div className={`marco ${s.texto}`}>
        <h2>Es momento de llevar tu fiambrería al mundo digital.</h2>
        <p>Contanos sobre tu negocio y diseñemos una página web que represente la calidad de tus productos.</p>
        <a className="boton boton-claro" href={enlaceWhatsapp()} target="_blank" rel="noopener">Solicitar mi página web</a>
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer className={s.pie}>
      <div className={`marco ${s.pieFila}`}>
        <div><p className={s.marca}>{contacto.marca}</p><p>{contacto.descripcion}</p></div>
        <nav aria-label="Pie de página">{navegacion.map((n) => <a key={n.href} href={n.href}>{n.texto}</a>)}<a href={contacto.demoUrl} target="_blank" rel="noopener">Ver la demo online</a></nav>
        <address>
          <span>WhatsApp <a href={enlaceWhatsapp()} target="_blank" rel="noopener">{contacto.whatsappVisible}</a></span>
          <span>Instagram <a href={`https://www.instagram.com/${contacto.instagram}/`} target="_blank" rel="noopener">@{contacto.instagram}</a></span>
          {contacto.email && <span>Correo <a href={`mailto:${contacto.email}`}>{contacto.email}</a></span>}
        </address>
        <p className={s.derechos}>© {new Date().getFullYear()} {contacto.marca}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
