import { Check } from "lucide-react";
import { enlaceWhatsapp, gastosExternos, incluidoInicial, incluidoMensual, pesos, precios } from "@/config/landing";
import { Aparece } from "./Aparece";
import s from "./Precios.module.css";

function Ticket({ titulo, monto, cada, items, destacado }: { titulo: string; monto: number; cada: string; items: string[]; destacado?: boolean }) {
  return (
    <div className={`${s.ticket} ${destacado ? s.destacado : ""}`}>
      <div className={s.papel}>
        <h3>{titulo}</h3>
        <p className={s.monto}>{pesos(monto)}</p>
        <p className={s.cada}>{cada}</p>
        <ul>{items.map((i) => <li key={i}><Check size={18} strokeWidth={2.4} aria-hidden="true" />{i}</li>)}</ul>
      </div>
    </div>
  );
}

export function Precios() {
  return (
    <section id="precios" className={s.seccion}>
      <div className="marco">
        <div className={s.encabezado}>
          <h2>El precio, a la vista. Como en el mostrador.</h2>
          <p>Pagás una vez para crear tu página y una cuota mensual para que siga funcionando. {precios.moneda}.</p>
        </div>
        <div className={s.tickets}>
          <Aparece><Ticket destacado titulo="Inversión inicial" monto={precios.inicial} cada="Se paga una sola vez" items={incluidoInicial} /></Aparece>
          <Aparece demora={90}><Ticket titulo="Mantenimiento" monto={precios.mantenimiento} cada="Se paga todos los meses" items={incluidoMensual} /></Aparece>
        </div>
        <div className={s.externos}>
          <div><h3>Gastos externos</h3><p>Son servicios de otras empresas. Los aclaramos antes de empezar para que no haya sorpresas.</p><a className={`boton boton-vino ${s.accion}`} href={enlaceWhatsapp("Hola, vi los precios y quiero consultar por la página web para mi fiambrería.")} target="_blank" rel="noopener">Consultar por WhatsApp</a></div>
          <dl>
            {gastosExternos.map((g) => (
              <div key={g.nombre}><dt>{g.nombre}</dt><dd>{g.detalle}</dd><dd className={s.estado} data-incluido={g.estado.startsWith("Incluido")}>{g.estado}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
