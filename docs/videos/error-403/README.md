# Simulación de Error 403 — Acceso Restringido y Bloqueo por Fuerza Bruta en Login

- **Archivo de vídeo:** [`error-403-forbidden-lockout.webm`](error-403-forbidden-lockout.webm)
- **Resolución y códec:** `1280×720` · WebM (VP8)
- **Componentes responsables:** [`Login`](../../../src/app/components/login/login.component.ts) (`maxAttempts = 3`, estado `'locked'`) y [`ErrorPage`](../../../src/app/components/error-page/error-page.component.ts) (`/error/403`)

## Qué Error Se Simula

Un atacante o usuario introduce credenciales incorrectas **3 veces consecutivas** en `/login`, activando el bloqueo temporal de seguridad de la interfaz, y posteriormente se revisa la pantalla diagnóstica de acceso restringido `HTTP 403`.

## Qué Ocurre en el Vídeo

1. En `/login`, se envían 3 peticiones reales `POST /api/nurse/login` con credenciales inválidas (`intruder@hospital.com`).
2. Tras el 1.er y 2.º fallo (`HTTP 401`), la tarjeta actualiza el contador de intentos restantes (`2 attempt(s) left`, `1 attempt(s) left`).
3. Al 3.er intento fallido, el estado cambia a `'locked'`: se renderiza la alerta `Access locked after 3 failed attempts`, el botón `Sign in` queda deshabilitado (`submitDisabled() === true`) y aparece el enlace `Reset form`.
4. Al pulsar `Reset form`, el formulario recupera su estado limpio.
5. Finalmente se navega a `/error/403`, mostrando la ilustración `public/illustrations/error-403.svg` (`HTTP 403 · Restricted Clinical Area`, tono `danger`) y los pasos de recuperación.

## Cómo Reproducirlo

```bash
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```
