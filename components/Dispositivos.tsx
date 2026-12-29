import s from "./Dispositivos.module.css";

type Pantalla = { id: string; nombre: string };

const escritorio = (id: string) => ({
  src: `/landing/${id}-escritorio-1000.webp`,
  srcSet: `/landing/${id}-escritorio-1000.webp 1000w, /landing/${id}-escritorio-1800.webp 1800w`,
  width: 1440,
  height: 900,
});

/** Capturas reales de la demo, apiladas. Solo se ve la activa. */
function Capas({ pantallas, activa, celular, prioridad, tamano }: { pantallas: readonly Pantalla[]; activa: string; celular?: boolean; prioridad?: boolean; tamano?: string }) {
  return pantallas.map((p) => (
    <img
      key={p.id}
      {...(celular ? { src: `/landing/${p.id}-celular.webp`, width: 390, height: 844 } : { ...escritorio(p.id), sizes: tamano })}
      alt={p.id === activa ? `${p.nombre} de la demostración en ${celular ? "un celular" : "una computadora"}` : ""}
      aria-hidden={p.id !== activa}
      data-activa={p.id === activa}
      loading={prioridad ? "eager" : "lazy"}
      fetchPriority={prioridad ? "high" : undefined}
      decoding="async"
    />
  ));
}

export function Notebook({ pantallas, activa, abre = false, prioridad = false, tamano = "(max-width: 900px) 92vw, 780px" }: { pantallas: readonly Pantalla[]; activa: string; abre?: boolean; prioridad?: boolean; tamano?: string }) {
  return (
    <div className={s.notebook}>
      <div className={`${s.tapa} ${abre ? s.abre : ""}`}>
        <div className={s.pantalla}><Capas pantallas={pantallas} activa={activa} prioridad={prioridad} tamano={tamano} /></div>
      </div>
      <div className={s.base} aria-hidden="true">
        <div className={s.teclas} />
        <div className={s.panelTactil} />
      </div>
      <div className={s.frente} aria-hidden="true" />
    </div>
  );
}

export function Celular({ pantallas, activa, prioridad = false }: { pantallas: readonly Pantalla[]; activa: string; prioridad?: boolean }) {
  return (
    <div className={s.celular}>
      <div className={s.canto} aria-hidden="true" />
      <div className={s.cara}>
        <div className={s.vidrio}><Capas pantallas={pantallas} activa={activa} celular prioridad={prioridad} /></div>
      </div>
    </div>
  );
}
