# Simulación de Error 401 — Acceso No Autorizado y Protección `authGuard`

- **Archivo de vídeo:** [`error-401-unauthorized.webm`](error-401-unauthorized.webm)
- **Resolución y códec:** `1280×720` · WebM (VP8)
- **Componentes responsables:** [`authGuard`](../../../src/app/guards/auth.guard.ts), [`Home`](../../../src/app/components/home/home.component.ts), [`HomeSearchBar`](../../../src/app/components/home/home-search-bar/home-search-bar.component.ts), [`HomeNursePreview`](../../../src/app/components/home/home-nurse-preview/home-nurse-preview.component.ts) y [`ErrorPage`](../../../src/app/components/error-page/error-page.component.ts)

## Qué Error Se Simula

Un visitante sin sesión autenticada intenta acceder directamente a recursos protegidos del personal hospitalario (`/nurse-list`) y utilizar el buscador o la vista previa de enfermeros en `/home`.

## Qué Ocurre en el Vídeo

1. **Bloqueo en rutas protegidas:** al navegar directamente a `/nurse-list` sin sesión en `AuthService`, el guardia funcional `authGuard` intercepta la navegación y redirige limpiamente a `/login`.
2. **Bloqueo en buscador de `Home`:** de vuelta en `/home`, al intentar teclear `"Garcia"` en la barra superior de búsqueda, `HomeSearchBar` muestra el aviso `Staff Sign-In Required` con botón `Sign In to Search` sin disparar ninguna petición a `/api/nurse/search`.
3. **Vista previa bloqueada `401`:** al desplazarse al bloque inferior `Registered Nursing Staff`, `HomeNursePreview` presenta la ilustración `public/illustrations/error-401.svg` y el mensaje `Sign In Required to View the Nurse List`.
4. **Centro diagnóstico `/error/401`:** se muestra finalmente la pantalla diagnóstica dedicada de sesión requerida (`HTTP 401 · Staff Sign-In Required`, tono `warning`).

## Cómo Reproducirlo

```bash
# En una pestaña limpia sin sesión:
# 1. Visitar http://localhost:4200/nurse-list -> redirige a /login
# 2. Visitar http://localhost:4200/home -> intentar buscar y bajar a la preview 401
# 3. Visitar http://localhost:4200/error/401
python docs/videos/record_demo_videos.py --base-url http://localhost:4200
```
