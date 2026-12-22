# Portafolio Web — Astro

Portafolio personal (CV web): proyectos, experiencia y contacto. Sitio estático con Astro, sin framework de UI (no React/Vue/Svelte).

## Stack
- **Astro 5** (`output: "static"`)
- **Tailwind CSS v4** vía `@tailwindcss/vite` (plugin de Vite en `astro.config.mjs`)
- **DaisyUI v5** como plugin de Tailwind
- **Flowbite** para interacciones JS que DaisyUI no cubre
- **TypeScript**, **Sharp** (imágenes), **pnpm** como gestor de paquetes

## Comandos
```sh
pnpm dev       # servidor local, http://localhost:4321
pnpm build     # build de producción
pnpm preview   # preview del build
```

## Estructura
```
src/
  components/   # .astro reutilizables (Header, Footer, Projects, Carousel, ...)
  layouts/      # Layout.astro (único layout)
  pages/        # index.astro (rutas de Astro)
  styles/       # global.css (entrypoint de Tailwind)
  icons/        # iconos .astro
  assets/
```

## UI

- Stack de estilos: Tailwind CSS v4, DaisyUI y Flowbite.
- Usa DaisyUI como base para componentes y temas.
- Usa Flowbite solo si DaisyUI no cubre el componente o la interacción (p. ej. comportamientos JS específicos como dropdowns/modales con opciones que DaisyUI no ofrece).
- No mezcles clases de ambas librerías en un mismo componente.
- Tailwind v4 se configura en CSS (`src/styles/global.css`), **no** en `tailwind.config.js`/`.mjs`.
- Antes de usar un componente nuevo (DaisyUI o Flowbite), revisa la documentación con Context7.

### Cómo está montado hoy (para no romperlo)
- Entry point real: `src/styles/global.css` →
  ```css
  @import "tailwindcss";
  @plugin "daisyui";
  ```
- Flowbite se carga por **CDN** (`<script src="https://cdn.jsdelivr.net/npm/flowbite@2.5.1/...">`) en `src/layouts/Layout.astro`, no se importa desde el paquete npm.
- No hay toggle de dark mode implementado; `color-scheme: light dark` está puesto en `Layout.astro` pero ninguna clase `dark:` se usa en el código.

### Inconsistencias detectadas (pendientes de decidir)
- Existe `tailwind.config.mjs` en la raíz con `darkMode: "class"` y `content`. En Tailwind v4 ese archivo **no tiene efecto** salvo que se importe con `@config` desde el CSS (no ocurre aquí) → está muerto/confunde. Recomendado: eliminarlo.
- `flowbite` está en `package.json` como dependencia npm (v4.0.1) pero el sitio usa la build por CDN (v2.5.1) → versión distinta y paquete npm sin usar. Recomendado: elegir una sola vía (CDN *o* import npm) y quitar la que sobre.

Dime si quieres que aplique esas dos correcciones (borrar `tailwind.config.mjs` y resolver el dependency/CDN mismatch de Flowbite).
