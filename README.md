# Portafolio Web

Este proyecto es un portafolio personal desarrollado para mostrar proyectos, experiencia y habilidades, funcionando como un currículum en formato web. Su objetivo es destacar el trabajo y facilitar el contacto profesional.

## Tecnologías utilizadas
- **Astro**: Framework principal para construir el sitio web.
- **TailwindCSS**: Utilidad para estilos CSS rápidos y personalizables.
- **DaisyUI**: Componentes UI sobre TailwindCSS.
- **TypeScript**: Tipado estático para mayor robustez.
- **Flowbite**: Componentes adicionales para TailwindCSS.
- **Sharp**: Procesamiento de imágenes.
- **pnpm**: Gestor de paquetes recomendado.

## Instalación y ejecución

1. **Clonar el repositorio**

```sh
git clone https://github.com/KuajinaiSS/portafolio-dev.git
cd portafolio-dev
```

2. **Instalar dependencias** (recomendado usar pnpm)

```sh
pnpm install
```

3. **Ejecutar en modo desarrollo (hot reload)**

```sh
pnpm dev
```

Esto iniciará el servidor local en `http://localhost:4321` con recarga automática ante cambios.

---

Para producción, utiliza `pnpm build` y `pnpm preview`.