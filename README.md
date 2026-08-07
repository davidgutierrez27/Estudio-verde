# Estudio Verde

Landing page de Estudio Verde, estudio de arquitectura y paisajismo de Rosario.

## Comandos

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Build de producción en `./dist/` |
| `npm run preview` | Previsualiza el build |
| `npm run check` | Chequeo de tipos y HTML |

## Estructura

```text
src/
├── assets/        # Imágenes (optimizadas en build a WebP)
├── components/    # Secciones y componentes reutilizables
├── layouts/       # Layout.astro (SEO, Open Graph, JSON-LD)
├── pages/         # index.astro (landing)
├── styles/        # global.css (tokens, tipografía, utilidades)
└── site.ts        # DATOS DE CONTACTO Y CONFIGURACIÓN
```

## Datos de contacto

Los datos reales de contacto (WhatsApp, email, Instagram) se completan en
**un solo lugar**: `src/site.ts`.

## Stack

Astro + TypeScript + HTML semántico + CSS puro (sin frameworks).
