# Landing para fiambrerías

Página independiente. La demo no se toca: solo se enlaza desde los botones.

## Qué editar

Todo está en `config/landing.ts`:

- `precios`: inversión inicial y mantenimiento mensual.
- `contacto`: WhatsApp, mensaje, Instagram, email (vacío = no se muestra) y dirección de la demo.
- `condiciones`: cambios incluidos por mes, plazo de entrega, dominio y hosting.
- Textos de funciones, pasos, gastos externos, mantenimiento, beneficios y preguntas.

Los colores están al principio de `app/globals.css`. Las capturas y fotos, en `public/landing`.

## Uso

    npm install
    npm run dev      # para verla mientras editás
    npm run build    # genera la carpeta out/

## Publicar

En Netlify, `netlify.toml` ya tiene la configuración si conectás un repositorio.
También podés correr `npm run build` y arrastrar la carpeta `out/` a un proyecto nuevo.
Usá un proyecto distinto al de la demo para no reemplazarla.
