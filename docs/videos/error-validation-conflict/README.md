# Simulación de Errores de Validación y Conflicto (`400`, `409 Conflict`, `404` Sin Resultados)

- **Archivo de vídeo:** [`error-validation-conflict.webm`](error-validation-conflict.webm)
- **Resolución y códec:** `1280×720` · WebM (VP8)
- **Componentes responsables:** [`Register`](../../../src/app/components/register/register.component.ts), [`Login`](../../../src/app/components/login/login.component.ts) y [`NurseSearch`](../../../src/app/components/nurse-search/nurse-search.component.ts)

## Qué Errores Se Simulan

Los errores funcionales de entrada del usuario y de reglas de negocio más frecuentes en formularios Angular (`[(ngModel)]`) y respuestas controladas de la API REST:

1. **Validación en cliente de `Register` (`/register`):** envío con campos vacíos mostrando mensajes de error accesibles (`Full name is required`, `Email is required`, `Password is required`, `Repeat the password`) antes de contactar al backend.
2. **Conflicto `HTTP 409 Conflict` en `Register`:** intento de registrar un correo ya existente en PostgreSQL (`ana@mail.com`), capturando la respuesta del backend y mostrando la alerta `register-error` sin perder el formulario.
3. **Validación y credenciales incorrectas `HTTP 401` en `Login` (`/login`):** envío vacío (`username-error`, `password-error`) seguido de contraseña errónea real mostrando `Invalid credentials. 2 attempt(s) left.`
4. **Validación y estado sin coincidencias `HTTP 404` en `Nurse Search` (`/nurse-search`):** consulta vacía (`query-error`) seguida de búsqueda inexistente (`NoExisteEnfermero999`) que el componente mapea limpiamente a la ilustración `public/illustrations/empty-state.svg` con botón `Clear search`.

## Cómo Reproducirlo

```bash
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```
