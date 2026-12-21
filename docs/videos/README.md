# Vídeos Demostrativos — Tour de Usuario y Simulación Individual de Errores (PR07)

> **Proyecto:** Nurse Simulator Full-Stack (`Angular 22` + `Symfony 7.4` + `PostgreSQL 15 / Supabase`)  
> **Entrega:** PR07 — Integración Frontend-Backend (Issue [#31](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/31))  
> **Script reproducible:** [`record_demo_videos.py`](record_demo_videos.py)

Este directorio reúne las grabaciones en **WebM (VP8, `1280×720`)** que demuestran tanto el **recorrido completo de un usuario normal** de principio a fin como **un vídeo independiente para cada escenario de error** contemplado en la aplicación, cada uno en su propia carpeta junto con su `README.md` explicativo.

---

## Catálogo de Vídeos y Guías

| Apartado                                                  | Carpeta y Guía                                                               | Archivo de Vídeo                                                                             | Qué Demuestra                                                                                                                                                                                                                                                                                |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tour Completo de Usuario**                              | [`user-tour/README.md`](user-tour/README.md)                                 | [`user-tour-full-flow.webm`](user-tour/user-tour-full-flow.webm)                             | Flujo real completo: Home invitado -> Registro (`POST /nurse`) -> Login (`POST /nurse/login`) -> Nurse List (`101.006` registros, Cards/Table/Filtro/Orden/Inspector) -> Home (Buscador en vivo, Preview 10 tarjetas, `<dialog>`) -> Nurse Search -> Profile (Editar `PUT` y Baja `DELETE`). |
| **Error 404 — Ruta no encontrada**                        | [`error-404/README.md`](error-404/README.md)                                 | [`error-404-not-found.webm`](error-404/error-404-not-found.webm)                             | Navegación a una ruta inexistente (`/hospital-wing-inexistente`), captura mediante wildcard `**` en `ErrorPage`, consejos de recuperación y retorno seguro a `/home`.                                                                                                                        |
| **Error 401 — No autorizado (`authGuard`)**               | [`error-401/README.md`](error-401/README.md)                                 | [`error-401-unauthorized.webm`](error-401/error-401-unauthorized.webm)                       | Bloqueo por `authGuard` al abrir rutas protegidas sin sesión, protección del buscador y preview bloqueada `401` en `Home`, y vista diagnóstica `/error/401`.                                                                                                                                 |
| **Error 403 — Acceso restringido y Bloqueo Login**        | [`error-403/README.md`](error-403/README.md)                                 | [`error-403-forbidden-lockout.webm`](error-403/error-403-forbidden-lockout.webm)             | 3 intentos fallidos de inicio de sesión que activan el bloqueo temporal de seguridad, recuperación mediante `Reset form` y pantalla diagnóstica `/error/403`.                                                                                                                                |
| **Error 500 — Fallo interno del servidor**                | [`error-500/README.md`](error-500/README.md)                                 | [`error-500-server-error.webm`](error-500/error-500-server-error.webm)                       | Simulación de respuesta HTTP `500` en HTML crudo de Symfony sobre `GET /api/nurse/index`, sanitización limpia en `NurseList`, recuperación con `Retry Connection` y `/error/500`.                                                                                                            |
| **Error Offline — Pérdida de conexión API**               | [`error-offline/README.md`](error-offline/README.md)                         | [`error-offline-network.webm`](error-offline/error-offline-network.webm)                     | Caída simulada de red/backend en `Login` (sin consumir intentos), `Nurse List` (`error-offline.svg` + `Retry Connection`) y vista `/error/offline`.                                                                                                                                          |
| **Errores de Validación y Conflicto (`400`/`409`/`404`)** | [`error-validation-conflict/README.md`](error-validation-conflict/README.md) | [`error-validation-conflict.webm`](error-validation-conflict/error-validation-conflict.webm) | Validación en cliente y backend: campos vacíos y email duplicado (`409 Conflict`) en `Register`, validación y credenciales inválidas (`401`) en `Login`, y búsqueda vacía o sin coincidencias (`404`) en `Nurse Search`.                                                                     |

---

## Cómo Reproducir la Grabación de Todos los Vídeos

Con el backend Symfony (`http://127.0.0.1:8000`) y el frontend Angular (`http://localhost:4200`) activos en local:

```bash
# Instalar Playwright si aún no está instalado
pip install -r docs/pentesting/requirements.txt
playwright install chromium

# Regenerar automáticamente los 7 vídeos WebM
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```

El script utiliza grabación nativa de **Playwright Chromium (WebM VP8 `1280×720`)** sin dependencias externas de transcodificación, eliminando automáticamente la cuenta temporal creada durante el tour para dejar la base de datos intacta.
