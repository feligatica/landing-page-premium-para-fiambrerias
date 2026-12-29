import { beneficios } from "@/config/landing";
import { Aparece } from "./Aparece";
import s from "./Beneficios.module.css";

export function Beneficios() {
  return (
    <section id="beneficios" className={`oscuro ${s.seccion}`}>
      <div className="marco">
        <h2>Lo que cambia en tu peluquería.</h2>
        <ul>
          {beneficios.map(([t, d]) => <li key={t}><Aparece className={s.fila}><h3>{t}</h3><p>{d}</p></Aparece></li>)}
        </ul>
      </div>
    </section>
  );
}
