// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Cambiar por el dominio real cuando esté
  site: 'https://metalurgica-gimenez.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
