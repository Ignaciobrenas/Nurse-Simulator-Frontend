# Nurse Simulator Frontend — Documentación Técnica (PR06)

> **M0616 - Proyecto Intermodular | DAW 2 (Curso 2026/2027)**  
> **Centro:** STUCOM Pelai (Barcelona)  
> **Práctica:** PR06 — Introducció al Front-End (Angular & TypeScript)  
> **Autores:** Ignacio Breñas Muñoz, Christopher Roger Tito Farez, Gorka Ramirez, Zehao Yin  
> **Repositorio:** [https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend)

---

## 1. Resumen del Proyecto y Equipo

**Nurse Simulator Frontend** es la aplicación web cliente desarrollada con **Angular** y **TypeScript** para gestionar y visualizar las pantallas principales del sistema hospitalario **Nurse Simulator**.

De acuerdo con el enunciado de la práctica **PR06 (`pr06_daw_front_end.pdf`)**, en esta fase el objetivo es construir las interfaces de cada pantalla mediante componentes independientes con su propio archivo `.html`, implementar la navegación bidireccional entre ellas y aplicar el control de flujo moderno de Angular (`@if` / `@switch` y `@for`) junto con eventos `(click)` e iconografía, **sin conexión al backend**.

### Equipo de Desarrollo y Reparto de Pantallas

| Miembro | GitHub | Prefijo | Responsabilidad en PR06 | Issue |
| :--- | :--- | :--- | :--- | :--- |
| **Ignacio Breñas Muñoz** | `@Ignaciobrenas` | `ibrenas` | Setup inicial de Angular y enrutamiento base + Pantalla **Home** | [#1](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/1), [#2](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/2) |
| **Christopher Roger Tito Farez** | `@RogerTito455` | `rtito` | Pantalla de validación **Login** | [#3](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/3) |
| **Gorka Ramirez** | `@gorkarmz` | `gramirez` | Pantalla de listado de enfermeros registrados (**Nurse List**) | [#4](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/4) |
| **Zehao Yin** | `@zyin-08` | `zyin-08` | Pantalla de búsqueda por nombre con 3 resultados (**Nurse Search**) | [#5](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/5) |
| **Todo el equipo** | — | — | Documentación técnica conjunta y revisión presencial | [#6](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/6) |

---

## 2. Stack Tecnológico y Convenciones

- **Framework:** Angular `^22.2.0` (componentes standalone, control de flujo `@if` / `@switch` / `@for`, `RouterOutlet`, `RouterLink`)
- **Lenguaje:** TypeScript `~6.0.2` (modo estricto en `tsconfig.json`)
- **Testing:** Vitest `^5.0.0` (`ng test`) con `jsdom` `^30.0.0`
- **Formato y estilo:** Prettier `^3.8.1` (`.prettierrc`: `singleQuote: true`, `printWidth: 100`, parser `angular` para `*.html`) y `.editorconfig` (2 espacios, UTF-8)

---

## 3. Flujo de Trabajo Git y Tablero de Proyecto

Todo el desarrollo sigue el flujo **Issue -> Rama enlazada -> Pull Request -> `staging` -> `main`**, coordinado desde [Nurse Simulator´s Project (#8)](https://github.com/users/Ignaciobrenas/projects/8):

1. Cada issue cuenta con su rama específica (`<numero-issue>-<slug-descriptivo>`) nacida desde `staging`.
2. Los commits siguen la convención `<usuario>/<Tipo>: <descripción en inglés> #<issue>`.
3. Cada cambio entra en `staging` mediante Pull Request revisada y enlazada al issue y su rama en GitHub.

---

## 4. Ejercicios del Tutorial Oficial de Angular (Entregable 1.a)

Siguiendo las pautas del enunciado (`angular.dev/tutorials` -> *Learn Angular*), se completan los 10 ejercicios marcados en amarillo para asentar las bases aplicadas después al proyecto local:

| # | Ejercicio (`angular.dev/tutorials`) | Concepto principal aplicado en Nurse Simulator | Estado |
| :-: | :--- | :--- | :---: |
| 1 | *Anatomy of a Component* | Decorador `@Component`, `selector`, `templateUrl`, `styleUrl` | [ ] |
| 2 | *Updating the component* | Estado reactivo en la clase del componente e interpolación `{{ }}` | [ ] |
| 3 | *Component composition* | Composición de vistas mediante componentes standalone | [ ] |
| 4 | *Control flow in components - `@if`* | Renderizado condicional declarativo en plantilla `.html` | [ ] |
| 5 | *Control flow - `@for`* | Iteración de colecciones con `track` | [ ] |
| 6 | *Property Binding* | Enlace dinámico de atributos y clases (`[routerLink]`, `[class.*]`) | [ ] |
| 7 | *Event handling* | Manejo de eventos de usuario `(click)` modificando valores visibles | [ ] |
| 8 | *Enabling routing* | Configuración de `provideRouter(routes)` en `app.config.ts` y `<router-outlet />` | [ ] |
| 9 | *Define a route* | Definición de rutas en `src/app/app.routes.ts` | [ ] |
| 10 | *Link to a route with `RouterLink`* | Navegación SPA entre pantallas sin recargar la página | [ ] |

> *Las capturas o evidencias individuales de los ejercicios del tutorial pueden guardarse en [`docs/tutorials/`](../tutorials/).*

---

## 5. Desarrollo Individual y Resultado Final (Entregable 1.b)

### 5.1. Setup Inicial de Angular y Enrutamiento Base — Ignacio Breñas (`#1`)
- **Rama:** `1-initial-angular-setup-base-layout-and-navbar-with-routeroutlet`
- **Pull Request:** [PR #8](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/8) (`MERGED` en `staging`)
- **Implementación:**
  - Inicialización del proyecto Angular 22 con TypeScript y configuración base (`angular.json`, `package.json`, `tsconfig.json`, `.prettierrc`, `.editorconfig`).
  - Limpieza de la plantilla de bienvenida por defecto en `src/app/app.component.html`, dejando el contenedor raíz `<main class="app-shell"><router-outlet /></main>`.
  - Configuración de `provideRouter(routes)` en `src/app/app.config.ts`, base `export const routes: Routes = []` en `src/app/app.routes.ts` y título `Nurse Simulator` en `src/index.html`.
  - Actualización de `src/app/app.component.spec.ts` para verificar la creación de `App` y el renderizado de `<router-outlet>` (2/2 tests superados).

### 5.2. Pantalla Inicial (`Home`) — Ignacio Breñas (`#2`)
- **Rama:** `2-develop-home-screen-component`
- **Pull Request:** [PR #9](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/9) (`MERGED` en `staging`)
- **Archivos principales:** `src/app/components/home/` (`home.component.ts`, `home.component.html`, `home.component.css`, `home.component.spec.ts`), `public/nurse-logo.png`, `src/styles.css`, `src/app/app.routes.ts`.
- **Implementación y cumplimiento de pautas PR06:**
  - **HTML propio:** plantilla dedicada en `src/app/components/home/home.component.html` con paleta hospitalaria en blanco y verde clínico (`--ns-*` en `src/styles.css`).
  - **Imagen e iconos:** logotipo hospitalario `<img src="nurse-logo.png">` e iconos SVG por módulo.
  - **Interacción `(click)`:** selector de turno de planta (`Morning`, `Afternoon`, `Night`) con botones `selectShift(shift)` y botón `Switch Shift` (`cycleShift()`), actualizando en tiempo real el turno activo y su horario visible.
  - **Control de flujo (`@switch` y `@for`):** `@switch (activeShift())` para mostrar el detalle horario de cada turno; `@for (shift of shifts; track shift)` para los botones de turno; `@for (screen of screens; track screen.route)` para las tarjetas de navegación.
  - **Navegación (`RouterLink`):** enlaces directos hacia `/login`, `/nurse-list` y `/nurse-search`, con redirección base `'' -> /home` en `src/app/app.routes.ts`.
  - **Verificación:** compilación `ng build` sin errores ni advertencias y `ng test` con 5/5 tests superados (2 en `app.component.spec.ts` y 3 en `home.component.spec.ts`).
- **Evidencias:** capturas en [`docs/screens/home/`](../screens/home/):
  - [`home-desktop.png`](../screens/home/home-desktop.png) — Vista en ordenador (`1440x900`) con logotipo, selección de turno y módulos de acceso directo.
  - [`home-tablet.png`](../screens/home/home-tablet.png) — Vista responsive en tablet (`768x1024`).
  - [`home-mobile.png`](../screens/home/home-mobile.png) — Vista responsive en móvil (`390x844`).
  - [`home-morning.png`](../screens/home/home-morning.png) — Vista inicial con el logotipo hospitalario, el turno `Morning Shift` y las 3 tarjetas de navegación.
  - [`home-night.png`](../screens/home/home-night.png) — Estado tras pulsar el selector de turno (`(click)` -> `Night Shift` y etiqueta `On-Call Guard` mediante `@switch`).

### 5.3. Pantalla de Validación de Login (`Login`) — Christopher Roger Tito (`#3`)
- **Rama:** `3-develop-login-component-with-validation-and-role-switcher`
- **Pull Request:** [PR #10](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/10) (`MERGED` en `staging`)
- **Archivos principales:** `src/app/components/login/` (`login.component.ts`, `login.component.html`, `login.component.css`, `login.component.spec.ts`) y `src/app/app.routes.ts`.
- **Implementación y cumplimiento de pautas PR06:**
  - **HTML propio:** componente standalone generado con `ng generate component components/login`, con plantilla dedicada `login.component.html` y estilos encapsulados que reutilizan los tokens `--ns-*` de `src/styles.css`. El diseño tiene dos columnas: un panel informativo con degradado verde y la tarjeta del formulario (una sola columna en móvil).
  - **Validación simulada (sin backend):** tres cuentas de prueba (una por rol) definidas en `DEMO_ACCOUNTS`. Los campos `username` y `password` siguen el contrato del endpoint `POST /nurse/login` del backend, para facilitar la conexión real en una fase posterior.
    - Usuario obligatorio, mínimo 3 caracteres y solo letras, números, `.` y `_`.
    - Contraseña obligatoria y de mínimo 6 caracteres.
    - Las credenciales solo se aceptan si coinciden con el rol seleccionado.
    - Tras 3 intentos fallidos el formulario se bloquea hasta pulsar `Reset form`.
  - **Imagen e iconos:** logotipo hospitalario `<img src="nurse-logo.png">` en la barra superior y en el panel lateral, e iconos SVG (flecha de retorno, checks de la lista y escudo de acceso concedido).
  - **Interacción `(click)`:**
    - `selectRole(role.id)` cambia el rol activo y actualiza el título visible `Sign in as …` y la descripción del rol.
    - `togglePassword()` muestra u oculta la contraseña y cambia el texto del botón (`Show` / `Hide`).
    - `fillDemoAccount()` rellena el formulario con la cuenta de prueba del rol.
    - `submit()` actualiza el contador de intentos restantes o muestra el panel de bienvenida.
    - `resetForm()` (`Sign out` / `Reset form`) devuelve la vista a su estado inicial.
  - **Control de flujo (`@if`, `@switch` y `@for`):**
    - `@if` para los errores de cada campo, las alertas de credenciales incorrectas y de bloqueo, y el panel de bienvenida (`@if (status() === 'success' && loggedUser(); as user)` con su bloque `@else`).
    - `@switch (selectedRole())` para la descripción de cada rol.
    - `@for (role of roles; track role.id)` para el selector de roles y `@for (feature of features; track feature.title)` para la lista de ventajas del panel lateral.
  - **Navegación (`RouterLink`):** ruta `{ path: 'login', component: Login }` registrada en `src/app/app.routes.ts`. `Home -> Login` mediante la tarjeta *Nurse Login* de la Home y `Login -> Home` mediante `Back to Home` (barra superior) y `Go to Home` (panel de bienvenida).
  - **Verificación:**
    - `ng build` sin errores ni advertencias (CSS del componente dentro del presupuesto de 4 kB).
    - `ng test` con 14/14 tests superados en 3 archivos, de los cuales 9 son nuevos en `login.component.spec.ts`: renderizado, navegación, cambio de rol, validación, mostrar/ocultar contraseña, credenciales incorrectas, bloqueo, rol incorrecto y login/logout.
    - Navegación `Home -> Login -> Home` comprobada en Chrome sin errores en consola.
- **Evidencias:** capturas en [`docs/screens/login/`](../screens/login/):
  - [`login-desktop.png`](../screens/login/login-desktop.png) — Vista en ordenador (`1440x900`) con panel lateral informativo y formulario de autenticación.
  - [`login-tablet.png`](../screens/login/login-tablet.png) — Vista responsive en tablet (`768x1024`).
  - [`login-mobile.png`](../screens/login/login-mobile.png) — Vista responsive en móvil (`390x844`) con distribución adaptada a una columna.
  - [`login-home-link.png`](../screens/login/login-home-link.png) — Tarjeta *Nurse Login* de la Home que navega a `/login`.
  - [`login-default.png`](../screens/login/login-default.png) — Vista inicial con el logotipo, el selector de roles (`@for`) y el formulario.
  - [`login-role-switch.png`](../screens/login/login-role-switch.png) — Tras pulsar `Head Nurse` (`(click)` -> `Sign in as Head Nurse` y descripción mediante `@switch`).
  - [`login-validation-errors.png`](../screens/login/login-validation-errors.png) — Envío con campos vacíos: errores de validación por campo (`@if`).
  - [`login-invalid-credentials.png`](../screens/login/login-invalid-credentials.png) — Credenciales incorrectas con intentos restantes y contraseña visible (`Hide`).
  - [`login-locked.png`](../screens/login/login-locked.png) — Formulario bloqueado tras 3 intentos fallidos.
  - [`login-success.png`](../screens/login/login-success.png) — Acceso concedido como `Supervisor` con el panel de bienvenida y el enlace `Go to Home`.

### 5.4. Pantalla de Enfermeros Registrados (`Nurse List`) — Gorka Ramirez (`#4`)
- **Rama:** `4-develop-registered-nurses-list-screen-component`
- **Pull Request:** [PR #11](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/11) (`MERGED` en `staging`)
- **Archivos principales:** `src/app/components/nurse-list/` (`nurse-list.component.ts`, `nurse-list.component.html`, `nurse-list.component.css`, `nurse-list.component.spec.ts`), `src/app/models/nurse.model.ts`, `src/app/mocks/nurses.mock.ts` y `src/app/app.routes.ts`.
- **Implementación y cumplimiento de pautas PR06:**
  - **HTML propio:** componente standalone `NurseList` con plantilla dedicada `src/app/components/nurse-list/nurse-list.component.html` y estilos encapsulados que reutilizan la paleta hospitalaria (`--ns-*` en `src/styles.css`).
  - **Datos simulados (sin backend):** modelo `Nurse` (`src/app/models/nurse.model.ts`) y listado estático `MOCK_NURSES` con 10 enfermeros (`src/app/mocks/nurses.mock.ts`), mostrando contadores globales (`filteredNurses().length` de `totalCount()` y `onDutyCount()`).
  - **Imagen e iconos:** logotipo hospitalario `<img src="nurse-logo.png">` en la cabecera e iconos SVG para retorno a Home, avatar de enfermero, ubicación de planta (`roomOrWard`), cierre del detalle y estado vacío/placeholder.
  - **Interacción `(click)`:**
    - `selectFilter(shift)` (`All`, `Morning`, `Afternoon`, `Night`) y botón `Cycle Filter` (`cycleFilter()`) para filtrar el personal por turno y actualizar el título y contador visibles.
    - `selectNurse(nurse)` al pulsar cualquier tarjeta del directorio para mostrar su ficha completa en el panel superior (`inspection-card`).
    - `clearSelection()` (botón `×`) para cerrar el panel de detalle y mostrar el placeholder informativo.
    - `selectFilter('All')` (`Reset Filter`) en el estado vacío cuando no hay coincidencias.
  - **Control de flujo (`@if`, `@switch` y `@for`):**
    - `@if (selectedNurse(); as nurse)` con `@else` para alternar entre el panel de inspección y el placeholder (`nurse-placeholder`).
    - `@if (filteredNurses().length > 0)` con `@else` para renderizar la cuadrícula de tarjetas o el estado vacío.
    - `@switch (activeFilter())` para el texto descriptivo del turno filtrado y `@switch (nurse.status)` para las insignias de estado (`On Duty`, `On Call`, `Off Duty`) en detalle y tarjetas.
    - `@for (shift of filterShifts; track shift)` para las pestañas de filtro y `@for (nurse of filteredNurses(); track nurse.id)` para las tarjetas del directorio.
  - **Navegación (`RouterLink`):** ruta `{ path: 'nurse-list', component: NurseList }` registrada en `src/app/app.routes.ts`. Acceso `Home -> Nurse List` desde la tarjeta *Registered Nurses* y retorno `Nurse List -> Home` mediante `Return to Home` (barra superior) y `Return to Hospital Home Portal` (pie).
  - **Verificación:**
    - `ng test --watch=false` con 5/5 tests superados en `nurse-list.component.spec.ts` (dentro de la suite completa con 28/28 tests en 5 archivos): creación, logotipo y enlace a `/home`, renderizado de los 10 enfermeros, filtrado por turno/ciclo y selección/cierre del panel de detalle.
    - `ng build` genera el bundle correctamente (con advertencia de presupuesto CSS en `nurse-list.component.css`: `6.29 kB` frente al límite de aviso de `4.00 kB`).
- **Evidencias:** capturas en [`docs/screens/nurse-list/`](../screens/nurse-list/):
  - [`nurse-list-desktop.png`](../screens/nurse-list/nurse-list-desktop.png) — Vista en ordenador (`1440x900`) con panel superior de inspección y directorio de enfermeros.
  - [`nurse-list-tablet.png`](../screens/nurse-list/nurse-list-tablet.png) — Vista responsive en tablet (`768x1024`).
  - [`nurse-list-mobile.png`](../screens/nurse-list/nurse-list-mobile.png) — Vista responsive en móvil (`390x844`).
  - [`01_home_to_nurse_list.png`](../screens/nurse-list/01_home_to_nurse_list.png) — Vista de `Home` con el módulo *Registered Nurses* hacia `/nurse-list`.
  - [`02_nurse_list_default_all.png`](../screens/nurse-list/02_nurse_list_default_all.png) — Vista inicial con el filtro `All` (`10 of 10 Staff`, `7 On Duty`), detalle de `Ana` (`ID #1`) y primeras tarjetas.
  - [`02_nurse_list_default_all_fullpage.png`](../screens/nurse-list/02_nurse_list_default_all_fullpage.png) — Captura de página completa con los 10 enfermeros del directorio y el enlace inferior a `Home`.
  - [`03_nurse_list_filter_morning.png`](../screens/nurse-list/03_nurse_list_filter_morning.png) — Filtro `Morning` (`(click)` -> `Morning Shift Nurses`, `4 of 10 Staff`, franja `07:00 – 15:00` vía `@switch`).
  - [`04_nurse_list_filter_afternoon.png`](../screens/nurse-list/04_nurse_list_filter_afternoon.png) — Filtro `Afternoon` (`Afternoon Shift Nurses`, `3 of 10 Staff`, franja `15:00 – 23:00`).
  - [`05_nurse_list_filter_night.png`](../screens/nurse-list/05_nurse_list_filter_night.png) — Filtro `Night` (`Night Shift Nurses`, `3 of 10 Staff`, franja `23:00 – 07:00`).
  - [`06_nurse_list_nurse_selected.png`](../screens/nurse-list/06_nurse_list_nurse_selected.png) — Selección de `Lucia` (`ID #3`, *Pediatrics*) tras pulsar su tarjeta (`selectNurse()`).
  - [`07_nurse_list_placeholder.png`](../screens/nurse-list/07_nurse_list_placeholder.png) — Panel de inspección cerrado (`clearSelection()`), mostrando el bloque `@else` de placeholder.
  - [`08_nurse_list_mobile_viewport.png`](../screens/nurse-list/08_nurse_list_mobile_viewport.png) — Comprobación responsive en móvil (cabecera, controles de filtro y detalle de `Ana`).
  - [`09_nurse_list_mobile_fullpage.png`](../screens/nurse-list/09_nurse_list_mobile_fullpage.png) — Vista móvil de página completa con la lista apilada en una columna.
  - [`10_nurse_list_mobile_morning.png`](../screens/nurse-list/10_nurse_list_mobile_morning.png) — Vista móvil con el filtro `Morning` aplicado (`4 of 10 Staff`).
  - [`11_nurse_list_mobile_night.png`](../screens/nurse-list/11_nurse_list_mobile_night.png) — Vista móvil con el filtro `Night` aplicado (`3 of 10 Staff`).
  - [`12_nurse_list_mobile_selected_detail.png`](../screens/nurse-list/12_nurse_list_mobile_selected_detail.png) — Vista móvil tras seleccionar a `Maria Garcia` (`ID #4`, etiqueta `On Call Guard` vía `@switch`).

### 5.5. Pantalla de Búsqueda por Nombre (`Nurse Search`) — Zehao Yin (`#5`)
- **Rama:** `5-develop-nurse-search-screen-component`
- **Pull Request:** [PR #12](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/12) (`MERGED` en `staging`)
- **Archivos principales:** `src/app/components/nurse-search/` (`nurse-search.component.ts`, `nurse-search.component.html`, `nurse-search.component.css`, `nurse-search.component.spec.ts`), `src/app/models/nurse.model.ts`, `src/app/mocks/nurses.mock.ts` y `src/app/app.routes.ts`.
- **Implementación y cumplimiento de pautas PR06:**
  - **HTML propio:** componente standalone `NurseSearch` con plantilla dedicada `src/app/components/nurse-search/nurse-search.component.html` y estilos encapsulados coherentes con la paleta `--ns-*`.
  - **Simulación de búsqueda por nombre (sin backend):** búsqueda reactiva sobre `MOCK_NURSES` filtrando por `nurse.name` sin distinguir mayúsculas/minúsculas. Incluye la consulta inicial `DEFAULT_QUERY = 'An'`, que muestra exactamente **3 resultados simulados** (`Ana`, `Antonio Garcia`, `Manuel Garcia`), además de chips de búsqueda rápida (`An`, `Garcia`, `Lucia`, `Pablo`).
  - **Imagen e iconos:** logotipo hospitalario `<img src="nurse-logo.png">` en la barra superior e iconos SVG (lupa del buscador, avatar de enfermero en resultados y flechas de retorno a Home).
  - **Interacción `(click)`:**
    - `search()` (botón `Search` / envío del formulario) ejecuta el filtro sobre el texto introducido.
    - `applySuggestion(name)` (chips rápidos `An`, `Garcia`, `Lucia`, `Pablo` y botón `Show sample results`) aplica la consulta y actualiza los resultados visibles.
    - `clearSearch()` (botón `Clear`) limpia el término de búsqueda y muestra el estado vacío.
    - `selectNurse(nurse)` al pulsar cualquier tarjeta de resultado alterna el despliegue de su ficha detallada (`Email`, `Phone`, `Ward / Room`, `Experience`).
  - **Control de flujo (`@if`, `@switch` y `@for`):**
    - `@if (searchTerm())` con `@else` para el resumen de resultados; `@if (!searchTerm())` / `@else if (results().length === 0)` / `@else` para alternar entre estado sin término, sin coincidencias y lista de resultados; `@if (selectedNurse()?.id === nurse.id)` para los detalles expandibles de la tarjeta seleccionada.
    - `@switch (nurse.status)` para mostrar el estado (`On Duty`, `On Call`, `Off Duty`) en cada tarjeta.
    - `@for (name of suggestions; track name)` para los chips de búsqueda rápida y `@for (nurse of results(); track nurse.id; let i = $index)` para las tarjetas numeradas.
  - **Navegación (`RouterLink`):** ruta `{ path: 'nurse-search', component: NurseSearch }` registrada en `src/app/app.routes.ts`. Acceso `Home -> Nurse Search` desde la tarjeta *Nurse Search* y retorno `Nurse Search -> Home` desde `Return to Home` (barra superior) y `Return to Hospital Home Portal` (pie).
  - **Verificación:**
    - `ng test --watch=false` con 9/9 tests superados en `nurse-search.component.spec.ts` (dentro de la suite completa con 28/28 tests en 5 archivos): creación, logotipo/icono/enlaces, 3 resultados por defecto para `'An'`, búsqueda por nombre escrito, restauración desde estado sin resultados, chips rápidos, estado sin coincidencias, limpieza de búsqueda y despliegue/cierre de detalles.
    - `ng build` genera el bundle correctamente (con advertencia de presupuesto CSS en `nurse-search.component.css`: `5.14 kB` frente al límite de aviso de `4.00 kB`).
- **Evidencias:** capturas en [`docs/screens/nurse-search/`](../screens/nurse-search/):
  - [`nurse-search-desktop.png`](../screens/nurse-search/nurse-search-desktop.png) — Vista en ordenador (`1440x900`) del buscador con 3 resultados y chips rápidos.
  - [`nurse-search-tablet.png`](../screens/nurse-search/nurse-search-tablet.png) — Vista responsive en tablet (`768x1024`).
  - [`nurse-search-mobile.png`](../screens/nurse-search/nurse-search-mobile.png) — Vista responsive en móvil (`390x844`).
  - [`searchDefault.png`](../screens/nurse-search/searchDefault.png) — Vista inicial con la consulta por defecto `"An"` mostrando 3 resultados (`Ana`, `Antonio Garcia`, `Manuel Garcia`).
  - [`searchTypedName.png`](../screens/nurse-search/searchTypedName.png) — Búsqueda por nombre (`"lucia"`) mostrando `1 result for "lucia"` y el chip `Lucia` activo.
  - [`searchResultDetails.png`](../screens/nurse-search/searchResultDetails.png) — Estado tras pulsar una tarjeta (`(click)` -> detalles expandidos de `Antonio Garcia` con email, teléfono, planta y experiencia vía `@if`).
  - [`searchNoResults.png`](../screens/nurse-search/searchNoResults.png) — Búsqueda sin coincidencias (`"Pablo"`) con el bloque `@else if` y el botón `Show sample results`.
  - [`searchEmpty.png`](../screens/nurse-search/searchEmpty.png) — Estado tras pulsar `Clear`, mostrando el mensaje `@if (!searchTerm())`.
  - [`searchMobile.png`](../screens/nurse-search/searchMobile.png) — Comprobación de diseño responsive en vista móvil con cabecera apilada, buscador y los 3 resultados de `"An"`.

---

## 6. Matriz de Cumplimiento de Pautas (PR06 PDF)

| Pantalla | Archivo `.html` propio | Navegación `Home <-> Pantalla` | Imagen o icono | Evento `(click)` visible | `@if` / `@switch` y `@for` | Estado |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Home** | `home.component.html` | `/home` -> `/login`, `/nurse-list`, `/nurse-search` | `nurse-logo.png` + SVG | `selectShift()` / `cycleShift()` | `@switch` + `@for` | Completado (`PR #9`) |
| **Login** | `login.component.html` | `/login` <-> `/home` | `nurse-logo.png` + SVG | `selectRole()` / `togglePassword()` / `submit()` | `@if` + `@switch` + `@for` | Completado (`PR #10`) |
| **Nurse List** | `nurse-list.component.html` | `/nurse-list` <-> `/home` | `nurse-logo.png` + SVG | `selectFilter()` / `cycleFilter()` / `selectNurse()` / `clearSelection()` | `@if` + `@switch` + `@for` | Completado (`PR #11`) |
| **Nurse Search** | `nurse-search.component.html` | `/nurse-search` <-> `/home` | `nurse-logo.png` + SVG | `search()` / `applySuggestion()` / `clearSearch()` / `selectNurse()` | `@if` + `@switch` + `@for` | Completado (`PR #12`) |

---

## 7. Diagramas de Flujo y Arquitectura de la Aplicación

### 7.1. Mapa de Rutas SPA (`src/app/app.routes.ts`)

```mermaid
flowchart LR
    Root["/ (root) & ** (fallback)"] -->|redirectTo| Home["/home - Home: Portal y Selector de Turno"]
    Home <-->|RouterLink| Login["/login - Login: Acceso por Rol y Validación"]
    Home <-->|RouterLink| List["/nurse-list - NurseList: Directorio de Enfermeros"]
    Home <-->|RouterLink| Search["/nurse-search - NurseSearch: Búsqueda por Nombre"]
```

### 7.2. Diagrama de Flujo: Autenticación y Control de Intentos (`Login`)

```mermaid
flowchart TD
    Start(["Inicio: Usuario accede a /login"]) --> SelectRole["Seleccionar Rol: Nurse | Head Nurse | Supervisor"]
    SelectRole --> FillCreds["Introducir credenciales o pulsar 'Fill demo account'"]
    FillCreds --> CheckToggle["(Opcional) Pulsar Show/Hide password"]
    CheckToggle --> Submit["Pulsar 'Sign in' (submit)"]
    Submit --> ValidateFormat{"¿Campos vacíos o formato inválido?"}
    ValidateFormat -- "Sí" --> ShowErrors["Mostrar errores de validación (@if)"]
    ShowErrors --> FillCreds
    ValidateFormat -- "No" --> CheckLocked{"¿Formulario bloqueado? (attempts >= 3)"}
    CheckLocked -- "Sí" --> LockoutBanner["Mostrar banner 'Account Locked' y deshabilitar controles"]
    CheckLocked -- "No" --> MatchDemo{"¿Credenciales coinciden con DEMO_ACCOUNTS?"}
    MatchDemo -- "No" --> IncAttempts["Incrementar contador de intentos fallidos (+1)"]
    IncAttempts --> CheckNewLock{"¿Intentos fallidos >= 3?"}
    CheckNewLock -- "Sí" --> LockoutBanner
    CheckNewLock -- "No" --> ShowInvalidAlert["Mostrar alerta de credenciales incorrectas e intentos restantes"]
    ShowInvalidAlert --> FillCreds
    MatchDemo -- "Sí" --> ResetAttempts["Reiniciar contador de fallos a 0"]
    ResetAttempts --> SuccessState["Estado 'success': Renderizar panel de bienvenida (@if)"]
    SuccessState --> LogoutAction["Opciones: 'Sign out' (resetForm) o 'Go to Home' (RouterLink)"]
```

### 7.3. Diagrama de Flujo: Directorio y Filtrado por Turno (`Nurse List`)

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

### 7.4. Diagrama de Flujo: Búsqueda Reactiva y Chips Dinámicos (`Nurse Search`)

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

## 8. Estructura del Proyecto

```text
Nurse-Simulator-Frontend/
├── .github/
│   └── pull_request_template.md        # Plantilla oficial de Pull Request
├── docs/
│   ├── general/
│   │   ├── DOCUMENTACION_ES.md         # Documentación técnica en español
│   │   └── DOCUMENTATION_EN.md         # Technical documentation in English
│   ├── screens/
│   │   ├── home/                       # Evidencias de la pantalla Home
│   │   ├── login/                      # Evidencias de la pantalla Login
│   │   ├── nurse-list/                 # Evidencias de la pantalla Nurse List
│   │   └── nurse-search/               # Evidencias de la pantalla Nurse Search
│   └── tutorials/                      # Evidencias de ejercicios angular.dev
├── public/
│   ├── favicon.ico
│   └── nurse-logo.png                  # Logotipo hospitalario de Nurse Simulator
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── home/                   # Componente Home (Issue #2)
│   │   │   ├── login/                  # Componente Login (Issue #3)
│   │   │   ├── nurse-list/             # Componente Nurse List (Issue #4)
│   │   │   └── nurse-search/           # Componente Nurse Search (Issue #5)
│   │   ├── mocks/
│   │   │   └── nurses.mock.ts          # Datos simulados de enfermeros (MOCK_NURSES)
│   │   ├── models/
│   │   │   └── nurse.model.ts          # Interfaz y tipos Nurse, ShiftType, NurseStatus
│   │   ├── app.component.css
│   │   ├── app.component.html          # Contenedor base con <router-outlet />
│   │   ├── app.component.spec.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts               # Configuración con provideRouter(routes)
│   │   └── app.routes.ts               # Definición de rutas de la aplicación
│   ├── index.html
│   ├── main.ts
│   └── styles.css                      # Variables CSS compartidas (--ns-*)
├── AGENTS.md
├── angular.json
├── package.json
└── README.md
```

---

## 9. Instalación y Ejecución Local

```bash
# 1. Clonar el repositorio y cambiar a la rama correspondiente
git clone https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend.git
cd Nurse-Simulator-Frontend

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo local
npm start
# (alternativamente: npm run dev / ng serve -> http://localhost:4200/)

# 4. Compilar y ejecutar tests unitarios
npm run build
npm test
```

---

## 10. Checklist para Chequeo Presencial (Entregable 2)

- [ ] Todas las pantallas funcionan localmente con `ng serve` sin errores en consola.
- [ ] Navegación bidireccional operativa entre `Home <-> Login`, `Home <-> Nurse List` y `Home <-> Nurse Search`.
- [ ] Evidencias actualizadas en `docs/tutorials/` y `docs/screens/`.
- [ ] Issues `#1`–`#6` cerrados con sus ramas y Pull Requests enlazadas hacia `staging`.

---

## 11. PR07 — Integración Frontend-Backend

En la práctica **PR07 (Front-End con Datos Back-End)** la aplicación deja de usar datos simulados y consume la API REST de [`Nurse-Simulator`](https://github.com/Ignaciobrenas/Nurse-Simulator). Las secciones 1 a 10 describen la entrega PR06; esta sección recoge la aportación de cada miembro a la PR07.

### 11.1. Conexión con la API, CI y Login — Christopher Roger Tito (`#81`, `#20`, `#29`, `#32`)

| Issue | Repositorio | Rama | Pull Request |
| :--- | :--- | :--- | :--- |
| [#81](https://github.com/Ignaciobrenas/Nurse-Simulator/issues/81) CORS en Symfony | Backend | `81-configure-cors-headers-in-symfony-backend-for-angular-frontend` | [PR #83](https://github.com/Ignaciobrenas/Nurse-Simulator/pull/83) |
| [#20](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/20) HttpClient, entornos y proxy | Frontend | `20-configure-httpclient-api-environment-urls-and-backend-proxy` | [PR #36](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/36) |
| [#29](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/29) Workflows de CI | Frontend | `29-add-github-actions-ci-workflows-for-build-vitest-unit-tests-and-prettier-check` y `29-add-ci-workflow-screenshots` | [PR #37](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/37), [PR #38](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/38) |
| [#32](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/32) Login contra la API | Frontend | `32-connect-login-screen-to-backend-with-ngmodel-and-session-handling` | [PR #41](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/41) |

Todas las Pull Requests están fusionadas en `staging`.

#### CORS en el backend (`#81`)

- **Problema:** el navegador bloquea las peticiones de `http://localhost:4200` (Angular) a `http://localhost:8000` (Symfony) porque son orígenes distintos.
- **Solución:** `nelmio/cors-bundle`, configurado en `config/packages/nelmio_cors.yaml` del backend. Responde a las peticiones previas `OPTIONS` y añade las cabeceras `Access-Control-Allow-*`.
  - **Origen permitido:** variable `CORS_ALLOW_ORIGIN`, declarada en `.env.example` como `^http://localhost:4200$`.
  - **Métodos:** `GET`, `POST`, `PUT`, `DELETE` y `OPTIONS`.
  - **Cabeceras:** `Content-Type`, `Accept` y `Authorization`.
- **Seguridad:** se actualizaron los parches de Symfony 7.4 porque `composer audit` ya fallaba en `staging` con 7 avisos.
- **Verificación:** 6 tests en `tests/Cors/CorsHeadersTest.php`, que cubren cada método, una petición real y un origen no permitido.
- **Evidencias (repositorio backend):** [`docs/cors/`](https://github.com/Ignaciobrenas/Nurse-Simulator/tree/staging/docs/cors).

#### HttpClient, URLs de la API y proxy (`#20`)

- **HttpClient:** `provideHttpClient(withFetch())` registrado en `src/app/app.config.ts`.
- **URL de la API:** los servicios leen `environment.apiUrl`, y `angular.json` elige el archivo según el entorno.

| Entorno | Archivo | `apiUrl` | Camino hasta Symfony |
| :--- | :--- | :--- | :--- |
| Desarrollo (`ng serve`) | `src/environments/environment.development.ts` | `/api` | Proxy de `proxy.conf.json` |
| Producción (`ng build`) | `src/environments/environment.ts` | `http://localhost:8000` | Petición directa, permitida por CORS |

- **Proxy:** `/api/nurse/index` se reenvía a `http://127.0.0.1:8000/nurse/index`. El prefijo es `/api` y no `/nurse` para que, al recargar, rutas de Angular como `/nurse-list` no acaben en el backend.
- **Evidencias:** [`docs/screens/api-proxy/`](../screens/api-proxy/):
  - [`apiProxyRequests.png`](../screens/api-proxy/apiProxyRequests.png) — `GET` y `POST` respondidos por Symfony a través del proxy.
  - [`apiProxyUnitTests.png`](../screens/api-proxy/apiProxyUnitTests.png) — Test que comprueba el registro de `HttpClient`.

#### Integración continua del frontend (`#29`)

Este issue añade tres workflows de GitHub Actions, que se ejecutan sobre Node.js 24 en cada `push` y Pull Request a `staging` o `main`:

| Workflow | Comprobación |
| :--- | :--- |
| `1-unit-tests.yml` | Tests unitarios con Vitest (`npm run test:ci`) |
| `2-build.yml` | Build de producción de Angular (`npm run build`) |
| `3-code-quality.yml` | Formato con Prettier (`npm run format:check`) y tipos con `tsc --noEmit` |

- **Evidencias:** [`docs/ci/`](../ci/):
  - [`ciGreenPR.png`](../ci/ciGreenPR.png) — Los tres checks superados en la PR #37.
  - Pasos de cada workflow: [`unitTestsGreenSteps.png`](../ci/unitTests/unitTestsGreenSteps.png), [`buildGreenSteps.png`](../ci/build/buildGreenSteps.png) y [`codeQualityGreenSteps.png`](../ci/codeQuality/codeQualityGreenSteps.png).
  - Ejecución en `staging` tras el merge: [`unitTestsGreenStaging.png`](../ci/unitTests/unitTestsGreenStaging.png), [`buildGreenStaging.png`](../ci/build/buildGreenStaging.png) y [`codeQualityGreenStaging.png`](../ci/codeQuality/codeQualityGreenStaging.png).

#### Login conectado al backend (`#32`)

- **Archivos:** `src/app/components/login/`.
- **Formulario:** `FormsModule` con `[(ngModel)]` en usuario y contraseña, sin leer el DOM a mano. El usuario puede ser el nombre o el email, y los dos campos son obligatorios.
- **Acceso:** el componente llama a `NurseService.login()`. Si el backend acepta las credenciales, guarda el enfermero en `AuthService` y abre `/nurse-list`, protegida por `authGuard`.
- **Cambios respecto a la PR06:** desaparecen `DEMO_ACCOUNTS` y el selector de roles, porque la entidad `Nurse` del backend no tiene rol.

| Respuesta | Comportamiento |
| :--- | :--- |
| `200` | Guarda `id`, `name` y `email` en la sesión (nunca la contraseña) y redirige a `/nurse-list` |
| `400` / `401` | Muestra credenciales incorrectas e intentos restantes; al tercer fallo bloquea el formulario hasta pulsar `Reset form` |
| Otro error o sin conexión | Avisa de que el servidor no responde y no consume ningún intento |

El bloqueo solo actúa en la pantalla y orienta al usuario; el backend no limita los intentos.

```mermaid
sequenceDiagram
    actor U as Enfermero
    participant L as Login
    participant N as NurseService
    participant B as API Symfony
    participant A as AuthService
    U->>L: Nombre o email y contraseña
    L->>N: login(username, password)
    N->>B: POST /nurse/login
    alt 200 OK
        B-->>N: success, id, name, email
        N-->>L: Nurse
        L->>A: setSession(nurse)
        L-->>U: Redirige a /nurse-list
    else 400 / 401
        B-->>N: success = false
        N-->>L: NurseApiError
        L-->>U: Credenciales incorrectas e intentos restantes
    else Otro error
        N-->>L: NurseApiError
        L-->>U: Servidor no disponible
    end
```

- **Verificación:** 14 tests en `login.component.spec.ts`. También se probó en Chromium contra Symfony y PostgreSQL 15: acceso por nombre y por email, contraseña incorrecta, bloqueo, sesión tras recargar, cierre de sesión y redirección de `authGuard`.
- **Evidencias:** [`docs/screens/login/`](../screens/login/):
  - [`login-api-desktop.png`](../screens/login/login-api-desktop.png), [`login-api-tablet.png`](../screens/login/login-api-tablet.png) y [`login-api-mobile.png`](../screens/login/login-api-mobile.png) — Vista en ordenador, tablet y móvil.
  - [`login-api-validation-errors.png`](../screens/login/login-api-validation-errors.png) — Campos obligatorios vacíos.
  - [`login-api-invalid-credentials.png`](../screens/login/login-api-invalid-credentials.png) — Credenciales rechazadas por el backend.
  - [`login-api-locked.png`](../screens/login/login-api-locked.png) — Formulario bloqueado tras 3 intentos.
  - [`login-api-unavailable.png`](../screens/login/login-api-unavailable.png) — Servidor no disponible.
  - [`login-api-success.png`](../screens/login/login-api-success.png) — Sesión iniciada, con el nombre del enfermero en la barra superior.

---

### 11.2. Identidad de Marca, Layout Compartido, Nurse List API y Home — Ignacio Breñas (`#23`, `#22`, `#33`, `#24`)

| Issue | Repositorio | Rama | Pull Request |
| :--- | :--- | :--- | :--- |
| [#23](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/23) Identidad visual, activos SVG y centro diagnóstico | Frontend y Backend | `23-integrate-new-brand-identity-logo-favicon-color-tokens-and-assets-across-app-and-repos` y `docs/integrate-brand-identity` (Backend) | [PR #35](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/35) (+ commit `12a1ba7` en `staging` del Backend) |
| [#22](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/22) Layout compartido (`Navbar`, `Footer`) y CSS base | Frontend | `22-extract-shared-layout-components-header-navbar-footer-and-base-css-structure` | [PR #40](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/40) |
| [#33](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/33) Nurse List conectado a `GET /nurse/index` con avatares | Frontend | `33-connect-nurse-list-screen-to-get-nurse-index-with-profile-images` | [PR #43](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/43) |
| [#24](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/24) Reorganización de `Home`, buscador en vivo y flujo PR07 | Frontend | `24-reorganize-home-screen-and-adapt-angular-routing-flow` | [PR #50](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/50) |

Todas las Pull Requests están fusionadas en `staging`.

#### Identidad de marca, sistema SVG y centro de diagnóstico (`#23`)

- **Objetivo:** unificar la identidad visual **Clinical Mint & Nurse Pokémon** al 100 % en formato vectorial `.svg` en toda la aplicación Angular y en ambos repositorios (`Nurse-Simulator-Frontend` y `Nurse-Simulator`), garantizando contraste accesible **WCAG 2.1 AA/AAA** y coherencia entre todas las pantallas de PR07.
- **Activos y archivos principales:**
  - **Guía de diseño:** [`DESIGN.md`](../../DESIGN.md) (y réplica en el repositorio Backend junto con `README.md` y `docs/assets/nurse-logo*.svg`).
  - **Logotipos y favicons (`public/` y `src/index.html`):** `nurse-logo.svg`, `nurse-logo-wordmark.svg`, `nurse-logo-wordmark-dark.svg`, `nurse-logo-stacked.svg`, `favicon.svg`, `favicon.ico` (fallback multirresolución), `nurse-list.svg`, `nurse-silhouette.svg`, `user-avatar.svg`, `<meta name="theme-color" content="#114f4e" />` y `apple-touch-icon`.
  - **Catálogo vectorial:** **30 iconos SVG personalizados** en `public/icons/` (operaciones CRUD `crud-create`, `crud-search`, `inspect-detail`, `crud-update`, `crud-delete`, `crud-delete-doc`; alertas/notificaciones; perfiles, turnos y planta) y **6 ilustraciones panorámicas SVG** en `public/illustrations/` (`error-404.svg`, `error-401.svg`, `error-403.svg`, `error-500.svg`, `error-offline.svg`, `empty-state.svg`).
  - **Tokens globales (`src/styles.css`):** sistema `--ns-*` completo (colores nucleares `#114F4E`, `#0B3736`, `#147A63`, `#60D3A8`, `#F1FAF6`; estados semánticos `--ns-success-*`, `--ns-amber-*`, `--ns-danger-*`, `--ns-info-*`; clases reutilizables `.ns-card`, `.ns-alert`, `.ns-crud-btn--*`, accesibilidad `:focus-visible`, `prefers-reduced-motion` y `forced-colors`).
  - **Componente diagnóstico `ErrorPage` (`src/app/components/error-page/`):** componente standalone conectado a `/error/:code`, `/error` y el fallback wildcard `**` en `src/app/app.routes.ts`. Usa señales (`activeCode`, `scenario`), `@for` para el selector interactivo (`404`, `401`, `403`, `500`, `offline`), `@switch (scenario().tone)` para las píldoras de severidad y enlaces directos de recuperación a `/home` y `/login`.
- **Verificación:** **3 tests** en `src/app/components/error-page/error-page.component.spec.ts` (resolución de parámetros de ruta, cambio interactivo de escenario y enlaces de retorno) y compilación `npm run build` limpia sin avisos.
- **Evidencias ([`docs/screens/brand-layout/`](../screens/brand-layout/)):**

| Error 404 (`/error/404` y `**`) | Error 401 (`/error/401`) | Error 403 (`/error/403`) |
| :---: | :---: | :---: |
| <img src="../screens/brand-layout/error-404-desktop.png" alt="Centro diagnóstico Error 404" width="290" /> | <img src="../screens/brand-layout/error-401-desktop.png" alt="Centro diagnóstico Error 401" width="290" /> | <img src="../screens/brand-layout/error-403-desktop.png" alt="Centro diagnóstico Error 403" width="290" /> |

| Error 500 (`/error/500`) | Offline móvil (`390x844`, `/error/offline`) |
| :---: | :---: |
| <img src="../screens/brand-layout/error-500-desktop.png" alt="Centro diagnóstico Error 500" width="340" /> | <img src="../screens/brand-layout/error-offline-mobile.png" alt="Centro diagnóstico Offline en móvil" width="150" /> |

  - [`error-404-desktop.png`](../screens/brand-layout/error-404-desktop.png) — Escenario `404` con ilustración SVG, pestañas interactivas de diagnóstico y consejos de recuperación.
  - [`error-401-desktop.png`](../screens/brand-layout/error-401-desktop.png) — Escenario `401` (sesión de personal requerida, tono `warning`).
  - [`error-403-desktop.png`](../screens/brand-layout/error-403-desktop.png) — Escenario `403` (acceso restringido o bloqueado, tono `danger`).
  - [`error-500-desktop.png`](../screens/brand-layout/error-500-desktop.png) — Escenario `500` (fallo interno del servidor Symfony/PostgreSQL, tono `danger`).
  - [`error-offline-mobile.png`](../screens/brand-layout/error-offline-mobile.png) — Escenario `offline` verificado en viewport móvil (`390x844`).

#### Componentes de layout compartido y CSS base (`#22`)

- **Problema resuelto:** en la PR06 cada pantalla duplicaba su propia cabecera `<header class="top-bar">`, etiquetas `<main>` anidadas y decenas de reglas CSS repetidas (llegando a provocar avisos de presupuesto `anyComponentStyle` de `4 kB` en `nurse-list` y `nurse-search`).
- **Archivos principales:** `src/app/layout/navbar/`, `src/app/layout/footer/`, `src/app/app.component.html`, `src/app/app.component.ts` y `src/styles.css`.
- **Implementación técnica:**
  - **Shell global (`App`):** `app.component.html` centraliza el enlace accesible `Skip to main content`, `<app-navbar />`, un único landmark `<main id="main-content" class="app-main" tabindex="-1"><router-outlet /></main>` y `<app-footer />`.
  - **Barra de navegación `Navbar` (`<app-navbar />`):**
    - Cambio responsive de logotipo mediante `<picture>`: `nurse-logo-wordmark-dark.svg` en escritorio y `nurse-logo.svg` por debajo de `860px`.
    - Enlaces dinámicos regidos por `AuthService.isLoggedIn()` con `@if`, `RouterLink`, `RouterLinkActive` y `ariaCurrentWhenActive="page"`: sin sesión muestra `Home` y `Staff Login`; con sesión muestra `Home`, `Nurse List`, `Nurse Search`, acceso a `Profile` (con icono, punto verde activo y nombre `authService.currentUser()?.name`) y botón `Logout` que cierra sesión y navega a `/home`.
    - Menú desplegable flotante móvil (`<= 860px`) controlado por señal `menuOpen()`, con cierre al pulsar el backdrop (`navbar-backdrop`), al pulsar `Escape` (`host: { '(document:keydown.escape)': 'closeMenu()' }`) y automáticamente en cada `NavigationEnd` con `takeUntilDestroyed()`.
  - **Pie de página `Footer` (`<app-footer />`):** fila compacta responsive con isotipo `nurse-logo.svg`, enlaces contextuales según sesión, acceso directo a `Diagnostics` (`/error/404`) y año dinámico (`currentYear`).
  - **Consolidación CSS (`src/styles.css`):** se movieron a la hoja global los estilos compartidos de `.workspace`, `.ns-card`, botones, alertas, badges, formularios y accesibilidad, dejando todas las hojas de componente por debajo del presupuesto de `4 kB` con **0 advertencias** en `npm run build`.
- **Verificación:** **5 tests** en `navbar.component.spec.ts`, **2 tests** en `footer.component.spec.ts` y **9 tests** en `app.component.spec.ts` (total **16 tests** de layout/shell en verde).
- **Evidencias ([`docs/screens/brand-layout/`](../screens/brand-layout/)):**

| Navbar sin sesión (Escritorio) | Navbar autenticado con usuario activo (Escritorio) |
| :---: | :---: |
| <img src="../screens/brand-layout/layout-navbar-guest-desktop.png" alt="Navbar invitado escritorio" width="440" /> | <img src="../screens/brand-layout/layout-navbar-auth-desktop.png" alt="Navbar autenticado escritorio" width="440" /> |

| Footer compartido (Escritorio) | Menú móvil desplegado con backdrop (`390x844`) |
| :---: | :---: |
| <img src="../screens/brand-layout/layout-footer-desktop.png" alt="Footer compartido escritorio" width="440" /> | <img src="../screens/brand-layout/layout-navbar-mobile-menu.png" alt="Menú móvil desplegado" width="155" /> |

  - [`layout-navbar-guest-desktop.png`](../screens/brand-layout/layout-navbar-guest-desktop.png) — Cabecera en modo invitado (`Home` y `Staff Login`) con wordmark vectorial oscuro.
  - [`layout-navbar-auth-desktop.png`](../screens/brand-layout/layout-navbar-auth-desktop.png) — Cabecera autenticada con `Nurse List`, `Nurse Search`, perfil de `Ana` y botón `Logout`.
  - [`layout-navbar-mobile-menu.png`](../screens/brand-layout/layout-navbar-mobile-menu.png) — Cambio `<picture>` a isotipo circular y menú flotante desplegado en móvil (`390x844`).
  - [`layout-footer-desktop.png`](../screens/brand-layout/layout-footer-desktop.png) — Pie compartido con enlaces contextuales, acceso a `Diagnostics` y marca institucional.

#### Nurse List conectado a `GET /nurse/index` con imágenes de perfil (`#33`)

- **Archivos principales:** `src/app/components/nurse-list/` (`nurse-list.component.ts`, `.html`, `.css`, `.spec.ts`), `src/app/models/nurse.model.ts` y `src/styles.css`.
- **Cambios respecto a la PR06:**
  - Se elimina `MOCK_NURSES` y los campos simulados que no existen en el backend (`shift`, `status`, `department`, `phone`, `roomOrWard`, `licenseNumber`, `yearsOfExperience`).
  - El componente consume `NurseService.getAll()` (`GET /nurse/index`), mostrando únicamente los campos reales de la entidad (`id`, `name`, `email`) y nunca la contraseña (descartada en `Nurse.fromJson()`).
  - **Imágenes de perfil deterministas (`Nurse.profileImageUrl`):** en `src/app/models/nurse.model.ts` se define `NURSE_AVATAR_ASSETS` (`nurse-silhouette.svg`, `user-avatar.svg`, `icons/nurse-profile.svg`, `icons/profile-photo.svg`) asignado de forma determinista por `(id - 1) % 4` junto con iniciales calculadas (`Nurse.initials`), renderizando `<img [src]="nurse.profileImageUrl">` en tarjetas, filas de tabla e inspector lateral.
- **Panel de gestión escalable (verificado contra 1.006 registros reales en Supabase):**
  - **Cabecera KPI:** total de enfermeros registrados (`totalCount()`), rango visible (`pageRangeLabel()`) y estado en vivo con hora de última sincronización (`lastSyncedAt()`), más accesos a `/nurse-search` y `Refresh`.
  - **Barra de herramientas reactiva (Signals + `computed`):** filtro instantáneo por nombre, email o `#ID` (`onSearchInput()` / `clearSearch()`), ordenación (`ID ↑`, `A–Z`, `Z–A`), selector de vista **Cards / Table** (`setViewMode()`), paginación inteligente con elipsis (`12 / 24 / 48` filas por página) y botón `Copy Email` con confirmación temporal de 2 segundos (`Email Copied ✓`).
  - **Workspace Master-Detail y control de estados (`@if` / `@else if` / `@else`):** estado de carga con `skeleton-grid` y `<progress>`, estado vacío de directorio, estado sin coincidencias de filtro, estado de error con sanitización de respuestas HTML `5xx` (evitando mostrar trazas HTML crudas de Symfony) y botón `Retry Connection`, además de limpieza de suscripciones y temporizadores con `DestroyRef`.

```mermaid
sequenceDiagram
    actor U as Enfermero
    participant NL as NurseList
    participant NS as NurseService
    participant API as Symfony API
    U->>NL: Accede a /nurse-list (authGuard OK)
    NL->>NS: getAll()
    NS->>API: GET /api/nurse/index
    alt 200 OK
        API-->>NS: Array JSON (id, name, email)
        NS-->>NL: Nurse[] con profileImageUrl
        NL-->>U: Renderiza KPIs, Cards/Table, paginación e Inspector
        U->>NL: Filtra / ordena / cambia vista / selecciona registro
        NL-->>U: Actualiza signals computed e Inspector lateral
    else Error 0 / 5xx
        NS-->>NL: NurseApiError (sanitiza HTML 5xx)
        NL-->>U: Muestra error-offline.svg y botón Retry Connection
    end
```

- **Verificación:** **14 tests** en `src/app/components/nurse-list/nurse-list.component.spec.ts` (+ **15 tests** en `nurse.model.spec.ts`) verificando carga, renderizado de avatares sin exponer contraseñas, ordenación, filtro rápido, vista tabla, paginación, selección/cierre de inspector, copia de email, estado vacío, sanitización HTML `500` y recuperación tras reintento. Probado en Chromium contra el backend Symfony + Supabase con **1.006 enfermeros reales**.
- **Evidencias ([`docs/screens/nurse-list/`](../screens/nurse-list/)):**

| Ordenador (`1440x900`) — Vista Cards + Inspector | Tablet (`768x1024`) | Móvil (`390x844`) |
| :---: | :---: | :---: |
| <img src="../screens/nurse-list/nurse-list-api-desktop.png" alt="Nurse List API escritorio" width="320" /> | <img src="../screens/nurse-list/nurse-list-api-tablet.png" alt="Nurse List API tablet" width="210" /> | <img src="../screens/nurse-list/nurse-list-api-mobile.png" alt="Nurse List API móvil" width="125" /> |

| Vista Tabla (`Table`) | Filtro rápido (`Garcia`) + Orden `A–Z` + `Email Copied ✓` |
| :---: | :---: |
| <img src="../screens/nurse-list/nurse-list-api-table-view.png" alt="Nurse List vista tabla" width="420" /> | <img src="../screens/nurse-list/nurse-list-api-filter-sort.png" alt="Nurse List filtrado y ordenado" width="420" /> |

| Inspector cerrado (`@else` placeholder) | Error de conexión con API (`Retry Connection`) |
| :---: | :---: |
| <img src="../screens/nurse-list/nurse-list-api-placeholder.png" alt="Nurse List placeholder inspector" width="420" /> | <img src="../screens/nurse-list/nurse-list-api-error.png" alt="Nurse List error backend offline" width="420" /> |

  - [`nurse-list-api-desktop.png`](../screens/nurse-list/nurse-list-api-desktop.png), [`nurse-list-api-tablet.png`](../screens/nurse-list/nurse-list-api-tablet.png) y [`nurse-list-api-mobile.png`](../screens/nurse-list/nurse-list-api-mobile.png) — Vista responsive del panel conectado a `GET /nurse/index` con 1.006 registros y avatares.
  - [`nurse-list-api-table-view.png`](../screens/nurse-list/nurse-list-api-table-view.png) — Modo tabla compacto con avatares, IDs, correos y selección sincronizada con el inspector.
  - [`nurse-list-api-filter-sort.png`](../screens/nurse-list/nurse-list-api-filter-sort.png) — Filtro rápido `"Garcia"` (`1–24 de 59`), orden alfabético `A–Z` y confirmación `Email Copied ✓`.
  - [`nurse-list-api-placeholder.png`](../screens/nurse-list/nurse-list-api-placeholder.png) — Inspector cerrado mostrando el bloque `@else` informativo.
  - [`nurse-list-api-error.png`](../screens/nurse-list/nurse-list-api-error.png) — Estado de fallo de conexión con ilustración `error-offline.svg` y recuperación mediante `Retry Connection`.

#### Reorganización de `Home`, buscador en vivo y flujo de rutas PR07 (`#24`)

- **Archivos principales:** `src/app/app.routes.ts` y arquitectura modular de `src/app/components/home/`:
  - `home.component.*` — Contenedor principal, estado de sesión, KPIs dinámicos, recorrido de 3 pasos y coordinación de peticiones API (`getAll`, `search`, `delete`).
  - `home-search-bar/home-search-bar.component.*` — Banda superior de búsqueda en vivo con popup desplegable de resultados.
  - `home-nurse-preview/home-nurse-preview.component.*` — Vista previa inferior del directorio (hasta `HOME_NURSE_PREVIEW_LIMIT = 10` enfermeros).
  - `home-nurse-dialog/home-nurse-dialog.component.*` — Modal nativo `<dialog>` reutilizable con tres modos (`'inspect' | 'delete' | 'pick-delete'`).
- **Cambios respecto a la PR06 y cumplimiento del flujo PR07:**
  - Se retira el selector simulado de turnos (`Morning` / `Afternoon` / `Night`) y se adopta el flujo oficial de PR07 en `src/app/app.routes.ts`: rutas públicas (`/home`, `/register`, `/login`, `/error/:code`), rutas protegidas por `authGuard` (`/nurse-list`, `/nurse-search`, `/profile`) y redirección base `'' -> /home`.
  - **Control estricto por autenticación (`AuthService.isLoggedIn()`):**
    - **Sin sesión (invitado):** no dispara peticiones al backend; muestra cabecera de bienvenida con CTA `Staff Login`, tarjetas de acceso restringido, alerta de autenticación requerida, bloque `401` bloqueado en la vista previa inferior (`error-401.svg`) y mensaje de inicio de sesión obligatorio si intenta usar el buscador superior.
    - **Con sesión activa:** saludo horario dinámico (`Good morning` / `afternoon` / `evening`), tarjeta identificativa del enfermero autenticado con avatar e iniciales (`Sign Out`), 3 métricas KPI en tiempo real, recorrido de 3 pasos desbloqueado (`Home Portal -> Staff Login -> Clinical Workspace`), cuadrícula de 4 módulos (`Add New Nurse`, `Nurse Search`, `Registered Nurses`, `My Profile`) y acciones directas `+ Add Nurse` y `Delete Nurse`.
  - **Buscador superior en vivo (`HomeSearchBar`):** conectado a `NurseService.search()` (`GET /nurse/search?q=...`) con *debounce* de `250 ms` al escribir, envío inmediato al pulsar `Search`, mapeo limpio de HTTP `404` a estado sin coincidencias, validación de consulta vacía, manejo de errores con `Retry Search`, cierre al pulsar fuera o `Escape` y navegación por teclado segura frente a IME (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`).
  - **Vista previa de 10 enfermeros (`HomeNursePreview`):** muestra hasta 10 enfermeros reales con imagen de perfil, insignia `"You"` en la cuenta activa, botones `Inspect` y `Delete` en cada tarjeta, barra inferior con contador y botón `View More` con distintivo `+<N> more` hacia `/nurse-list`.
  - **Flujo de inspección y borrado seguro en 2 pasos (`HomeNurseDialog`):** usa `<dialog>` nativo con `closedby="any"` (y fallback `pointerdown`/`pointerup` para navegadores sin soporte), selector filtrable de enfermero a eliminar (`pick-delete`), confirmación explícita con foco inicial en **Cancel**, llamada real a `DELETE /nurse/{id}`, gestión de errores HTTP (`401`, `403`, `404`, `409`, `5xx`), banner de confirmación descartable y cierre de sesión automático si el usuario elimina su propia cuenta.

```mermaid
flowchart LR
    Root["/ (root)"] -->|redirectTo| Home["/home · Home Hub"]
    Home -->|Pública| Login["/login · Staff Login"]
    Home -->|Pública / Alta| Register["/register · Add Nurse"]
    Login -->|Sesión activa| Home
    Login -->|Tras 200 OK| List["/nurse-list · authGuard"]
    Home -->|authGuard| Search["/nurse-search · Nurse Search"]
    Home -->|authGuard| List
    Home -->|authGuard| Profile["/profile · My Profile"]
    Home -.-> Error["/error/:code & ** · ErrorPage"]
```

```mermaid
sequenceDiagram
    actor U as Enfermero autenticado
    participant H as Home + Subcomponentes
    participant NS as NurseService
    participant API as Symfony API
    U->>H: Abre /home con sesión activa
    H->>NS: getAll()
    NS->>API: GET /api/nurse/index
    API-->>H: Lista real (1.006) -> Muestra 10 en Preview + KPI
    U->>H: Escribe "Garcia" en HomeSearchBar (250ms debounce)
    H->>NS: search("Garcia")
    NS->>API: GET /api/nurse/search?q=Garcia
    alt 200 OK
        API-->>H: Coincidencias -> Popup de resultados
    else 404 Not Found
        API-->>H: Sin coincidencias -> Estado vacío limpio
    end
    U->>H: Pulsa Delete -> Selecciona enfermero -> Confirm Delete
    H->>NS: delete(id)
    NS->>API: DELETE /api/nurse/{id}
    API-->>H: 200 OK -> Actualiza lista o cierra sesión si es cuenta propia
```

- **Verificación:** **12 tests** en `src/app/components/home/home.component.spec.ts` y **4 tests** en `src/app/components/home/home-search-bar/home-search-bar.component.spec.ts` (16 tests dedicados dentro de la suite global de **16 archivos y 179/179 tests** en verde), más compilación limpia `npm run build` con todos los estilos dentro del presupuesto de `4 kB`.
- **Evidencias ([`docs/screens/home/`](../screens/home/)):**

| Home invitado (`1440x900`) | Preview bloqueada `401` (invitado) | Buscador bloqueado sin sesión |
| :---: | :---: | :---: |
| <img src="../screens/home/home-api-guest-desktop.png" alt="Home invitado escritorio" width="290" /> | <img src="../screens/home/home-api-guest-locked-preview.png" alt="Home preview bloqueada 401" width="290" /> | <img src="../screens/home/home-api-guest-search-auth.png" alt="Buscador Home requiere login" width="290" /> |

| Home autenticado (`1440x900`) | Tablet (`768x1024`) | Móvil (`390x844`) |
| :---: | :---: | :---: |
| <img src="../screens/home/home-api-auth-desktop.png" alt="Home autenticado escritorio" width="320" /> | <img src="../screens/home/home-api-tablet.png" alt="Home autenticado tablet" width="210" /> | <img src="../screens/home/home-api-mobile.png" alt="Home autenticado móvil" width="125" /> |

| Preview de 10 enfermeros + `View More (+996 more)` | Buscador en vivo con resultados (`Garcia`, 59 coincidencias) |
| :---: | :---: |
| <img src="../screens/home/home-api-auth-preview.png" alt="Preview de 10 enfermeros en Home" width="420" /> | <img src="../screens/home/home-api-search-results.png" alt="Popup buscador en vivo con resultados" width="420" /> |

| Buscador sin coincidencias (`404` -> estado vacío) | Modal `<dialog>` Quick Record Inspector |
| :---: | :---: |
| <img src="../screens/home/home-api-search-empty.png" alt="Popup buscador sin coincidencias" width="420" /> | <img src="../screens/home/home-api-inspect-dialog.png" alt="Modal inspección rápida Home" width="420" /> |

| Modal `<dialog>` Selector de baja (`pick-delete`) | Modal `<dialog>` Confirmación en 2 pasos (`Cancel` enfocado) |
| :---: | :---: |
| <img src="../screens/home/home-api-delete-picker.png" alt="Modal selector de enfermero a eliminar" width="420" /> | <img src="../screens/home/home-api-delete-confirm.png" alt="Modal confirmación de borrado en 2 pasos" width="420" /> |

  - [`home-api-guest-desktop.png`](../screens/home/home-api-guest-desktop.png), [`home-api-guest-locked-preview.png`](../screens/home/home-api-guest-locked-preview.png) y [`home-api-guest-search-auth.png`](../screens/home/home-api-guest-search-auth.png) — Comportamiento completo en modo invitado (acceso protegido, preview `401` y buscador bloqueado).
  - [`home-api-auth-desktop.png`](../screens/home/home-api-auth-desktop.png), [`home-api-tablet.png`](../screens/home/home-api-tablet.png) y [`home-api-mobile.png`](../screens/home/home-api-mobile.png) — Vista responsive autenticada en escritorio, tablet y móvil.
  - [`home-api-auth-preview.png`](../screens/home/home-api-auth-preview.png) — Cuadrícula inferior de 10 enfermeros reales con insignia `You`, acciones `Inspect`/`Delete` y barra `View More (+996 more)`.
  - [`home-api-search-results.png`](../screens/home/home-api-search-results.png) y [`home-api-search-empty.png`](../screens/home/home-api-search-empty.png) — Popup de búsqueda en tiempo real contra `GET /nurse/search` con resultados y estado vacío (`404`).
  - [`home-api-inspect-dialog.png`](../screens/home/home-api-inspect-dialog.png), [`home-api-delete-picker.png`](../screens/home/home-api-delete-picker.png) y [`home-api-delete-confirm.png`](../screens/home/home-api-delete-confirm.png) — Los tres modos del modal nativo `<dialog>` (inspección rápida, selector filtrable de baja y confirmación segura en 2 pasos).

#### Pentesting, QA End-to-End con Playwright, Carga sobre 100.000+ Registros y Vídeos Demostrativos (`#31`)

Para garantizar que toda la aplicación ha sido probada y verificada al máximo antes de la entrega final de PR07, se ha añadido una batería completamente reproducible de **Python + Playwright** junto con **7 vídeos grabados en vivo**:

- **Suite de Pentesting, E2E y Carga ([`docs/pentesting/README.md`](../pentesting/README.md)):**
  - **Scripts reproducibles:** [`docs/pentesting/run_full_qa_suite.py`](../pentesting/run_full_qa_suite.py), [`docs/pentesting/seed_load_dataset.py`](../pentesting/seed_load_dataset.py) (generador y cargador `COPY` de **100.000 registros** en PostgreSQL con script de limpieza) y [`docs/pentesting/requirements.txt`](../pentesting/requirements.txt).
  - **Resultado real verificado (`11/11 PASS`, `0` errores de consola / `pageerror`):**
    - **Seguridad y acceso (`SEC-01`–`SEC-05`):** redirección `authGuard`, aislamiento del `Home` invitado (`0` peticiones API), `0` fugas de contraseñas/hashes Bcrypt en `101.006` registros, escape XSS y rechazo SQLi (`0` HTTP `5xx`), y bloqueo tras 3 intentos fallidos en `Login`.
    - **E2E completo (`E2E-01`–`E2E-03`):** los 6 estados diagnósticos SVG, layout responsive con tecla `Escape`, y ciclo CRUD completo (`POST /nurse` -> `POST /nurse/login` -> `Nurse List` -> `Home` -> `Nurse Search` -> `PUT /nurse/{id}` -> `DELETE /nurse/{id}` con limpieza automática).
    - **Carga concurrente y estrés sobre 101.006 registros reales (`LOAD-01`–`LOAD-03`):** `60/60` peticiones HTTP concurrentes (`100 %` éxito con 5 workers), `12` transiciones SPA rápidas (`46,23 ms` de media) y renderizado real de **101.006 enfermeros (`9,41 MB` JSON)** en `/nurse-list` en `1.393,99 ms` con DOM acotado a `24` tarjetas (`4.209` páginas), filtro instantáneo en **`26,63 ms`**, ordenación `A–Z` en `195,32 ms` y cambio a tabla en `66,54 ms`.
  - **Evidencias:** [`docs/pentesting/qa_report.json`](../pentesting/qa_report.json), [`docs/pentesting/load-100k-nurse-list.png`](../pentesting/load-100k-nurse-list.png), [`docs/pentesting/e2e-profile-verified.png`](../pentesting/e2e-profile-verified.png), verificación de **3 sesiones simultáneas aisladas** ([`run_multi_session_test.py`](../pentesting/run_multi_session_test.py), [`multi_session_report.json`](../pentesting/multi_session_report.json), [`multi-session-verified.png`](../pentesting/multi-session-verified.png) — **`4/4 PASS`**) y auditoría directa de la API Symfony + carga por niveles ApacheBench ([`docs/pentesting/backend-api-audit/README.md`](../pentesting/backend-api-audit/README.md) por `@RogerTito455`).
- **Memoria formal de entrega PR07 (Word y PDF):** [`Nurse-Simulator-Frontend-pr07.docx`](Nurse-Simulator-Frontend-pr07.docx) y [`Nurse-Simulator-Frontend-pr07.pdf`](Nurse-Simulator-Frontend-pr07.pdf) con portada institucional, tabla de contenidos nativa actualizada, cabecera/pie paginado, decisiones de diseño, arquitectura, capturas de todo el equipo y resultados de carga (+100.000 registros) y múltiples sesiones.
- **Vídeos Demostrativos y Simulación Individual de Errores ([`docs/videos/README.md`](../videos/README.md)):**
  - **Script reproducible:** [`docs/videos/record_demo_videos.py`](../videos/record_demo_videos.py) (grabación WebM VP8 `1280×720`).
  - **Tour de usuario normal:** [`docs/videos/user-tour/README.md`](../videos/user-tour/README.md) ([`user-tour-full-flow.webm`](../videos/user-tour/user-tour-full-flow.webm)).
  - **Un vídeo dedicado por cada escenario de error (cada uno con su propio `README.md`):**
    - [`error-404`](../videos/error-404/README.md) — Ruta no encontrada (`**` / `/error/404`).
    - [`error-401`](../videos/error-401/README.md) — Acceso no autorizado, `authGuard` y preview `401`.
    - [`error-403`](../videos/error-403/README.md) — Bloqueo por 3 intentos fallidos en `Login` y `/error/403`.
    - [`error-500`](../videos/error-500/README.md) — Fallo interno HTTP `500`, saneamiento HTML y recuperación con `Retry Connection`.
    - [`error-offline`](../videos/error-offline/README.md) — Caída de red/servidor Symfony (`status 0`) en `Login`, `Nurse List` y `/error/offline`.
    - [`error-validation-conflict`](../videos/error-validation-conflict/README.md) — Validación de formularios, correo duplicado `409 Conflict`, credenciales erróneas `401` y búsqueda sin resultados `404`.
