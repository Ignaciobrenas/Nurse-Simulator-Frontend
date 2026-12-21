# Simulación de Error Offline — Pérdida de Conexión con el Servidor Backend

- **Archivo de vídeo:** [`error-offline-network.webm`](error-offline-network.webm)
- **Resolución y códec:** `1280×720` · WebM (VP8)
- **Componentes responsables:** [`Login`](../../../src/app/components/login/login.component.ts), [`NurseList`](../../../src/app/components/nurse-list/nurse-list.component.ts) y [`ErrorPage`](../../../src/app/components/error-page/error-page.component.ts) (`/error/offline`)

## Qué Error Se Simula

Se interrumpe por completo la comunicación con la API REST Symfony (`status = 0` / `ERR_CONNECTION_REFUSED`), reproduciendo el escenario de servidor caído o pérdida de red local.

## Qué Ocurre en el Vídeo

1. **Login sin conexión (`/login`):** al enviar credenciales con el backend inaccesible, `Login` distingue el fallo de red frente a credenciales inválidas, muestra `We could not reach the hospital server. Please try again later.` (`login-unavailable`) y **no consume intentos de bloqueo**.
2. **Nurse List sin conexión (`/nurse-list`):** el panel detecta `NurseApiError(status === 0)`, actualiza el indicador KPI a `Offline` con punto rojo, muestra la ilustración `public/illustrations/error-offline.svg` y ofrece `Retry Connection` y `Diagnostic Center`.
3. **Centro diagnóstico `/error/offline`:** se presenta la pantalla dedicada `Network · Backend API Unreachable` con los consejos de verificación del puerto `localhost:8000` y proxy CORS.

## Cómo Reproducirlo

```bash
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```
