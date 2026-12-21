# Tour Completo de Usuario Normal — Flujo PR07 End-to-End

- **Archivo de vídeo:** [`user-tour-full-flow.webm`](user-tour-full-flow.webm)
- **Resolución y códec:** `1280×720` · WebM (VP8)
- **Script generador:** [`../record_demo_videos.py`](../record_demo_videos.py)

## Objetivo del Vídeo

Replicar paso a paso el recorrido real de un usuario de personal de enfermería desde su primer acceso sin sesión hasta el uso completo de todos los módulos conectados a la API Symfony y PostgreSQL/Supabase (**101.006 enfermeros reales**), finalizando con la edición de su perfil y el cierre/baja segura de la cuenta de prueba.

## Secuencia de Escenas

1. **Portal Home (modo invitado — `/home`):** presentación del portal clínico sin sesión, métricas KPI protegidas, recorrido de acceso en 3 pasos y llamada a la acción `Staff Login`.
2. **Navegación a Login y Registro (`/login` -> `/register`):** acceso al formulario de alta con `[(ngModel)]`, vista previa en vivo de la ficha del enfermero y validación visual en tiempo real de las reglas de contraseña.
3. **Alta real (`POST /nurse`):** creación de una enfermera temporal de demostración (`Clara Tour`), confirmación `201 Created` y transición a `/login`.
4. **Autenticación real (`POST /nurse/login`):** inicio de sesión con correo y contraseña recién registrados, uso del botón `Show/Hide` y redirección automática al directorio protegido (`/nurse-list`) mostrando el nombre activo en el `Navbar`.
5. **Panel de Gestión Nurse List (`/nurse-list`):** carga real de los **101.006 registros** con avatares deterministas (`Nurse.profileImageUrl`), cambio de modo **Cards -> Table -> Cards**, ordenación alfabética `A–Z`, filtro instantáneo (`"Garcia"`), inspección en panel lateral y acción `Copy Email` (`Email Copied ✓`).
6. **Home autenticado (`/home`):** saludo personalizado, credencial lateral de sesión, KPIs en vivo, buscador superior desplegable (`GET /nurse/search?q=Garcia`), modal nativo `<dialog>` _Quick Record_ y vista previa inferior de 10 tarjetas con botón `View More` hacia el directorio completo.
7. **Búsqueda dedicada (`/nurse-search`):** búsqueda por chip rápido (`Garcia`) contra la API y despliegue del acordeón de detalles con avatar, ID y email.
8. **Perfil y Baja de Cuenta (`/profile`):** visualización de datos reales (`GET /nurse/{id}`), actualización de nombre (`PUT /nurse/{id}` -> banner de éxito y actualización inmediata del `Navbar`), confirmación de baja en 2 pasos (`DELETE /nurse/{id}`) y cierre automático de sesión con retorno al `Home` invitado.

## Cómo Reproducirlo

```bash
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```
