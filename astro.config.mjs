// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Cambiar por el dominio propio cuando esté: de acá sale la URL de la imagen para WhatsApp
  site: 'https://demo-metalurgica-gimenez.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
