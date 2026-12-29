# Landing para peluquerías y barberías

Proyecto independiente. No comparte código en ejecución con la landing de fiambrerías, la demostración ni el panel: solo enlaza a la demostración.

## Qué editar

Todo está en `config/landing.ts`:

- `precios`: `inicial` y `mantenimiento`. Con `null` la página dice "A presupuestar"; con un número (`150_000`) muestra el precio.
- `condiciones`: `dominio` y `hosting` (`"incluido"`, `"adicional"` o `null`) y `plazo`.
- `contacto`: WhatsApp, mensaje, Instagram, email (vacío = no se muestra) y dirección de la demostración.
- Textos de funciones, proceso, mantenimiento, beneficios y preguntas.

Colores y tipografías: `app/globals.css` y `app/layout.tsx`. Capturas: `public/capturas`.
Términos y política de mantenimiento: `app/terminos` y `app/politica-de-mantenimiento`. Son textos base: revisalos antes de publicar.

## Uso

    npm install
    npm run dev
    npm run build    # genera out/

## Publicar

En Netlify, creá un proyecto **nuevo** y poné `peluquerias` como "Base directory". No uses el proyecto de la demostración (`feligatica-web`) ni el de fiambrerías: los reemplazarías.

Qué hace de verdad el sistema: ver `FUNCIONALIDADES.md`.
