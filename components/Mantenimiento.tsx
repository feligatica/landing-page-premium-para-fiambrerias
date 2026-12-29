import { condiciones, mantenimiento } from "@/config/landing";
import s from "./Mantenimiento.module.css";

export function Mantenimiento() {
  const n = condiciones.cambiosPorMes;
  return (
    <section id="mantenimiento" className={s.seccion}>
      <div className="marco">
        <h2>Después de publicar, seguimos ahí.</h2>
        <div className={s.columnas}>
          <div className={s.tecnico}>
            <h3>Mantenimiento técnico</h3>
            <p>Lo hacemos nosotros, sin que tengas que pedirlo.</p>
            <dl>{mantenimiento.tecnico.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
          <div className={s.contenido}>
            <h3>Cambios de contenido</h3>
            <p>Los hacés vos desde el panel o nos los pedís por WhatsApp.</p>
            {n === "ilimitados" ? (
              <p className={s.sinLimite}>Todos los que necesites, sin límite por mes.</p>
            ) : (
              <p className={s.cuenta}><b>{n}</b><span>{n === 1 ? "cambio chico incluido" : "cambios chicos incluidos"} por mes</span></p>
            )}
            <h4>Son cambios chicos</h4>
            <ul>{mantenimiento.contenido.map((x) => <li key={x}>{x}</li>)}</ul>
            <h4>Se presupuestan aparte</h4>
            <ul>{mantenimiento.presupuesto.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
