# Metalúrgica Giménez · Web corporativa (demo)

Sitio one-page en **Astro 7 + Tailwind CSS 4**, listo para desplegar en Vercel.

## Requisitos
- Node.js **22.23.4 o superior** (lo pide Astro 7)

## Comandos
```bash
npm install      # instalar dependencias
npm run dev      # desarrollo en http://localhost:4321
npm run build    # build de producción en /dist
npm run preview  # ver el build localmente
```

## Estructura
```
src/
  assets/obras/     fotos de obra (Astro las optimiza a WebP)
  assets/logo-*.png logo blanco y negro con fondo transparente
  components/       Header, Hero, Stats, Empresa, Sectores, Procesos, Galeria, Contacto, Footer, WhatsAppFlotante
  data/site.ts      TODOS los textos y datos de contacto
  layouts/          Layout con SEO básico
  styles/global.css tema de Tailwind (colores acero + naranja "chispa")
public/             favicon y PDF de presentación (borrador)
```

## Pendiente de confirmar con el cliente (placeholders)
Todo está en `src/data/site.ts`:
- Número de WhatsApp, teléfono, email y ubicación
- Cifras: "+XX obras", "24/7"
- Links de LinkedIn, Instagram y Google Maps
- `public/presentacion-metalurgica-gimenez.pdf` es un borrador: reemplazar por la ficha final

## Formulario
En la demo, el formulario arma el mensaje y abre WhatsApp. Para producción se puede pasar a Formspree, Resend o una función de Vercel.

## Deploy en Vercel
Importar el repo en Vercel; detecta Astro solo (build `npm run build`, salida `dist`). Cambiar `site` en `astro.config.mjs` cuando haya dominio propio.
