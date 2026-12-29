import type { CSSProperties } from "react";
import s from "./Escena.module.css";

type Pantalla = { id: string; nombre: string };

/** Capturas reales en una pantalla de escritorio y un celular con profundidad. Solo se ve la activa. */
export function Escena({ pantallas, activa, que, soloMonitor = false }: { pantallas: readonly Pantalla[]; activa: string; que: string; soloMonitor?: boolean }) {
  const n = pantallas.findIndex((p) => p.id === activa);
  const capas = (celular: boolean) =>
    pantallas.map((p) => {
      const si = p.id === activa;
      return (
        <img
          key={p.id}
          {...(celular
            ? { src: `/capturas/${p.id}-celular.webp`, width: 620, height: 1342 }
            : { src: `/capturas/${p.id}-escritorio-1000.webp`, srcSet: `/capturas/${p.id}-escritorio-1000.webp 1000w, /capturas/${p.id}-escritorio-1800.webp 1800w`, sizes: "(max-width: 900px) 92vw, 820px", width: 1440, height: 900 })}
          alt={si ? `${p.nombre}, ${que} en ${celular ? "un celular" : "una computadora"}` : ""}
          aria-hidden={!si}
          data-activa={si}
          loading="lazy"
          decoding="async"
        />
      );
    });
  return (
    <div className={s.escena} style={{ "--giro": `${n % 2 ? 9 : 14}deg`, "--alza": `${n % 2 ? -14 : 0}px` } as CSSProperties}>
      <div className={s.monitor}>
        <div className={s.pantalla}>{capas(false)}</div>
        <div className={s.canto} aria-hidden="true" />
      </div>
      <div className={s.celular} data-solo-escritorio={soloMonitor || undefined}>
        <div className={s.cuerpo} aria-hidden="true" />
        <div className={s.vidrio}>{capas(true)}</div>
      </div>
    </div>
  );
}
