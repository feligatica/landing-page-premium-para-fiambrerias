"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contacto, enlaceWhatsapp, navegacion } from "@/config/landing";
import s from "./Cabecera.module.css";

export function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [abierto]);

  return (
    <header className={s.cabecera} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setAbierto(false); }}>
      <div className={`marco ${s.fila}`}>
        <a href="/" className={s.marca} aria-label={`${contacto.marca}, inicio`}>{contacto.marca}</a>
        <nav className={s.enlaces} aria-label="Principal">
          {navegacion.map((n) => <a key={n.href} href={n.href}>{n.texto}</a>)}
        </nav>
        <a className={s.accion} href={enlaceWhatsapp()} target="_blank" rel="noopener">Quiero mi web</a>
        <button ref={boton} type="button" className={s.menu} aria-expanded={abierto} aria-controls="menu-movil" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} onClick={() => setAbierto(!abierto)}>
          {abierto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <nav id="menu-movil" className={s.panel} data-abierto={abierto} inert={!abierto} aria-label="Menú">
        {navegacion.map((n) => <a key={n.href} href={n.href} onClick={() => setAbierto(false)}>{n.texto}</a>)}
      </nav>
    </header>
  );
}
