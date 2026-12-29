import { mantenimiento } from "@/config/landing";
import { Aparece } from "./Aparece";
import s from "./Mantenimiento.module.css";

export function Mantenimiento() {
  return (
    <section id="mantenimiento" className={s.seccion}>
      <div className={`marco ${s.columnas}`}>
        <Aparece>
          <h2>Vos cortás. Nosotros cuidamos el sistema.</h2>
          <p className={s.bajada}>El abono mensual cubre el mantenimiento técnico de tu página y de tu panel.</p>
        </Aparece>
        <Aparece>
          <dl className={s.incluye}>{mantenimiento.incluye.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          <div className={s.aparte}>
            <h3>Se presupuesta aparte</h3>
            <p>No es mantenimiento: es trabajo nuevo. Te decimos el costo antes de hacerlo.</p>
            <ul>{mantenimiento.aparte.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </Aparece>
      </div>
    </section>
  );
}
