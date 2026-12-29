import { beneficios } from "@/config/landing";
import { Aparece } from "./Aparece";
import s from "./Beneficios.module.css";

export function Beneficios() {
  return (
    <section id="beneficios" className={s.seccion}>
      <img className={s.foto} src="/landing/tabla.webp" width={736} height={1104} loading="lazy" alt="Tabla con hileras de salame, bondiola y cubos de queso" />
      <div className={s.texto}>
        <h2>El local cierra. Tu web sigue atendiendo.</h2>
        <p className={s.entrada}>Horarios, productos y precios, disponibles las 24 horas para quien te busca.</p>
        <ul>
          {beneficios.map(([t, d], n) => (
            <li key={t}><Aparece demora={(n % 2) * 60}><h3>{t}</h3><p>{d}</p></Aparece></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
