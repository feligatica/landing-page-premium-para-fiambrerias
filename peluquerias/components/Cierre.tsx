import { enlaceWhatsapp } from "@/config/landing";
import { Aparece } from "./Aparece";
import s from "./Cierre.module.css";

/** El espejo del comienzo vuelve cerrado y se abre para mostrar el llamado final. */
export function Cierre() {
  return (
    <section id="contacto" className={`oscuro ${s.seccion}`}>
      <Aparece className={s.escena}>
        <div className={`${s.hoja} ${s.izq}`} aria-hidden="true" />
        <div className={`${s.hoja} ${s.der}`} aria-hidden="true" />
        <div className={s.texto}>
          <h2>Tu peluquería, con su propia plataforma digital.</h2>
          <p>Una página web profesional y un panel de administración para gestionar tu negocio de manera sencilla.</p>
          <a className="boton boton-champagne" href={enlaceWhatsapp()} target="_blank" rel="noopener">Quiero mi página web</a>
        </div>
      </Aparece>
    </section>
  );
}
