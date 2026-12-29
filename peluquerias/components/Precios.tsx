import { adicionales, enlaceWhatsapp, pesos, precios } from "@/config/landing";
import { Aparece } from "./Aparece";
import s from "./Precios.module.css";

const Monto = ({ n, sufijo }: { n: number | null; sufijo?: string }) =>
  n === null ? <p className={s.monto} data-vacio="">A presupuestar</p> : <p className={s.monto}>{pesos(n)}{sufijo && <small>{sufijo}</small>}</p>;

export function Precios() {
  return (
    <section id="precios" className={s.seccion}>
      <div className="marco">
        <Aparece className={s.cabeza}>
          <h2>Una inversión para crearla, un abono para cuidarla.</h2>
          <p>Te pasamos el presupuesto por escrito antes de empezar, con cada costo por separado.</p>
        </Aparece>
        <div className={s.planes}>
          <Aparece className={s.inicial}>
            <h3>Inversión inicial</h3>
            <Monto n={precios.inicial} />
            <p>Desarrollar, personalizar, configurar y poner en funcionamiento todo el sistema.</p>
            <ul><li>Tu página web pública</li><li>Tu panel de administración</li></ul>
            <p className={s.doble}>Las dos herramientas vienen juntas, en el mismo precio.</p>
            <a className="boton boton-champagne" href={enlaceWhatsapp("Hola, tengo una peluquería y quiero un presupuesto para mi página web con panel.")} target="_blank" rel="noopener">Pedir presupuesto</a>
          </Aparece>
          <Aparece demora={110} className={s.mensual}>
            <h3>Mantenimiento mensual</h3>
            <Monto n={precios.mantenimiento} sufijo=" por mes" />
            <p>Mantener la página y el panel funcionando, con soporte técnico.</p>
            <a href="#mantenimiento">Ver qué cubre</a>
          </Aparece>
          <Aparece demora={180} className={s.externos}>
            <h3>Gastos externos</h3>
            <dl>
              {adicionales.filter((a) => !a.nombre.startsWith("Mantenimiento")).map((a) => <div key={a.nombre}><dt>{a.nombre}</dt><dd>{a.estado}</dd></div>)}
              <div><dt>Funcionalidades nuevas</dt><dd>Según presupuesto</dd></div>
            </dl>
          </Aparece>
        </div>
      </div>
    </section>
  );
}
