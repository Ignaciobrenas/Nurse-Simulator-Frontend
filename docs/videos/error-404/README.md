# Simulación de Error 404 — Ruta o Ala Hospitalaria No Encontrada

- **Archivo de vídeo:** [`error-404-not-found.webm`](error-404-not-found.webm)
- **Resolución y códec:** `1280×720` · WebM (VP8)
- **Componente responsable:** [`ErrorPage`](../../../src/app/components/error-page/error-page.component.ts) (`{ path: '**', component: ErrorPage }` y `/error/404`)

## Qué Error Se Simula

Un usuario navega manualmente hacia una URL inexistente dentro de la SPA (`/hospital-wing-inexistente`), escenario habitual por enlaces rotos o rutas tecleadas incorrectamente en la barra de direcciones.

## Qué Ocurre en el Vídeo

1. El usuario parte desde `/home` y accede a la ruta inválida `/hospital-wing-inexistente`.
2. El enrutador de Angular (`src/app/app.routes.ts`) captura automáticamente la ruta mediante el fallback wildcard `**` sin recargar ni mostrar pantallas en blanco del servidor.
3. `ErrorPage` renderiza el escenario `404` con la ilustración vectorial `public/illustrations/error-404.svg`, la píldora informativa `HTTP 404 · Ward or Route Not Found`, las pestañas interactivas de diagnóstico y los consejos de recuperación.
4. El usuario pulsa el botón `Return to Hospital Home` y recupera inmediatamente el portal principal (`/home`) sin errores en consola.

## Cómo Reproducirlo

```bash
# Abrir directamente en el navegador con Angular activo:
# http://localhost:4200/hospital-wing-inexistente
# o http://localhost:4200/error/404
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```
