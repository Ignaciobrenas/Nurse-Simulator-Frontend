# Simulación de Error 500 — Fallo Interno del Servidor y Saneamiento HTML

- **Archivo de vídeo:** [`error-500-server-error.webm`](error-500-server-error.webm)
- **Resolución y códec:** `1280×720` · WebM (VP8)
- **Componentes responsables:** [`NurseList`](../../../src/app/components/nurse-list/nurse-list.component.ts) (`formatErrorMessage()`) y [`ErrorPage`](../../../src/app/components/error-page/error-page.component.ts) (`/error/500`)

## Qué Error Se Simula

El backend Symfony devuelve una respuesta `HTTP 500 Internal Server Error` con una página de excepción en **HTML crudo** (`<!DOCTYPE html>...<pre>PDOException</pre>`) al consultar `GET /api/nurse/index`.

## Qué Ocurre en el Vídeo

1. Un enfermero autenticado accede a `/nurse-list` mientras `GET /api/nurse/index` devuelve un `500` con HTML de error.
2. `NurseList.formatErrorMessage()` detecta la marca HTML (`<!doctype html` / `<html`) y la **sanitiza** para no filtrar trazas técnicas crudas al usuario, mostrando el mensaje limpio: _"The hospital backend returned an internal server error (HTTP 500). Verify the database connection and try again."_
3. Se muestra la tarjeta de fallo con los botones `Retry Connection` y `Diagnostic Center`.
4. Al restablecerse el servicio y pulsar `Retry Connection`, el panel recarga inmediatamente los **101.006 registros reales** desde Supabase sin necesidad de refrescar la página.
5. Finalmente se muestra la pantalla diagnóstica dedicada `/error/500` con la ilustración `public/illustrations/error-500.svg` (`HTTP 500 · Hospital Server Emergency`, tono `danger`).

## Cómo Reproducirlo

```bash
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```
