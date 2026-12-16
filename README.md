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

[Documentación Completa (ES)](docs/general/DOCUMENTACION_ES.md) • [Full Documentation (EN)](docs/general/DOCUMENTATION_EN.md) • [Sistema de Diseño (DESIGN.md)](DESIGN.md) • [Guía de Agentes (AGENTS.md)](AGENTS.md) • [API Backend (Nurse-Simulator)](https://github.com/Ignaciobrenas/Nurse-Simulator)

---

</div>

## 1. Sobre el Proyecto

**Nurse Simulator — Frontend** es la aplicación web cliente desarrollada con **Angular 22** y **TypeScript** para gestionar, autenticar y consultar visualmente el personal de enfermería del complejo hospitalario **Nurse Simulator**.

Este repositorio corresponde a la fase **PR06 (Introducció al Front-End)** del **Proyecto Intermodular (M0616)** en **2º DAW** (**STUCOM Pelai, Barcelona**, curso **2026/2027**). En esta entrega todas las vistas operan sobre datos simulados locales (`DEMO_ACCOUNTS` y `MOCK_NURSES`) sin conexión directa al backend, respetando los contratos de la API REST de [Nurse-Simulator](https://github.com/Ignaciobrenas/Nurse-Simulator) (como los campos `username` y `password` de `POST /nurse/login`) para facilitar la integración posterior.

### Equipo de Desarrollo y Roles (Grupo PR06)

| Miembro                    | Rol y Responsabilidades                                                                                                                                                                                                                                                                                                                                                                                                                    | Issues / PRs                                                                                                                                                                                                                                       | GitHub                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| **Ignacio Breñas Muñoz**   | **Project Manager & Tech Lead**<br>• Organización del tablero de proyecto, creación de ramas y revisión/integración de Pull Requests.<br>• Setup inicial de Angular 22, `<router-outlet />` base, tokens visuales (`--ns-*`) y logotipo hospitalario (`#1`).<br>• Desarrollo de la pantalla **Home** con selector de turnos y tarjetas de módulos (`#2`).<br>• Coordinación de la documentación técnica bilingüe y plantilla de PR (`#6`). | [#1](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/1), [#2](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/2), [#6](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/6)<br>(`PR #8`, `PR #9`) | [@Ignaciobrenas](https://github.com/Ignaciobrenas) |
| **Christopher Roger Tito** | **Desarrollador Frontend**<br>• Implementación de la pantalla **Login** con selector de roles, validación de campos, visibilidad de contraseña y bloqueo tras 3 intentos fallidos (`#3`).<br>• Pruebas unitarias en Vitest y evidencias gráficas de estados y responsive.                                                                                                                                                                  | [#3](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/3)<br>(`PR #10`)                                                                                                                                                             | [@RogerTito455](https://github.com/RogerTito455)   |
| **Gorka Ramirez**          | **Desarrollador Frontend**<br>• Implementación de la pantalla **Nurse List** con listado completo de 10 enfermeros, filtros por turno y panel de inspección de perfil (`#4`).<br>• Modelo `Nurse`, dataset `MOCK_NURSES`, pruebas unitarias y capturas desktop/móvil.                                                                                                                                                                      | [#4](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/4)<br>(`PR #11`)                                                                                                                                                             | [@gorkarmz](https://github.com/gorkarmz)           |
| **Zehao Yin**              | **Desarrollador Frontend**<br>• Implementación de la pantalla **Nurse Search** con búsqueda por nombre, consulta inicial de 3 resultados simulados (`'An'`), chips rápidos y detalles desplegables (`#5`).<br>• Pruebas unitarias en Vitest y capturas de todos los estados de búsqueda.                                                                                                                                                   | [#5](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/5)<br>(`PR #12`)                                                                                                                                                             | [@zyin-08](https://github.com/zyin-08)             |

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

### 4.1. Home (`/home`) — Portal Principal y Selector de Turno

- **Componente:** `Home` ([`home.component.html`](src/app/components/home/home.component.html) | [`home.component.ts`](src/app/components/home/home.component.ts))
- **Funcionalidad:** presenta el turno activo de planta (`Morning`, `Afternoon`, `Night`) con actualización dinámica del horario e insignia (`Standard Duty` / `On-Call Guard`) mediante `selectShift()` y `cycleShift()`, además de las 4 tarjetas de navegación hacia `/register`, `/login`, `/nurse-list` y `/nurse-search`.
- **Directivas:** `@switch (activeShift())`, `@for (shift of shifts; track shift)` y `@for (screen of screens; track screen.route)`.

**Adaptabilidad Responsive (Ordenador, Tablet y Móvil):**

|                              Ordenador (`1440x900`)                               |                              Tablet (`768x1024`)                              |                              Móvil (`390x844`)                               |
| :-------------------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :--------------------------------------------------------------------------: |
| <img src="docs/screens/home/home-desktop.png" alt="Home Ordenador" width="310" /> | <img src="docs/screens/home/home-tablet.png" alt="Home Tablet" width="210" /> | <img src="docs/screens/home/home-mobile.png" alt="Home Móvil" width="125" /> |

**Estados Interactivos:**

|                            Turno Mañana (`Morning Shift`)                             |               Turno Noche (`(click)` -> `Night Shift` + `@switch`)                |
| :-----------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------: |
| <img src="docs/screens/home/home-morning.png" alt="Home Morning Shift" width="330" /> | <img src="docs/screens/home/home-night.png" alt="Home Night Shift" width="330" /> |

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

### 4.3. Nurse List (`/nurse-list`) — Directorio de Enfermeros Registrados

- **Componente:** `NurseList` ([`nurse-list.component.html`](src/app/components/nurse-list/nurse-list.component.html) | [`nurse-list.component.ts`](src/app/components/nurse-list/nurse-list.component.ts))
- **Funcionalidad:** muestra el catálogo de 10 enfermeros simulados (`MOCK_NURSES`), contadores en tiempo real (`10 of 10 Staff`, `7 On Duty`), filtros por turno (`All`, `Morning`, `Afternoon`, `Night`) y botón `Cycle Filter`. Al hacer clic en cualquier tarjeta (`selectNurse()`), actualiza el panel superior de inspección con correo, teléfono, planta y experiencia; el botón `×` (`clearSelection()`) muestra un placeholder `@else`.
- **Directivas:** `@if` / `@else` (detalle vs placeholder y cuadrícula vs estado vacío), `@switch` (descripción del filtro y estado del enfermero) y `@for` (pestañas y tarjetas).

**Adaptabilidad Responsive (Ordenador, Tablet y Móvil):**

|                                       Ordenador (`1440x900`)                                        |                                       Tablet (`768x1024`)                                       |                                       Móvil (`390x844`)                                        |
| :-------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-list/nurse-list-desktop.png" alt="Nurse List Ordenador" width="310" /> | <img src="docs/screens/nurse-list/nurse-list-tablet.png" alt="Nurse List Tablet" width="210" /> | <img src="docs/screens/nurse-list/nurse-list-mobile.png" alt="Nurse List Móvil" width="125" /> |

**Estados Interactivos:**

|                                      Catálogo Completo (`All`)                                       |                                        Filtro Nocturno (`Night Shift`)                                         |                                       Enfermero Seleccionado (`Lucia`)                                       |
| :--------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-list/02_nurse_list_default_all.png" alt="Nurse List All" width="240" /> | <img src="docs/screens/nurse-list/05_nurse_list_filter_night.png" alt="Nurse List Night Filter" width="240" /> | <img src="docs/screens/nurse-list/06_nurse_list_nurse_selected.png" alt="Nurse List Selected" width="240" /> |

---

### 4.4. Nurse Search (`/nurse-search`) — Búsqueda por Nombre

- **Componente:** `NurseSearch` ([`nurse-search.component.html`](src/app/components/nurse-search/nurse-search.component.html) | [`nurse-search.component.ts`](src/app/components/nurse-search/nurse-search.component.ts))
- **Funcionalidad:** buscador reactivo por nombre sobre `MOCK_NURSES` con consulta inicial por defecto `'An'` que devuelve **3 resultados simulados** (`Ana`, `Antonio Garcia`, `Manuel Garcia`), chips de búsqueda rápida (`An`, `Garcia`, `Lucia`, `Pablo`), botón `Clear`, estado sin resultados con botón de recuperación (`Show sample results`) y detalles desplegables al pulsar cualquier tarjeta (`selectNurse()`).
- **Directivas:** `@if` / `@else if` / `@else` (resumen, estado vacío, sin resultados, lista y detalles expandibles), `@switch (nurse.status)` y `@for` (chips y resultados numerados).

**Adaptabilidad Responsive (Ordenador, Tablet y Móvil):**

|                                          Ordenador (`1440x900`)                                           |                                          Tablet (`768x1024`)                                          |                                          Móvil (`390x844`)                                           |
| :-------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-search/nurse-search-desktop.png" alt="Nurse Search Ordenador" width="310" /> | <img src="docs/screens/nurse-search/nurse-search-tablet.png" alt="Nurse Search Tablet" width="210" /> | <img src="docs/screens/nurse-search/nurse-search-mobile.png" alt="Nurse Search Móvil" width="125" /> |

**Estados Interactivos:**

|                                    Consulta Inicial (`"An"`)                                     |                                 Detalle Desplegado (`Antonio Garcia`)                                  |                                     Sin Coincidencias (`"Pablo"`)                                     |
| :----------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-search/searchDefault.png" alt="Nurse Search Default" width="240" /> | <img src="docs/screens/nurse-search/searchResultDetails.png" alt="Nurse Search Details" width="240" /> | <img src="docs/screens/nurse-search/searchNoResults.png" alt="Nurse Search No Results" width="240" /> |

---

## 5. Arquitectura y Flujo de Navegación

### 5.1. Mapa de Rutas SPA (`src/app/app.routes.ts`)

```mermaid
flowchart LR
    Root["/ (root) & ** (fallback)"] -->|redirectTo| Home["/home - Home: Portal y Selector de Turno"]
    Home -->|RouterLink| Register["/register - Register: Alta de personal con POST /nurse"]
    Register <-->|RouterLink y redirección tras 201| Login["/login - Login: Acceso con la API"]
    Home <-->|RouterLink| Login
    Home <-->|RouterLink| List["/nurse-list - NurseList: Directorio de Enfermeros"]
    Home <-->|RouterLink| Search["/nurse-search - NurseSearch: Búsqueda por Nombre"]
```

### 5.2. Arquitectura de Componentes y Datos Simulados

```mermaid
graph TD
    App["App (app.component.html) - router-outlet"] --> Home["Home - WardShift signals"]
    App --> Login["Login - NurseService.login() + AuthService"]
    App --> List["NurseList - FilterShift + selectedNurse signals"]
    App --> Search["NurseSearch - DEFAULT_QUERY ('An') + results computed"]

    Model["models/nurse.model.ts - Nurse | ShiftType | NurseStatus"] --> Mock["mocks/nurses.mock.ts - MOCK_NURSES (10 registros)"]
    Mock --> List
    Mock --> Search
    Styles["styles.css + public/nurse-logo.png - Tokens --ns-* e Identidad Visual"] -.-> App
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

### 5.4. Diagrama de Flujo: Directorio y Filtrado por Turno (`Nurse List`)

```mermaid
flowchart TD
    StartList(["Inicio: Usuario accede a /nurse-list"]) --> LoadData["Cargar MOCK_NURSES (10 registros) y métricas"]
    LoadData --> DefaultView["Filtro activo: 'All' / Panel superior: placeholder (@else)"]
    DefaultView --> UserAction{"Acción del Usuario"}

    UserAction -- "Pulsar pestaña de turno" --> ApplyFilter["selectFilter(shift): Actualizar activeFilter signal"]
    UserAction -- "Pulsar botón 'Cycle Filter'" --> CycleFilter["cycleFilter(): Avanzar al siguiente turno cíclicamente"]

    ApplyFilter --> EvalSwitch["Evaluar @switch (activeFilter) y filtrar personal"]
    CycleFilter --> EvalSwitch

    EvalSwitch --> CheckCount{"¿filteredNurses().length > 0?"}
    CheckCount -- "No" --> EmptyState["Mostrar estado vacío (@else) y botón 'Reset Filter'"]
    CheckCount -- "Sí" --> RenderGrid["Renderizar cuadrícula con @for e insignias de turno"]

    UserAction -- "Pulsar tarjeta de enfermero" --> SelectNurse["selectNurse(nurse): Asignar selectedNurse signal"]
    SelectNurse --> ShowDetail["Renderizar panel de inspección (@if) con ficha completa"]
    ShowDetail --> ClearNurse["Pulsar botón '×' (clearSelection)"]
    ClearNurse --> DefaultView
```

### 5.5. Diagrama de Flujo: Búsqueda Reactiva y Chips Dinámicos (`Nurse Search`)

```mermaid
flowchart TD
    StartSearch(["Inicio: Usuario accede a /nurse-search"]) --> InitDefault["Cargar consulta por defecto searchTerm = 'An'"]
    InitDefault --> ExecSearch["Ejecutar filtro reactivo sobre MOCK_NURSES"]
    ExecSearch --> ResultsDef["Obtener 3 resultados: Ana, Antonio Garcia, Manuel Garcia"]
    ResultsDef --> UserSearchAction{"Acción del Usuario"}

    UserSearchAction -- "Escribir en caja de búsqueda" --> OnInput["onSearchChange(term)"]
    UserSearchAction -- "Pulsar chip rápido ('An', 'Garcia', 'Lucia', 'Pablo')" --> ApplyChip["applySuggestion(query)"]
    UserSearchAction -- "Pulsar botón 'Clear'" --> ClearInput["clearSearch(): searchTerm = ''"]

    OnInput --> EvalQuery{"Evaluar searchTerm()"}
    ApplyChip --> EvalQuery
    ClearInput --> EvalQuery

    EvalQuery -- "searchTerm está vacío" --> PromptState["Mostrar sugerencia inicial (@if !searchTerm)"]
    EvalQuery -- "searchTerm tiene valor" --> FilterMocks["Filtrar MOCK_NURSES por nombre (case-insensitive)"]

    FilterMocks --> CheckResults{"¿Coincidencias encontradas?"}
    CheckResults -- "0 coincidencias" --> NoResultsState["Mostrar estado sin resultados (@else if) y botón 'Show sample results'"]
    NoResultsState -- "Pulsar 'Show sample results'" --> InitDefault

    CheckResults -- ">= 1 coincidencias" --> RenderResults["Mostrar contador de resultados y lista con @for"]
    RenderResults --> ClickResult["Pulsar tarjeta de enfermero (selectNurse)"]
    ClickResult --> ToggleAccordion["Expandir/contraer acordeón de detalles completos (@if)"]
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
| **Vitest + jsdom** | `^5.0.0` / `^30.0.0` | Suite de pruebas unitarias de los 5 archivos `.spec.ts` (`28/28` tests).         |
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
│   ├── screens/                        # Evidencias gráficas unificadas por pantalla
│   │   ├── api-proxy/                  # Evidencias del proxy /api y HttpClient (#20)
│   │   ├── home/                       # Capturas de Home (3 PNGs)
│   │   ├── login/                      # Capturas de Login (PR06 y login-api-* de #32)
│   │   ├── nurse-list/                 # Capturas de Nurse List (13 PNGs)
│   │   └── nurse-search/               # Capturas de Nurse Search (6 PNGs)
│   └── tutorials/                      # Evidencias de ejercicios angular.dev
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
│   │   │   ├── home/                   # Pantalla Home (#2)
│   │   │   ├── login/                  # Pantalla Login (#3)
│   │   │   ├── nurse-list/             # Pantalla Nurse List (#4)
│   │   │   └── nurse-search/           # Pantalla Nurse Search (#5)
│   │   ├── mocks/
│   │   │   └── nurses.mock.ts          # Dataset simulado MOCK_NURSES
│   │   ├── models/
│   │   │   └── nurse.model.ts          # Clase Nurse alineada con Backend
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
