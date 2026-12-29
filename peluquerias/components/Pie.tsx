import { contacto, enlaceWhatsapp, navegacion } from "@/config/landing";
import s from "./Pie.module.css";

export function Pie() {
  return (
    <footer className={`oscuro ${s.pie}`}>
      <div className={`marco ${s.columnas}`}>
        <div>
          <p className={s.marca}>{contacto.marca}</p>
          <p>Páginas web con panel de administración para peluquerías y barberías.</p>
        </div>
        <nav aria-label="Pie de página">{navegacion.map((n) => <a key={n.href} href={n.href}>{n.texto}</a>)}</nav>
        <div className={s.contacto}>
          <a href={enlaceWhatsapp()} target="_blank" rel="noopener">WhatsApp {contacto.whatsappVisible}</a>
          <a href={`https://www.instagram.com/${contacto.instagram}/`} target="_blank" rel="noopener">Instagram @{contacto.instagram}</a>
          {contacto.email && <a href={`mailto:${contacto.email}`}>{contacto.email}</a>}
        </div>
        <div className={s.legal}>
          <a href="/terminos">Términos y condiciones</a>
          <a href="/politica-de-mantenimiento">Política de mantenimiento</a>
          <span>© {new Date().getFullYear()} {contacto.marca} Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
