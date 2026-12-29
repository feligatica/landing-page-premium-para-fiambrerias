import { Check } from "lucide-react";
import { adicionales, incluyePanel, incluyeWeb } from "@/config/landing";
import { Aparece } from "./Aparece";
import s from "./Incluye.module.css";

const Lista = ({ items }: { items: string[] }) => <ul>{items.map((x) => <li key={x}><Check size={19} aria-hidden="true" />{x}</li>)}</ul>;

export function Incluye() {
  return (
    <section id="incluye" className={s.seccion}>
      <div className="marco">
        <Aparece><h2>Qué recibís.</h2></Aparece>
        <div className={s.par}>
          <Aparece className={`${s.tarjeta} ${s.web}`}>
            <h3>Página web</h3>
            <p>Para que te conozcan y reserven.</p>
            <Lista items={incluyeWeb} />
          </Aparece>
          <Aparece demora={110} className={`${s.tarjeta} ${s.panel}`}>
            <h3>Panel de administración</h3>
            <p>Para que manejes el día a día.</p>
            <Lista items={incluyePanel} />
          </Aparece>
        </div>
        <Aparece className={s.extras}>
          <div>
            <h3>Servicios adicionales</h3>
            <p>No forman parte del desarrollo. Te decimos cuánto sale cada uno antes de empezar.</p>
          </div>
          <dl>
            {adicionales.map((a) => (
              <div key={a.nombre}><dt>{a.nombre}</dt><dd>{a.detalle}</dd><dd className={s.estado}>{a.estado}</dd></div>
            ))}
          </dl>
        </Aparece>
      </div>
    </section>
  );
}
