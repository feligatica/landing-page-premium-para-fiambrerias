"use client";

import { useState } from "react";
import s from "./Identidades.module.css";

const identidades = [
  { id: "bodega", nombre: "Bodega", fondo: "#1f110e", texto: "#fbf6ec", acento: "#c9a26a", foto: "bondiola", letra: "var(--titulo)", peso: 400 },
  { id: "almacen", nombre: "Almacén", fondo: "#f3e3b8", texto: "#2b3a24", acento: "#2b3a24", foto: "tybo", letra: "var(--texto)", peso: 800 },
  { id: "parrilla", nombre: "Parrilla", fondo: "#b3261e", texto: "#fff4e6", acento: "#fff4e6", foto: "salame", letra: "var(--texto)", peso: 600 },
] as const;

/** Mini web que cambia de identidad: muestra qué significa "personalizado". */
export function Identidades() {
  const [i, setI] = useState(0);
  const a = identidades[i];
  return (
    <div className={s.caja}>
      <div className={s.web} style={{ background: a.fondo, color: a.texto }}>
        <div className={s.dato}>
          <strong style={{ fontFamily: a.letra, fontWeight: a.peso }}>Tu fiambrería</strong>
          <span className={s.accion} style={{ background: a.acento, color: a.fondo }}>Hacer un pedido</span>
        </div>
        <div className={s.foto}>
          {identidades.map((x) => <img key={x.id} src={`/landing/${x.foto}.webp`} data-activa={x.id === a.id} loading="lazy" alt="" />)}
        </div>
      </div>
      <div className={s.opciones} role="group" aria-label="Identidades de ejemplo">
        {identidades.map((x, n) => (
          <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
            <i style={{ background: `linear-gradient(135deg, ${x.fondo} 50%, ${x.id === "almacen" ? x.texto : x.acento} 50%)` }} />{x.nombre}
          </button>
        ))}
      </div>
    </div>
  );
}
