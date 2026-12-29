# Funcionalidades reales de la demostración y el panel

Relevado el 29/12/2026 sobre `feligatica-web.netlify.app` (página y `/admin`) y su base de datos. La landing solo promete lo que figura acá. Si el sistema cambia, actualizá este archivo y `config/landing.ts`.

## Stack

- Página y panel: una sola aplicación Next.js (React, Tailwind) en Netlify, con acciones de servidor.
- Datos: Supabase (Postgres). El navegador no accede a la base directamente.
- El código fuente de esa aplicación no está en este repositorio.

## Página pública

- Portada con estado "abierto/cerrado" según la hora.
- Barberos con foto, servicios, duración, precio y próximos horarios libres.
- Reserva en 6 pasos: barbero, servicio, día, horario, datos y confirmación.
  - Desde 1 hora antes y hasta 30 días adelante. Hasta 2 turnos pendientes por teléfono.
  - La base impide que dos personas tomen el mismo horario.
- Galería de cortes filtrable por barbero, con "Quiero este corte".
- Preguntas frecuentes, dirección, Google Maps, horarios y WhatsApp de cada barbero.
- SEO básico: título, descripción, datos para compartir, URL canónica, sitemap y robots.
- No cobra online ni envía avisos automáticos.

## Panel (`/admin`)

Ingreso con correo y contraseña. Se adapta al celular. Tres secciones:

| Sección | Qué permite |
| --- | --- |
| Agenda | Ver turnos por día, filtrar por barbero, ver cancelados, abrir WhatsApp con el mensaje armado, cancelar (el horario se libera) |
| Bloqueos | Bloquear un rango para un barbero o para todos, con motivo privado; liberarlo |
| Precios | Cambiar el precio de cada servicio por barbero; se ve enseguida en la web y los turnos ya dados conservan el suyo |

## Lo que el panel NO hace hoy

Fotos, alta o baja de barberos y servicios, duración, horario general, dirección, teléfonos, textos, promociones, productos, usuarios con distintos permisos.

## Capturas

- Página: capturas del sitio publicado. Los teléfonos de los barberos están ocultos.
- Panel: la interfaz publicada, abierta localmente con clientes ficticios. No se ingresó a la cuenta ni se leyeron o modificaron turnos reales.
- El precio de $15.000 en "Dos herramientas, un solo sistema" es un ejemplo; no se cambió en la demostración.
