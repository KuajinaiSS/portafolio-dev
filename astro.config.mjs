// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://kuajinaiss.github.io",
  base: process.env.NODE_ENV === "production" ? "/portafolio-dev" : "/",
  output: "static",
  vite: {
    plugins: [tailwindcss()]
  }
});
