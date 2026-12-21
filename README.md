<div align="center">

<img src="public/nurse-logo-stacked.svg" alt="NurseSimulator Official Brand Logo" width="280" />

# Nurse Simulator — Frontend

[![Angular](https://img.shields.io/badge/Angular-22.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-5.0-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Prettier](https://img.shields.io/badge/Prettier-3.8-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)](.prettierrc)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![STUCOM](<https://img.shields.io/badge/STUCOM-Pelai%20(Barcelona)-E2001A?style=for-the-badge>)](https://www.stucom.com/)
[![Course](https://img.shields.io/badge/DAW%202-2026%2F27-4B0082?style=for-the-badge)](#)

<p align="center">
  <strong>Aplicación Web en Angular &amp; TypeScript para la Gestión y Visualización del Personal de Enfermería</strong><br>
  M0616 — Proyecto Intermodular | 2º Desarrollo de Aplicaciones Web (DAW)
</p>

[Documentación Completa (ES)](docs/general/DOCUMENTACION_ES.md) • [Full Documentation (EN)](docs/general/DOCUMENTATION_EN.md) • [Pentesting & Carga (100k+)](docs/pentesting/README.md) • [Vídeos Demo y Errores](docs/videos/README.md) • [Sistema de Diseño (DESIGN.md)](DESIGN.md) • [Guía de Agentes (AGENTS.md)](AGENTS.md) • [API Backend (Nurse-Simulator)](https://github.com/Ignaciobrenas/Nurse-Simulator)

---

</div>

## 1. Sobre el Proyecto

**Nurse Simulator — Frontend** es la aplicación web cliente desarrollada con **Angular 22** y **TypeScript** para gestionar, autenticar y consultar visualmente el personal de enfermería del complejo hospitalario **Nurse Simulator**.

Este repositorio corresponde a la fase **PR06 (Introducció al Front-End)** del **Proyecto Intermodular (M0616)** en **2º DAW** (**STUCOM Pelai, Barcelona**, curso **2026/2027**). En esta entrega todas las vistas operan sobre datos simulados locales (`DEMO_ACCOUNTS` y `MOCK_NURSES`) sin conexión directa al backend, respetando los contratos de la API REST de [Nurse-Simulator](https://github.com/Ignaciobrenas/Nurse-Simulator) (como los campos `username` y `password` de `POST /nurse/login`) para facilitar la integración posterior.

### Equipo de Desarrollo y Roles (Grupo PR06)

| Miembro                    | Rol y Responsabilidades                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Issues / PRs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | GitHub                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| **Ignacio Breñas Muñoz**   | **Project Manager & Tech Lead**<br>• Organización del tablero de proyecto, revisión/integración de Pull Requests y documentación técnica (`#6`, `#31`).<br>• **PR06:** Setup inicial de Angular 22 (`#1`) y pantalla Home inicial (`#2`).<br>• **PR07:** Identidad visual SVG 100 % vectorial + `DESIGN.md` + centro diagnóstico `ErrorPage` (`#23`); layout compartido `<app-navbar />` / `<app-footer />` y consolidación CSS (`#22`); panel **Nurse List** conectado a `GET /nurse/index` con imágenes de perfil (`#33`); reorganización modular de **Home** con buscador en vivo, vista previa de 10 enfermeros y borrado en 2 pasos (`#24`). | [#1](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/1), [#2](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/2), [#6](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/6), [#22](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/22), [#23](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/23), [#24](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/24), [#33](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/33), [#31](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/31)<br>(`PR #8`, `PR #9`, `PR #35`, `PR #40`, `PR #43`, `PR #50`) | [@Ignaciobrenas](https://github.com/Ignaciobrenas) |
| **Christopher Roger Tito** | **Desarrollador Frontend**<br>• Implementación de la pantalla **Login** con selector de roles, validación de campos, visibilidad de contraseña y bloqueo tras 3 intentos fallidos (`#3`).<br>• Pruebas unitarias en Vitest y evidencias gráficas de estados y responsive.                                                                                                                                                                                                                                                                                                                                                                         | [#3](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/3)<br>(`PR #10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | [@RogerTito455](https://github.com/RogerTito455)   |
| **Gorka Ramirez**          | **Desarrollador Frontend**<br>• Implementación de la pantalla **Nurse List** con listado completo de 10 enfermeros, filtros por turno y panel de inspección de perfil (`#4`).<br>• Modelo `Nurse`, dataset `MOCK_NURSES`, pruebas unitarias y capturas desktop/móvil.                                                                                                                                                                                                                                                                                                                                                                             | [#4](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/4)<br>(`PR #11`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | [@gorkarmz](https://github.com/gorkarmz)           |
| **Zehao Yin**              | **Desarrollador Frontend**<br>• Implementación de la pantalla **Nurse Search** con búsqueda por nombre, consulta inicial de 3 resultados simulados (`'An'`), chips rápidos y detalles desplegables (`#5`).<br>• Pruebas unitarias en Vitest y capturas de todos los estados de búsqueda.                                                                                                                                                                                                                                                                                                                                                          | [#5](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/5)<br>(`PR #12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | [@zyin-08](https://github.com/zyin-08)             |

---

## 2. Objetivos y Requisitos de la Práctica (PR06)

Siguiendo las directrices de la práctica **PR06 (`pr06_daw_front_end.pdf`)**, cada pantalla de la aplicación cumple los requisitos técnicos de arquitectura moderna en Angular:

1. **Componentes Standalone con HTML Propio:** cada pantalla se encapsula en su propio directorio bajo `src/app/components/` con archivos `.ts`, `.html`, `.css` y `.spec.ts` dedicados.
2. **Navegación Bidireccional (`RouterLink`):** enrutamiento SPA fluido entre `Home <-> Login`, `Home <-> Nurse List` y `Home <-> Nurse Search` mediante `<router-outlet />` y `provideRouter(routes)`.
3. **Imágenes e Iconografía Hospitalaria:** integración del emblema `nurse-logo.png` e iconos SVG vectoriales integrados en cabeceras, tarjetas y controles.
4. **Interactividad mediante `(click)`:** botones, pestañas, chips y tarjetas interactivas que modifican señales reactivas (`signal` / `computed`) y actualizan la vista en tiempo real.
5. **Control de Flujo Moderno (`@if`, `@switch`, `@for`):** renderizado declarativo con seguimiento por clave (`track`) y bloques `@else` / `@else if` en todas las plantillas.

---

## 3. Identidad Visual, Diseño y Logotipo (`DESIGN.md`)

La interfaz sigue una identidad **Clinical Mint & Nurse Pokémon 100% vectorial (`.svg`)**, combinando superficies clínicas blancas de alto contraste con nuestra mascota oficial inspirada en Chansey. Consulta la guía visual completa y el catálogo de 30 iconos e ilustraciones de error en **[`DESIGN.md`](DESIGN.md)**.

### 3.1. Logotipo Oficial y Wordmark (`public/nurse-logo.svg` & `public/nurse-logo-wordmark.svg`)

|                                                                         Emblema y Wordmark Oficial                                                                          | Significado y Uso en la Aplicación                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="public/nurse-logo.svg" alt="Emblema Nurse Simulator" width="115" /><br><br><img src="public/nurse-logo-wordmark.svg" alt="Wordmark NurseSimulator" width="260" /> | **Composición visual:**<br>• **Mascota Pokémon Enfermera (100% SVG):** emblema circular en verde pino profundo (`#114F4E`) y menta clínica (`#60D3A8`) con cofia sanitaria, cruz médica y huevo curativo.<br>• **Wordmark personalizado `NurseSimulator`:** letras redondeadas vectoriales trazadas a curvas con pulso ECG inferior, disponible en versión clara (`nurse-logo-wordmark.svg`), oscura (`nurse-logo-wordmark-dark.svg`) y vertical (`nurse-logo-stacked.svg`).<br>• **Sistema de 30 iconos + 6 escenas de error SVG:** iconografía propia en `public/icons/` y `public/illustrations/` para navegación, CRUD completo, alertas, notificaciones y páginas diagnósticas (`/error/:code`). |

### 3.2. Sistema de Diseño y Tokens CSS (`src/styles.css`)

Todos los componentes comparten variables CSS globales (`--ns-*`) definidas en [`src/styles.css`](src/styles.css) junto con la fuente `'Inter', system-ui, sans-serif`:

| Token CSS                                | Valor                 | Rol Visual en la Interfaz                                                       |
| :--------------------------------------- | :-------------------- | :------------------------------------------------------------------------------ |
| `--ns-bg`                                | `#f1faf6`             | Fondo general de la aplicación con un matiz menta hospitalario muy tenue.       |
| `--ns-surface` / `--ns-surface-elevated` | `#ffffff` / `#f5fcf9` | Superficie principal de tarjetas, formularios y estado seleccionado.            |
| `--ns-surface-muted`                     | `#e6f6ef`             | Contenedores secundarios, grupos de pestañas y bloques informativos.            |
| `--ns-mint` / `--ns-green`               | `#60d3a8` / `#147a63` | Menta oficial de la mascota, acentos laterales y etiquetas clínicas destacadas. |
| `--ns-green-strong` / `--ns-green-hover` | `#114f4e` / `#0b3736` | Verde pino profundo de marca para botones principales y estado `:hover`.        |
| `--ns-green-soft`                        | `#e3f7ef`             | Fondos de insignias activas (`Standard Duty`, `On Duty`) y chips seleccionados. |
| `--ns-amber-bg` / `--ns-amber-text`      | `#fef5dc` / `#854d0e` | Alertas e insignias de guardia, turno nocturno o bloqueo de seguridad.          |
| `--ns-danger-bg` / `--ns-danger-text`    | `#fde8e6` / `#991b1b` | Alertas de error, credenciales inválidas y acciones destructivas CRUD.          |
| `--ns-text` / `--ns-text-muted`          | `#0d2e2d` / `#3f615c` | Tipografía principal de alto contraste y textos descriptivos secundarios.       |
| `--ns-border` / `--ns-border-hover`      | `#cae4d9` / `#44b88d` | Contornos suaves de tarjetas y resaltado interactivo al pasar el cursor.        |
| `--ns-radius-lg` / `--ns-radius-md`      | `16px` / `11px`       | Geometría redondeada uniforme en tarjetas principales, inputs y botones.        |

### 3.3. Patrones de Interfaz y Responsive Design

- **Cabecera unificada:** barra superior blanca con el escudo `nurse-logo.png`, el título `Nurse Simulator`, el subtítulo contextual del módulo y una acción directa de retorno a `/home` (o indicador `Nursing Station · Active` en la pantalla principal).
- **Acento clínico lateral:** las tarjetas principales de control (turno en `Home`, filtros en `Nurse List` y buscador en `Nurse Search`) incorporan una franja vertical verde en el borde izquierdo para jerarquizar el bloque interactivo principal.
- **Iconografía SVG inline:** iconos vectoriales ligeros (`stroke-width="1.8"` / `"2"`) sin librerías externas de fuentes, garantizando nitidez en cualquier resolución.
- **Adaptabilidad móvil (`390x844`):** rejillas CSS Grid que pasan de múltiples columnas en escritorio (2 columnas en `Login`, 3 en `Home` y `Nurse List`) a una columna apilada en móvil con botones accesibles.

---

## 4. Vistas de la Aplicación

### 4.1. Home (`/home`) — Portal Principal, Buscador en Vivo y Vista Previa (`#24`)

- **Componentes:** `Home` ([`home.component.html`](src/app/components/home/home.component.html) | [`home.component.ts`](src/app/components/home/home.component.ts)), `HomeSearchBar`, `HomeNursePreview` y `HomeNurseDialog` (`<dialog>` nativo).
- **Funcionalidad:** portal central regido por `AuthService.isLoggedIn()`. Sin sesión protege el acceso mostrando una vista de invitado, alerta de autenticación y preview bloqueada `401`. Con sesión activa ofrece saludo dinámico, credencial personal con avatar, 3 KPIs en tiempo real, recorrido de 3 pasos, cuadrícula de 4 módulos (`/register`, `/nurse-search`, `/nurse-list`, `/profile`), barra superior de búsqueda en vivo (`GET /nurse/search?q=...` con debounce de 250 ms), vista previa de los primeros 10 enfermeros con `+N more -> /nurse-list` y flujo completo de inspección rápida y baja segura en 2 pasos (`DELETE /nurse/{id}`).
- **Directivas:** `@if` / `@else if` / `@else` (sesión, carga, errores, estado vacío y confirmación de borrado) y `@for` (KPIs, pasos del recorrido, módulos, resultados del popup y tarjetas de vista previa).

**Adaptabilidad Responsive (Ordenador, Tablet y Móvil — PR07 conectado a API):**

|                                     Ordenador (`1440x900`)                                     |                                  Tablet (`768x1024`)                                  |                                  Móvil (`390x844`)                                   |
| :--------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------: |
| <img src="docs/screens/home/home-api-auth-desktop.png" alt="Home API Ordenador" width="310" /> | <img src="docs/screens/home/home-api-tablet.png" alt="Home API Tablet" width="210" /> | <img src="docs/screens/home/home-api-mobile.png" alt="Home API Móvil" width="125" /> |

**Estados Interactivos (Invitado, Buscador en Vivo, Preview y Modal `<dialog>`):**

|                              Modo Invitado (`401` protegido)                               |                               Buscador en Vivo (`GET /nurse/search`)                                |                                        Preview de 10 Enfermeros                                        |                                        Confirmación de Baja (`<dialog>`)                                         |
| :----------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/home/home-api-guest-desktop.png" alt="Home invitado" width="200" /> | <img src="docs/screens/home/home-api-search-results.png" alt="Buscador en vivo Home" width="200" /> | <img src="docs/screens/home/home-api-auth-preview.png" alt="Preview 10 enfermeros Home" width="200" /> | <img src="docs/screens/home/home-api-delete-confirm.png" alt="Confirmación de borrado en 2 pasos" width="200" /> |

---

### 4.2. Login (`/login`) — Autenticación contra la API

- **Componente:** `Login` ([`login.component.html`](src/app/components/login/login.component.html) | [`login.component.ts`](src/app/components/login/login.component.ts))
- **Funcionalidad:** diseño en dos columnas con un panel informativo con degradado verde y la tarjeta de acceso. Envía nombre o email y contraseña a `POST /nurse/login` mediante `NurseService`, guarda el enfermero en `AuthService` y redirige a `/nurse-list`. Permite mostrar/ocultar la contraseña, bloquea el formulario tras 3 credenciales rechazadas (`400` / `401`) y distingue los fallos del servidor, que no consumen intentos. Enlaza a `/register` (#25).
- **Directivas:** `[(ngModel)]` (campos), `@if` (errores de campo), `@switch (status())` (credenciales, servidor, bloqueo) y `@for` (lista de funcionalidades).

**Adaptabilidad Responsive (Ordenador, Tablet y Móvil):**

|                                  Ordenador (`1440x900`)                                  |                                 Tablet (`768x1024`)                                  |                                  Móvil (`390x844`)                                  |
| :--------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------: |
| <img src="docs/screens/login/login-api-desktop.png" alt="Login Ordenador" width="310" /> | <img src="docs/screens/login/login-api-tablet.png" alt="Login Tablet" width="210" /> | <img src="docs/screens/login/login-api-mobile.png" alt="Login Móvil" width="125" /> |

**Estados Interactivos:**

|                                              Credenciales incorrectas                                               |                              Bloqueo (3 intentos fallidos)                              |                                          Servidor no disponible                                           |                                    Acceso concedido                                     |
| :-----------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: |
| <img src="docs/screens/login/login-api-invalid-credentials.png" alt="Login credenciales incorrectas" width="200" /> | <img src="docs/screens/login/login-api-locked.png" alt="Login bloqueado" width="200" /> | <img src="docs/screens/login/login-api-unavailable.png" alt="Login servidor no disponible" width="200" /> | <img src="docs/screens/login/login-api-success.png" alt="Login correcto" width="200" /> |

---

### 4.3. Nurse List (`/nurse-list`) — Panel de Gestión de Enfermeros (`#33`)

- **Componente:** `NurseList` ([`nurse-list.component.html`](src/app/components/nurse-list/nurse-list.component.html) | [`nurse-list.component.ts`](src/app/components/nurse-list/nurse-list.component.ts))
- **Funcionalidad:** conectado en tiempo real a `GET /nurse/index` mediante `NurseService.getAll()` (verificado con más de 1.000 registros en Supabase PostgreSQL). Muestra imágenes de perfil deterministas (`Nurse.profileImageUrl`) e iniciales (`Nurse.initials`) sin exponer nunca contraseñas, cabecera KPI con hora de sincronización, filtro instantáneo por nombre/email/`#ID`, ordenación (`ID ↑`, `A–Z`, `Z–A`), selector **Cards / Table**, paginación inteligente (`12 / 24 / 48` filas), inspector lateral _sticky_ con botón `Copy Email` y manejo de estados de carga, vacío y error con sanitización HTML `5xx`.
- **Directivas:** `@if` / `@else if` / `@else` (carga con skeletons, error offline, vacío, filtro sin resultados, Cards vs Table, inspector vs placeholder) y `@for` (opciones de orden, tarjetas/filas y controles de paginación).

**Adaptabilidad Responsive (Ordenador, Tablet y Móvil — PR07 conectado a API):**

|                                           Ordenador (`1440x900`)                                            |                                           Tablet (`768x1024`)                                           |                                           Móvil (`390x844`)                                            |
| :---------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-list/nurse-list-api-desktop.png" alt="Nurse List API Ordenador" width="310" /> | <img src="docs/screens/nurse-list/nurse-list-api-tablet.png" alt="Nurse List API Tablet" width="210" /> | <img src="docs/screens/nurse-list/nurse-list-api-mobile.png" alt="Nurse List API Móvil" width="125" /> |

**Estados Interactivos (Tabla, Filtro/Orden, Placeholder y Error API):**

|                                         Vista Tabla (`Table`)                                          |                                      Filtro `Garcia` + `A–Z` + `Email Copied ✓`                                       |                                          Inspector Cerrado (`@else`)                                          |                                          Error API / Offline                                          |
| :----------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-list/nurse-list-api-table-view.png" alt="Nurse List Tabla" width="200" /> | <img src="docs/screens/nurse-list/nurse-list-api-filter-sort.png" alt="Nurse List filtrado y ordenado" width="200" /> | <img src="docs/screens/nurse-list/nurse-list-api-placeholder.png" alt="Nurse List placeholder" width="200" /> | <img src="docs/screens/nurse-list/nurse-list-api-error.png" alt="Nurse List error API" width="200" /> |

---

### 4.4. Nurse Search (`/nurse-search`) — Búsqueda por Nombre

- **Componente:** `NurseSearch` ([`nurse-search.component.html`](src/app/components/nurse-search/nurse-search.component.html) | [`nurse-search.component.ts`](src/app/components/nurse-search/nurse-search.component.ts))
- **Funcionalidad:** busca por nombre parcial con `GET /nurse/search?q=` mediante `NurseService.search()`. Valida que la consulta no esté vacía, ofrece chips de búsqueda rápida (`An`, `Garcia`, `Lucia`, `Pablo`) y botón `Clear`, y cancela la petición anterior al lanzar otra. Distingue carga, sin resultados (`[]` o `404`) y error del servidor con `Retry Search`. Cada tarjeta despliega imagen de perfil, ID y email (`selectNurse()`); la contraseña nunca se muestra.
- **Directivas:** `[(ngModel)]` (consulta), `@if` / `@else if` / `@else` (validación, carga, error, sin resultados y detalles) y `@for` (chips y resultados numerados).

**Adaptabilidad Responsive (Ordenador, Tablet y Móvil):**

|                                            Ordenador (`1440x900`)                                             |                                            Tablet (`768x1024`)                                            |                                            Móvil (`390x844`)                                             |
| :-----------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-search/nurse-search-api-desktop.png" alt="Nurse Search Ordenador" width="310" /> | <img src="docs/screens/nurse-search/nurse-search-api-tablet.png" alt="Nurse Search Tablet" width="210" /> | <img src="docs/screens/nurse-search/nurse-search-api-mobile.png" alt="Nurse Search Móvil" width="125" /> |

**Estados Interactivos:**

|                                                       Consulta vacía                                                        |                                                   Cargando                                                   |                                                    Sin resultados                                                     |                                                     Servidor no disponible                                                     |
| :-------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-search/nurse-search-api-validation-error.png" alt="Nurse Search consulta vacía" width="200" /> | <img src="docs/screens/nurse-search/nurse-search-api-loading.png" alt="Nurse Search cargando" width="200" /> | <img src="docs/screens/nurse-search/nurse-search-api-no-results.png" alt="Nurse Search sin resultados" width="200" /> | <img src="docs/screens/nurse-search/nurse-search-api-unavailable.png" alt="Nurse Search servidor no disponible" width="200" /> |

### 4.5. Layout Compartido (`Navbar` / `Footer`) y Centro Diagnóstico (`ErrorPage`) (`#22`, `#23`)

- **Componentes:** `Navbar` ([`navbar.component.html`](src/app/layout/navbar/navbar.component.html)), `Footer` ([`footer.component.html`](src/app/layout/footer/footer.component.html)) y `ErrorPage` ([`error-page.component.html`](src/app/components/error-page/error-page.component.html)).
- **Funcionalidad:** cabecera global única con cambio `<picture>` responsive (`nurse-logo-wordmark-dark.svg` / `nurse-logo.svg`), navegación adaptada a `AuthService.isLoggedIn()` con menú móvil desplegable + backdrop + cierre con `Escape`, pie institucional compartido con acceso a `Diagnostics` y centro diagnóstico interactivo (`/error/404`, `/error/401`, `/error/403`, `/error/500`, `/error/offline` y fallback `**`).

|                                  Navbar Autenticado y Menú Móvil (`#22`)                                  |                          Centro Diagnóstico `/error/404` (`#23`)                          |                          Centro Diagnóstico `/error/500` (`#23`)                          |
| :-------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------: |
| <img src="docs/screens/brand-layout/layout-navbar-mobile-menu.png" alt="Menú móvil Navbar" width="145" /> | <img src="docs/screens/brand-layout/error-404-desktop.png" alt="Error 404" width="280" /> | <img src="docs/screens/brand-layout/error-500-desktop.png" alt="Error 500" width="280" /> |

---

## 5. Arquitectura y Flujo de Navegación

### 5.1. Mapa de Rutas SPA (`src/app/app.routes.ts`)

```mermaid
flowchart LR
    Root["/ (root)"] -->|redirectTo| Home["/home - Home: Portal, Buscador y Preview"]
    Home <-->|RouterLink| Register["/register - Register: Alta de personal (POST /nurse)"]
    Register <-->|RouterLink y redirección tras 201| Login["/login - Login: Acceso con la API"]
    Home <-->|RouterLink| Login
    Home <-->|RouterLink + authGuard| List["/nurse-list - NurseList: Panel de Gestión API"]
    Home <-->|RouterLink + authGuard| Search["/nurse-search - NurseSearch: Búsqueda API"]
    Home <-->|RouterLink + authGuard| Profile["/profile - Profile: Perfil y Baja"]
    Home -.->|Rutas /error/:code y **| Error["/error/:code - ErrorPage: Centro Diagnóstico"]
```

### 5.2. Arquitectura de Componentes, Layout y Servicios

```mermaid
graph TD
    App["App (app.component.html) - Navbar + main + Footer"] --> Home["Home - HomeSearchBar + HomeNursePreview + HomeNurseDialog"]
    App --> Register["Register - NurseService.create()"]
    App --> Login["Login - NurseService.login() + AuthService"]
    App --> List["NurseList - NurseService.getAll() + Inspector"]
    App --> Search["NurseSearch - NurseService.search()"]
    App --> Profile["Profile - NurseService.update()/delete()"]
    App --> Error["ErrorPage - 404 / 401 / 403 / 500 / Offline"]

    Model["models/nurse.model.ts - Clase Nurse + profileImageUrl"] --> Services["services/ - NurseService + AuthService + authGuard"]
    Services --> Home
    Services --> Login
    Services --> List
    Services --> Search
    Services --> Profile
    Styles["styles.css + public/ SVG - Tokens --ns-* e Identidad Visual"] -.-> App
```

### 5.3. Diagrama de Flujo: Autenticación y Control de Intentos (`Login`)

```mermaid
flowchart TD
    Start(["Inicio: Usuario accede a /login"]) --> FillCreds["Introducir nombre o email y contraseña"]
    FillCreds --> Submit["Pulsar 'Sign in' (ngSubmit)"]
    Submit --> Validate{"¿Campos vacíos?"}
    Validate -- "Sí" --> ShowErrors["Mostrar errores de validación (@if)"]
    ShowErrors --> FillCreds
    Validate -- "No" --> Api["NurseService.login() - POST /nurse/login"]
    Api -- "200" --> Session["AuthService.setSession()"]
    Session --> List(["Redirigir a /nurse-list"])
    Api -- "400 / 401" --> IncAttempts["Incrementar intentos fallidos (+1)"]
    IncAttempts --> CheckLock{"¿Intentos fallidos >= 3?"}
    CheckLock -- "Sí" --> Locked["Bloquear formulario hasta 'Reset form'"]
    CheckLock -- "No" --> Invalid["Mostrar credenciales incorrectas e intentos restantes"]
    Invalid --> FillCreds
    Api -- "Otro error" --> Unavailable["Mostrar servidor no disponible (sin consumir intento)"]
    Unavailable --> FillCreds
```

### 5.4. Diagrama de Flujo: Panel de Gestión conectado a la API (`Nurse List`)

```mermaid
flowchart TD
    StartList(["Inicio: Usuario autenticado accede a /nurse-list"]) --> FetchApi["NurseService.getAll() - GET /api/nurse/index"]
    FetchApi -- "Cargando" --> Skeleton["Mostrar skeleton-grid y barra progress (@if)"]
    FetchApi -- "Error 0 / 5xx" --> ErrState["Sanitizar HTML 5xx, mostrar error-offline.svg y 'Retry Connection'"]
    ErrState --> FetchApi
    FetchApi -- "200 [] vacío" --> EmptyDir["Mostrar estado vacío (@else if) y 'Reload Directory'"]
    FetchApi -- "200 con registros" --> Ready["Renderizar KPIs, avatares deterministas y primer registro en Inspector"]
    Ready --> UserAction{"Acción del Usuario"}

    UserAction -- "Escribir en Quick Filter" --> Filter["Filtrar por nombre, email o #ID"]
    UserAction -- "Cambiar orden (ID / A-Z / Z-A)" --> Sort["Recalcular filteredNurses() y volver a página 1"]
    UserAction -- "Alternar Cards / Table" --> Mode["Cambiar vista con setViewMode()"]
    UserAction -- "Cambiar página o tamaño (12/24/48)" --> Page["Recalcular paginatedNurses()"]
    UserAction -- "Pulsar tarjeta o fila" --> Inspect["Actualizar selectedNurse() e Inspector sticky"]
    Inspect -- "Copiar email / Cerrar ×" --> Ready
```

### 5.5. Diagrama de Flujo: Búsqueda contra la API (`Nurse Search`)

```mermaid
flowchart TD
    Start(["Inicio: Usuario accede a /nurse-search"]) --> Empty["Estado inicial sin consulta"]
    Empty -- "Escribir y pulsar 'Search'" --> Validate{"¿Consulta vacía?"}
    Empty -- "Pulsar chip rápido" --> Api["NurseService.search() - GET /nurse/search?q="]
    Validate -- "Sí" --> ShowError["Mostrar error de validación (@if)"]
    ShowError --> Empty
    Validate -- "No" --> Api
    Api -- "200 con resultados" --> Results["Mostrar contador y lista con @for"]
    Api -- "200 [] / 404" --> NoResults["Mostrar estado sin resultados"]
    Api -- "Otro error" --> Failed["Mostrar error y 'Retry Search'"]
    Failed -- "Retry Search" --> Api
    Results -- "Pulsar tarjeta (selectNurse)" --> Details["Expandir o contraer detalles (@if)"]
    Results -- "Clear" --> Empty
    NoResults -- "Clear search" --> Empty
```

---

## 6. Flujo de Trabajo en GitHub

El repositorio sigue un flujo controlado coordinado mediante **[Nurse Simulator´s Project (#8)](https://github.com/users/Ignaciobrenas/projects/8)** y las reglas de [`AGENTS.md`](AGENTS.md):

```mermaid
flowchart LR
    Issue["Issue (#1..#6)"] --> Branch["Rama desde staging<br>(&lt;issue&gt;-&lt;slug&gt;)"]
    Branch --> Commits["Commits<br>&lt;usuario&gt;/&lt;Tipo&gt;: descripción #issue"]
    Commits --> PR["Pull Request hacia staging<br>(Plantilla + Revisión)"]
    PR --> Staging["staging<br>(Integración Continua)"]
    Staging --> Main["main<br>(Release Estable)"]
```

- **Prefijos oficiales de commit:** `ibrenas` | `rtito` | `gramirez` | `zyin-08`
- **Ejemplo válido:** `ibrenas/Docs: redesign README matching Nurse-Simulator style #6`
- **Verificación obligatoria antes de PR:** `npm run build` y `npm test` sin errores.

### Integración Continua (GitHub Actions)

Cada `push` y Pull Request hacia `staging` o `main` ejecuta estos workflows (`.github/workflows/`, permisos `contents: read`, Node.js 24 con caché de `npm`):

| Workflow             | Archivo              | Comprobaciones                                                                |
| :------------------- | :------------------- | :---------------------------------------------------------------------------- |
| **1 - Unit Tests**   | `1-unit-tests.yml`   | `npm ci` + `npm run test:ci` (Vitest + jsdom, sin modo watch).                |
| **2 - Build**        | `2-build.yml`        | `npm ci` + `npm run build` (TypeScript estricto y budgets de `angular.json`). |
| **3 - Code Quality** | `3-code-quality.yml` | `npm ci` + `npm run format:check` (Prettier) + `tsc --noEmit` de app y specs. |
| **Protect Main**     | `protect-main.yml`   | Solo permite actualizar `main` desde `staging`.                               |

`AGENTS.md` (idéntico en ambos repositorios) y las memorias de `docs/general/*.md` quedan fuera de Prettier mediante `.prettierignore`.

**Evidencias:** `docs/ci/` (`ciGreenPR.png`, `ciLocalChecks.png`) y una carpeta por workflow (`unitTests/`, `build/`, `codeQuality/`) con la ejecución en la PR (`*GreenSteps.png`) y tras el merge en `staging` (`*GreenStaging.png`).

---

## 7. Stack Tecnológico, Instalación y Pruebas

### Stack Principal

| Tecnología         | Versión              | Uso en el Proyecto                                                               |
| :----------------- | :------------------- | :------------------------------------------------------------------------------- |
| **Angular**        | `^22.2.0`            | Componentes standalone, `@if` / `@switch` / `@for`, Signals y `@angular/router`. |
| **TypeScript**     | `~6.0.2`             | Tipado estricto (`tsconfig.json`) de componentes, modelos y mocks.               |
| **RxJS**           | `~7.8.0`             | Utilidades reactivas base del ecosistema Angular.                                |
| **Vitest + jsdom** | `^5.0.0` / `^30.0.0` | Suite de pruebas unitarias de los 16 archivos `.spec.ts` (`179/179` tests).      |
| **Prettier**       | `^3.8.1`             | Formateo consistente para TypeScript y plantillas Angular (`.prettierrc`).       |

### Instalación y Ejecución Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend.git
cd Nurse-Simulator-Frontend

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo local (http://localhost:4200/)
npm start
# o alternativamente:
npm run dev

# 4. Compilar la aplicación para producción
npm run build

# 5. Ejecutar la suite completa de tests unitarios (Vitest)
npm test -- --watch=false
```

### Ejecución Full-Stack Local (Backend Symfony + Frontend Angular)

El frontend llama a la API REST de [`Nurse-Simulator`](https://github.com/Ignaciobrenas/Nurse-Simulator) mediante `HttpClient` (`provideHttpClient()` en `src/app/app.config.ts`). La URL base vive en `src/environments/`:

| Entorno                 | Archivo                                       | `apiUrl`                | Cómo llega al backend                                                 |
| :---------------------- | :-------------------------------------------- | :---------------------- | :-------------------------------------------------------------------- |
| Desarrollo (`ng serve`) | `src/environments/environment.development.ts` | `/api`                  | Proxy del dev server (`proxy.conf.json`) a `http://127.0.0.1:8000`.   |
| Producción (`ng build`) | `src/environments/environment.ts`             | `http://localhost:8000` | Petición directa; el backend la permite con CORS (issue Backend #81). |

El proxy reescribe `/api/nurse/index` a `http://127.0.0.1:8000/nurse/index`. Se usa el prefijo `/api` (y no `/nurse`) para que rutas de Angular como `/nurse-list` o `/nurse-search` no se reenvíen al backend al recargar la página.

```bash
# Terminal 1 — Backend (repositorio Nurse-Simulator)
composer install
php -S 127.0.0.1:8000 -t public
# o: symfony server:start --no-tls --port=8000

# Terminal 2 — Frontend (este repositorio)
npm install
npm start            # http://localhost:4200

# Comprobación rápida del proxy
curl -i http://localhost:4200/api/nurse/index
```

---

## 8. Estructura del Proyecto

```text
Nurse-Simulator-Frontend/
├── .github/
│   ├── workflows/                      # CI: unit tests, build, code quality y protect-main (#29)
│   └── pull_request_template.md        # Plantilla oficial de Pull Request
├── docs/
│   ├── ci/                             # Evidencias de los workflows de CI (#29)
│   ├── general/
│   │   ├── DOCUMENTACION_ES.md         # Memoria técnica completa en español
│   │   └── DOCUMENTATION_EN.md         # Complete technical documentation in English
│   ├── pentesting/                     # Suite Python + Playwright (seguridad, E2E y carga 100k+) (#31)
│   │   ├── README.md                   # Guía reproducible y resultados verificados (11/11 PASS)
│   │   ├── run_full_qa_suite.py        # Script completo Playwright + concurrencia HTTP + estrés 101k
│   │   ├── seed_load_dataset.py        # Generador/cargador PostgreSQL COPY de 100.000 registros
│   │   ├── requirements.txt            # Dependencias Python (playwright)
│   │   └── qa_report.json              # Informe estructurado de la última ejecución real
│   ├── screens/                        # Evidencias gráficas unificadas por pantalla
│   │   ├── api-proxy/                  # Evidencias del proxy /api y HttpClient (#20)
│   │   ├── brand-layout/               # Evidencias de Navbar, Footer y ErrorPage (#22, #23)
│   │   ├── home/                       # Capturas de Home (PR06 y home-api-* de #24)
│   │   ├── login/                      # Capturas de Login (PR06 y login-api-* de #32)
│   │   ├── nurse-list/                 # Capturas de Nurse List (PR06 y nurse-list-api-* de #33)
│   │   ├── nurse-search/               # Capturas de Nurse Search (PR06 y nurse-search-api-* de #26)
│   │   ├── profile/                    # Capturas de Profile (#27)
│   │   └── register/                   # Capturas de Register (#25)
│   ├── tutorials/                      # Evidencias de ejercicios angular.dev
│   └── videos/                         # Vídeos tour de usuario y simulación de errores (#31)
│       ├── README.md                   # Índice maestro de vídeos y guía de grabación
│       ├── record_demo_videos.py       # Script Python + Playwright para grabar los 7 vídeos WebM
│       ├── user-tour/                  # Vídeo y README del flujo completo de usuario normal
│       ├── error-404/                  # Vídeo y README de Error 404 (ruta inexistente)
│       ├── error-401/                  # Vídeo y README de Error 401 y authGuard
│       ├── error-403/                  # Vídeo y README de Error 403 y bloqueo de Login
│       ├── error-500/                  # Vídeo y README de Error 500 y saneamiento HTML
│       ├── error-offline/              # Vídeo y README de Error Offline / sin conexión
│       └── error-validation-conflict/  # Vídeo y README de validaciones y 409 Conflict
├── public/
│   ├── icons/                          # 30 iconos SVG personalizados del Pokémon enfermera
│   ├── illustrations/                  # 6 ilustraciones escénicas SVG (404, 401, 403, 500, Offline, Empty)
│   ├── favicon.svg                     # Favicon vectorial oficial
│   ├── favicon.ico                     # Favicon multirresolución de respaldo
│   ├── nurse-logo.svg                  # Emblema oficial SVG de Nurse Simulator
│   ├── nurse-logo-wordmark.svg         # Wordmark horizontal con letras NurseSimulator
│   ├── nurse-logo-wordmark-dark.svg    # Wordmark horizontal para fondos oscuros
│   ├── nurse-logo-stacked.svg          # Lockup vertical oficial
│   ├── nurse-list.svg                  # Ilustración SVG del directorio de enfermería
│   ├── nurse-silhouette.svg            # Avatar SVG de ficha de enfermero/a
│   └── user-avatar.svg                 # Avatar SVG de acceso en Login
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── error-page/             # Páginas diagnósticas 404/401/403/500/Offline (#23)
│   │   │   ├── home/                   # Home + home-search-bar + home-nurse-preview + home-nurse-dialog (#24)
│   │   │   ├── login/                  # Pantalla Login conectada a API (#32)
│   │   │   ├── nurse-list/             # Panel de Gestión Nurse List conectado a API (#33)
│   │   │   ├── nurse-search/           # Pantalla Nurse Search conectada a API (#26)
│   │   │   ├── profile/                # Pantalla Profile: ver, editar y eliminar cuenta (#27)
│   │   │   └── register/               # Pantalla Register con POST /nurse (#25)
│   │   ├── guards/
│   │   │   └── auth.guard.ts           # Protección de rutas autenticadas (#21)
│   │   ├── layout/
│   │   │   ├── footer/                 # Pie de página compartido (#22)
│   │   │   └── navbar/                 # Barra de navegación compartida responsive (#22)
│   │   ├── models/
│   │   │   └── nurse.model.ts          # Clase Nurse + avatares deterministas (#19, #33)
│   │   ├── services/
│   │   │   ├── auth.service.ts         # Estado de sesión en signals + sessionStorage (#21)
│   │   │   └── nurse.service.ts        # Cliente REST centralizado hacia Symfony (#21)
│   │   ├── app.component.css
│   │   ├── app.component.html          # Shell raíz con <router-outlet />
│   │   ├── app.component.spec.ts
│   │   ├── app.component.ts
│   │   ├── app.config.spec.ts
│   │   ├── app.config.ts               # provideRouter(routes) y provideHttpClient() (#20)
│   │   └── app.routes.ts               # Definición de rutas de la aplicación
│   ├── environments/
│   │   ├── environment.ts              # apiUrl de producción (#20)
│   │   └── environment.development.ts  # apiUrl /api para ng serve con proxy (#20)
│   ├── index.html                      # HTML raíz con título y favicon.svg
│   ├── main.ts
│   └── styles.css                      # Tokens globales --ns-* y utilidades de marca
├── AGENTS.md                           # Normas compartidas del ecosistema Nurse Simulator
├── DESIGN.md                           # Guía oficial de identidad visual y sistema SVG
├── angular.json
├── package.json
├── proxy.conf.json                     # Proxy /api -> Symfony 127.0.0.1:8000 (#20)
└── README.md
```

---

<div align="center">
  <sub>Desarrollado por el equipo DAW 2 (Ignacio Breñas, Christopher Roger Tito, Gorka Ramirez, Zehao Yin) • STUCOM Pelai (Barcelona) • Curso 2026/27</sub>
</div>
