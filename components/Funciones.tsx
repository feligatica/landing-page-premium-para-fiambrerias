import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { aparte } from "@/config/landing";
import { Aparece } from "./Aparece";
import { Identidades } from "./Identidades";
import s from "./Funciones.module.css";

export function Funciones() {
  return (
    <section id="incluye" className={s.seccion}>
      <div className="marco">
        <h2>Todo lo que trae tu página.</h2>
        <div className={s.grilla}>
          <Aparece className={`${s.pieza} ${s.diseno}`}>
            <div className={s.dicho}><h3>Diseño personalizado</h3><p>Una web hecha a la medida de tu fiambrería. Probá cómo cambia con otra identidad.</p></div>
            <Identidades />
          </Aparece>

          <Aparece className={`${s.pieza} ${s.catalogo}`} demora={60}>
            <div className={s.dicho}><h3>Catálogo de productos</h3><p>Quesos, fiambres, embutidos, combos, picadas y promociones.</p></div>
            <img src="/landing/catalogo-escritorio-1000.webp" srcSet="/landing/catalogo-escritorio-1000.webp 1000w, /landing/catalogo-escritorio-1800.webp 1800w" sizes="(max-width: 900px) 130vw, 860px" width={1440} height={900} loading="lazy" alt="Catálogo de la demostración con jamón crudo, lomo embuchado y jamón cocido, cada uno con su precio" />
          </Aparece>

          <Aparece className={`${s.pieza} ${s.whatsapp}`} demora={100}>
            <div className={s.dicho}><h3>WhatsApp integrado</h3><p>Tus clientes consultan y piden directo.</p></div>
            <div className={s.chat} aria-label="Ejemplo de conversación">
              <p className={s.cliente}>Hola, quiero 250 g de jamón crudo y una Picada Clásica para hoy.</p>
              <p className={s.local}>¡Hola! Te lo preparamos para las 19.</p>
            </div>
          </Aparece>

          <Aparece className={`${s.pieza} ${s.info}`}>
            <h3>Información del negocio</h3>
            <dl>
              <div><dt>Dirección</dt><dd>Las Campanitas 1415</dd></div>
              <div><dt>Lunes a sábado</dt><dd>10 a 21</dd></div>
              <div><dt>Domingo</dt><dd>Cerrado</dd></div>
            </dl>
            <p>Dirección, horarios, teléfono y ubicación, siempre a mano.</p>
          </Aparece>

          <Aparece className={`${s.pieza} ${s.contacto}`} demora={60}>
            <div className={s.botones} aria-hidden="true">
              <span><MessageCircle size={20} />Escribinos</span>
              <span><Phone size={20} />Llamar</span>
              <span><Navigation size={20} />Cómo llegar</span>
            </div>
            <div><h3>Botones de contacto</h3><p>Acceso rápido a tus canales, desde cualquier parte de la página.</p></div>
          </Aparece>

          <Aparece className={`${s.pieza} ${s.mapa}`} demora={100}>
            <svg viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="420" height="300" fill="#e2d1b6" />
              <path d="M300 0h120v120L330 96z" fill="#cdbf98" /><path d="M0 210l96 18-14 72H0z" fill="#cdbf98" />
              <g stroke="#fbf6ec" fill="none" strokeLinecap="square">
                <path d="M-10 190L430 250" strokeWidth="20" /><path d="M120-10L84 310" strokeWidth="14" /><path d="M250-10l-30 330" strokeWidth="14" /><path d="M-10 70l440 60" strokeWidth="14" />
                <path d="M340-10l-26 330M-10 130l440 58M186-10l-32 330M-10 16l440 56" strokeWidth="6" />
              </g>
            </svg>
            <MapPin className={s.pin} size={54} strokeWidth={1.4} aria-hidden="true" />
            <div className={s.leyenda}><h3>Google Maps</h3><p>Tu local, a un toque de distancia.</p></div>
          </Aparece>

          <Aparece className={`${s.pieza} ${s.adaptable}`}>
            <div className={s.dicho}><h3>Diseño responsive</h3><p>Se adapta a celulares, tablets y computadoras.</p></div>
            <div className={s.tamanos} aria-hidden="true">
              <img src="/landing/combos-escritorio-1000.webp" width={1440} height={900} loading="lazy" alt="" />
              <img src="/landing/combos-celular.webp" width={390} height={844} loading="lazy" alt="" />
            </div>
          </Aparece>

          <Aparece className={`${s.pieza} ${s.galeria}`} demora={60}>
            <div className={s.fotos}>
              <img src="/landing/longaniza.webp" width={736} height={1104} loading="lazy" alt="Longaniza calabresa cortada" />
              <img src="/landing/jamon-crudo.webp" width={736} height={1010} loading="lazy" alt="Fetas de jamón crudo" />
              <img src="/landing/pategras.webp" width={736} height={1104} loading="lazy" alt="Cuña de queso pategrás" />
              <img src="/landing/salame.webp" width={736} height={1300} loading="lazy" alt="Salame en rodajas" />
            </div>
            <div className={s.dicho}><h3>Galería de imágenes</h3><p>Fotos de tus productos y de tu local.</p></div>
          </Aparece>

          <Aparece className={`${s.pieza} ${s.seo}`}>
            <div className={s.resultado}>
              <span>feligatica-fiambreria-demo.netlify.app</span>
              <strong>feligatica_ | Fiambrería en Merlo, San Luis</strong>
              <p>Fiambres, quesos y picadas en Merlo, San Luis. Hacé tu pedido por gramo, por kilo o por unidad y pagá cuando lo retirás.</p>
            </div>
            <div><h3>SEO básico</h3><p>Estructura y contenido preparados para facilitar que aparezcas en los buscadores.</p></div>
          </Aparece>

          <Aparece className={`${s.pieza} ${s.velocidad}`} demora={60}>
            <h3>Optimización de velocidad</h3>
            <p>Imágenes livianas y carga rápida, para que nadie se vaya antes de ver tus productos.</p>
          </Aparece>
        </div>

        <div className={s.aparte}>
          <div><h3>Las diez están incluidas</h3><p>Entran en el precio inicial, sin adicionales. Los pedidos online y el panel también.</p></div>
          <div><h3>Se paga o se presupuesta aparte</h3><ul>{aparte.map((a) => <li key={a}>{a}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
