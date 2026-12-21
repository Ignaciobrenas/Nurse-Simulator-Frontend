<div align="center">

<img src="public/nurse-logo-stacked.svg" alt="NurseSimulator Official Stacked Brand Logo" width="290" />

# Nurse Simulator — Frontend Web Application

<sub><em>Aplicación Web Frontend en Angular &amp; TypeScript para la Gestión Hospitalaria de Personal de Enfermería</em></sub>

<br />

[![Angular](https://img.shields.io/badge/Angular-22.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-179%20Tests-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](src/app/)
[![Playwright](https://img.shields.io/badge/Playwright-11%2F11%20QA%20%26%20101k%20Load-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](docs/pentesting/README.md)
[![Prettier](https://img.shields.io/badge/Prettier-3.8-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)](.prettierrc)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-4%20CI%20Pipelines-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](.github/workflows/)
[![STUCOM](<https://img.shields.io/badge/STUCOM-Pelai%20(Barcelona)-E2001A?style=for-the-badge>)](https://www.stucom.com/)
[![Course](https://img.shields.io/badge/DAW%202-2026%2F27-4B0082?style=for-the-badge)](#)

<p align="center">
  <strong>Modern Angular 22 SPA for Clinical Nursing Staff Management, Authentication, Real-Time Search &amp; Roster Supervision</strong><br />
  <sub><em>SPA moderna en Angular 22 para gestión, autenticación, búsqueda en tiempo real y supervisión de personal de enfermería · M0616 Proyecto Intermodular</em></sub>
</p>

[Full Documentation (EN)](docs/general/DOCUMENTATION_EN.md) • [Documentación Completa (ES)](docs/general/DOCUMENTACION_ES.md) • [PR07 Word Report (`.docx`)](docs/general/Nurse-Simulator-Frontend-pr07.docx) • [PR07 PDF](docs/general/Nurse-Simulator-Frontend-pr07.pdf) • [Design System (`DESIGN.md`)](DESIGN.md) • [Pentesting &amp; 100k+ Load](docs/pentesting/README.md) • [Walkthrough &amp; Error Videos](docs/videos/README.md) • [AI Guidelines (`AGENTS.md`)](AGENTS.md) • [Backend API (`Nurse-Simulator`)](https://github.com/Ignaciobrenas/Nurse-Simulator)

---

</div>

## Table of Contents

<sub><em>Índice de contenidos</em></sub>

1. [Project Overview & Full-Stack Ecosystem](#1-project-overview--full-stack-ecosystem)
2. [Brand Identity, Official Logo Suite & Design Decisions](#2-brand-identity-official-logo-suite--design-decisions)
3. [Connected Application Views (PR07)](#3-connected-application-views-pr07)
4. [Architecture, Navigation & Sequence Maps](#4-architecture-navigation--sequence-maps)
5. [Quality Assurance, Pentesting (101,006 Records), Videos & CI/CD](#5-quality-assurance-pentesting-101006-records-videos--cicd)
6. [Quickstart & Local Full-Stack Setup Instructions](#6-quickstart--local-full-stack-setup-instructions)
7. [Repository Structure Map](#7-repository-structure-map)

---

## 1. Project Overview & Full-Stack Ecosystem

<sub><em>1. Resumen del proyecto y ecosistema multi-repositorio</em></sub>

**Nurse Simulator — Frontend** is a standalone **Angular 22 + TypeScript 6** web client engineered to authenticate, register, search, inspect, update, and supervise hospital nursing staff in real time against the [`Nurse-Simulator`](https://github.com/Ignaciobrenas/Nurse-Simulator) **Symfony 7.4 REST API** and **PostgreSQL 15 / Supabase** database.

<sub><em><strong>Nurse Simulator — Frontend</strong> es la aplicación cliente desarrollada en <strong>Angular 22 y TypeScript 6</strong> para autenticar, registrar, buscar, inspeccionar, actualizar y supervisar personal de enfermería en tiempo real frente a la API REST en <strong>Symfony 7.4</strong> y <strong>PostgreSQL 15 / Supabase</strong>.</em></sub>

### Full-Stack Architecture Map

<sub><em>Mapa de arquitectura Full-Stack entre ambos repositorios</em></sub>

```mermaid
flowchart LR
    User(["Nursing Staff Browser"]) --> Angular["Nurse-Simulator-Frontend<br>Angular 22 SPA · Signals · authGuard<br>http://localhost:4200"]
    Angular -- "Dev Proxy (/api/*)<br>or Direct CORS (Prod)" --> Symfony["Nurse-Simulator<br>Symfony 7.4 REST API · PHP 8.2+<br>http://127.0.0.1:8000"]
    Symfony -- "Doctrine ORM 3.7<br>Bcrypt Hashing" --> DB[("PostgreSQL 15 / Supabase<br>101,006+ Live Nurse Records")]
    Angular -. "4 GitHub Actions" .-> CI_FE["Unit Tests · Build · Prettier/TSC · Security"]
    Symfony -. "4 GitHub Actions" .-> CI_BE["PHPUnit · Newman E2E · PSR-12 · Composer Audit"]
```

### Development Team & Ownership (PR06 & PR07)

<sub><em>Equipo de desarrollo y reparto de responsabilidades</em></sub>

| Member                     | Role & Key Contributions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Issues / PRs                                                                                                                | GitHub                                             |
| :------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------- |
| **Ignacio Breñas Muñoz**   | **Project Manager & Tech Lead**<br>• Project board governance ([Project #8](https://github.com/users/Ignaciobrenas/projects/8)), PR reviews, releases & bilingual documentation (`#6`, `#31`).<br>• **PR06:** Initial Angular 22 bootstrap (`#1`) & original Home portal (`#2`).<br>• **PR07:** 100% vector SVG Brand Identity, `DESIGN.md` & `ErrorPage` diagnostic center (`#23`); shared `Navbar`/`Footer` shell & CSS consolidation (`#22`); connected `NurseList` Management Panel with profile images (`#33`); modular `Home` hub with live search popup, 10-card preview & 2-step delete `<dialog>` (`#24`); Python + Playwright pentesting/101k load suite & 7 demo videos (`#31`). | `#1`, `#2`, `#6`, `#22`, `#23`, `#24`, `#33`, `#31`<br>(`PR #8`, `PR #9`, `PR #35`, `PR #40`, `PR #43`, `PR #50`, `PR #51`) | [@Ignaciobrenas](https://github.com/Ignaciobrenas) |
| **Christopher Roger Tito** | **Full-Stack Developer**<br>• Backend CORS configuration via `nelmio/cors-bundle` (Backend `#81`).<br>• `HttpClient`, environment URLs & `/api` dev proxy (`#20`).<br>• Frontend CI pipelines (`1-unit-tests`, `2-build`, `3-code-quality`, `#29`).<br>• `Login` screen connected to `POST /nurse/login` with `[(ngModel)]` and 3-attempt lockout (`#3`, `#32`).                                                                                                                                                                                                                                                                                                                            | `#3`, `#20`, `#29`, `#32`, Backend `#81`<br>(`PR #10`, `PR #36`, `PR #37`, `PR #38`, `PR #41`)                              | [@RogerTito455](https://github.com/RogerTito455)   |
| **Gorka Ramirez**          | **Full-Stack Developer**<br>• Unified `Nurse` class across Frontend & Backend (`#19`, Backend `#82`).<br>• Centralized `NurseService`, `AuthService` (signals + `sessionStorage`) & `authGuard` (`#21`).<br>• Logged-in `Profile` screen with view, update (`PUT`) & account deletion (`DELETE`) (`#4`, `#27`).                                                                                                                                                                                                                                                                                                                                                                             | `#4`, `#19`, `#21`, `#27`, Backend `#82`<br>(`PR #11`, `PR #34`, `PR #39`, `PR #44`, `PR #45`)                              | [@gorkarmz](https://github.com/gorkarmz)           |
| **Zehao Yin**              | **Full-Stack Developer**<br>• `Register` screen with `[(ngModel)]`, live preview & backend validation (`#25`).<br>• `Nurse Search` connected to `GET /nurse/search?q=` (`#5`, `#26`).<br>• Full Vitest unit test expansion (`179/179` tests, `#28`) & `4-security-audit` CI workflow (`#30`).                                                                                                                                                                                                                                                                                                                                                                                               | `#5`, `#25`, `#26`, `#28`, `#30`<br>(`PR #12`, `PR #42`, `PR #46`, `PR #47`, `PR #48`, `PR #49`)                            | [@zyin-08](https://github.com/zyin-08)             |

---

## 2. Brand Identity, Official Logo Suite & Design Decisions

<sub><em>2. Identidad visual, familia completa de logotipos y decisiones de diseño</em></sub>

**NurseSimulator** combines clinical hospital clarity (high-contrast white surfaces, accessible **WCAG 2.1 AA/AAA** typography, semantic status cues) with a memorable **100% pure vector SVG Nurse Pokémon mascot** shared identically across both `Nurse-Simulator-Frontend` and `Nurse-Simulator`. See the extended specification in [`DESIGN.md`](DESIGN.md).

<sub><em><strong>NurseSimulator</strong> combina la claridad clínica hospitalaria (contraste accesible WCAG 2.1 AA/AAA) con una mascota oficial Pokémon Enfermera 100 % vectorial (.svg) compartida entre ambos repositorios.</em></sub>

### 2.1. Official Logo, Wordmark, Favicon & Avatar Suite

<sub><em>Familia oficial de logotipos, wordmarks, favicon y avatares del proyecto</em></sub>

| Asset                           |                                             Preview                                              | Path                                                                                     | Design Role & Usage                                                                                        |
| :------------------------------ | :----------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| **Stacked Vertical Lockup**     |    <img src="public/nurse-logo-stacked.svg" alt="NurseSimulator Stacked Logo" width="145" />     | [`public/nurse-logo-stacked.svg`](public/nurse-logo-stacked.svg)                         | Hero cover mark for `README.md`, `DESIGN.md`, presentations, and splash screens.                           |
| **Horizontal Wordmark (Light)** |   <img src="public/nurse-logo-wordmark.svg" alt="NurseSimulator Wordmark Light" width="240" />   | [`public/nurse-logo-wordmark.svg`](public/nurse-logo-wordmark.svg)                       | Custom `<path>` rounded lettering with ECG pulse for white/mint headers and documentation.                 |
| **Horizontal Wordmark (Dark)**  | <img src="public/nurse-logo-wordmark-dark.svg" alt="NurseSimulator Wordmark Dark" width="240" /> | [`public/nurse-logo-wordmark-dark.svg`](public/nurse-logo-wordmark-dark.svg)             | High-contrast wordmark for deep pine `#114F4E` surfaces (`Navbar` desktop & `Login` brand panel).          |
| **Official Circular Emblem**    |       <img src="public/nurse-logo.svg" alt="NurseSimulator Circular Emblem" width="76" />        | [`public/nurse-logo.svg`](public/nurse-logo.svg)                                         | Compact isotipo for mobile `<picture>` navbar (`<= 860px`), shared `Footer`, and institutional badges.     |
| **Vector & ICO Favicon**        |             <img src="public/favicon.svg" alt="NurseSimulator Favicon" width="48" />             | [`public/favicon.svg`](public/favicon.svg)<br>[`public/favicon.ico`](public/favicon.ico) | Reinforced stroke micro-emblem loaded in `src/index.html` alongside `apple-touch-icon` (`nurse-logo.png`). |
| **Roster Banner Mascot**        |           <img src="public/nurse-list.svg" alt="Nurse List Illustration" width="76" />           | [`public/nurse-list.svg`](public/nurse-list.svg)                                         | Clinical directory hero illustration in `NurseList`, guest `Home` card, and preview footer.                |
| **Default Nurse Avatar**        |       <img src="public/nurse-silhouette.svg" alt="Nurse Profile Silhouette" width="68" />        | [`public/nurse-silhouette.svg`](public/nurse-silhouette.svg)                             | Deterministic avatar slot #1 (`Nurse.profileImageUrl`) across roster cards, tables, and profiles.          |
| **Staff Access Avatar**         |             <img src="public/user-avatar.svg" alt="User Access Avatar" width="68" />             | [`public/user-avatar.svg`](public/user-avatar.svg)                                       | Login portal card avatar (`data-testid="login-avatar"`) and deterministic avatar slot #2.                  |

### 2.2. Architectural & Visual Design Decisions (ADR Summary)

<sub><em>Decisiones clave de arquitectura y diseño (por qué se construyó así)</em></sub>

| Decision                                                       | Rationale & Engineering Trade-off                                                                                                                                                        | Measurable Impact                                                                                                                             |
| :------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| **100% Pure Vector `.svg` Asset System**                       | Eliminates raster pixelation and OS font-substitution drift by tracing wordmarks to `<path>` curves with clean cubic paths (zero `clipPath` ID collisions).                              | `4–7 KB` per icon; instant load and razor-sharp rendering from `16×16` favicon to 4K displays.                                                |
| **Clinical Mint & Deep Pine Palette (`--ns-*`)**               | Replaces generic hospital blue with a calm clinical mint canvas (`#F1FAF6`) anchored by deep pine-teal (`#114F4E`) for authoritative hierarchy and zero eye fatigue.                     | **WCAG 2.1 AAA** primary text (`13.8:1`) and buttons (`9.1:1`); **AA** emerald accents (`5.3:1`).                                             |
| **Centralized Base CSS + Shared Layout Shell (`#22`)**         | Extracted duplicated headers and styles into `<app-navbar />`, `<app-footer />`, and `src/styles.css` with a single `<main id="main-content">` landmark and skip-link.                   | Every component stylesheet stays strictly under Angular's `4 kB` `anyComponentStyle` budget (**0 warnings**).                                 |
| **Angular 22 Signals + 24-Card Pagination (`#33`)**            | Computes filtering, sorting (`ID ↑`, `A–Z`, `Z–A`), and pagination reactively in signals while capping rendered DOM cards at `12 / 24 / 48` rows.                                        | Verified live on **101,006 real Supabase nurses** (`9.41 MB` JSON): quick filter in **`26.63 ms`**, DOM capped at `24` cards (`4,209` pages). |
| **Zero-Password Exposure & `authGuard` Gating (`#21`, `#24`)** | `Nurse.fromJson()` strips password fields; `AuthService` persists only `{ id, name, email }` in `sessionStorage`; guest Home fires `0` backend API calls.                                | Verified by Playwright `SEC-01..SEC-03`: **0 password/Bcrypt hash leaks** across `101,006` records.                                           |
| **`/api` Proxy Prefix + Production CORS (`#20`, `#81`)**       | Uses `/api` (not `/nurse`) in `proxy.conf.json` so browser reloads on Angular routes like `/nurse-list` never collide with Symfony endpoints; production calls use `nelmio/cors-bundle`. | Seamless local DX (`npm start`) and zero-collision SPA deep linking.                                                                          |
| **Native `<dialog>` 2-Step Safe Deletion (`#24`)**             | Uses native HTML `<dialog closedby="any">` (with pointer fallback for Safari) and defaults focus to **Cancel** before invoking `DELETE /nurse/{id}`.                                     | Prevents accidental account/staff deletion; handles self-delete via automatic sign-out.                                                       |

### 2.3. Color Tokens & WCAG Contrast Matrix (`src/styles.css`)

<sub><em>Sistema de tokens cromáticos globales y contraste WCAG</em></sub>

| Token CSS                                       |          Hex          | Role in Interface                                                   | Contrast / Notes                    |
| :---------------------------------------------- | :-------------------: | :------------------------------------------------------------------ | :---------------------------------- |
| `--ns-pine` / `--ns-green-strong`               |       `#114F4E`       | Brand outline, primary buttons, dark headers, `:focus-visible` ring | **9.1 : 1** on `#FFFFFF` (AAA)      |
| `--ns-pine-deep` / `--ns-green-hover`           |       `#0B3736`       | Primary button `:hover` and deep hero gradients                     | **12.4 : 1** on `#FFFFFF` (AAA)     |
| `--ns-emerald` / `--ns-green`                   |       `#147A63`       | Eyebrow labels, interactive links, clinical indicators              | **5.3 : 1** on `#FFFFFF` (AA)       |
| `--ns-mint` / `--ns-mint-light`                 | `#60D3A8` / `#BCEAD8` | Signature mascot mint, accent borders, active highlights            | Brand identity accent               |
| `--ns-bg` / `--ns-surface`                      | `#F1FAF6` / `#FFFFFF` | Calm clinical page canvas and elevated card/form surfaces           | High readability                    |
| `--ns-text` / `--ns-text-muted`                 | `#0D2E2D` / `#3F615C` | Primary headings/body copy and secondary clinical metadata          | **13.8 : 1** & **6.4 : 1** (AAA/AA) |
| `--ns-success-*` (`200`, `201`)                 | `#E3F7EF` / `#0E5643` | Login success, nurse created, profile updated confirmations         | Semantic positive state             |
| `--ns-amber-*` (`401`, `409`, Lockout)          | `#FEF5DC` / `#854D0E` | Duplicate email conflict, auth warnings, 3-attempt login lockout    | Semantic caution state              |
| `--ns-danger-*` (`400`, `422`, `500`, `DELETE`) | `#FDE8E6` / `#991B1B` | Validation errors, server failures, destructive account removal     | Semantic critical state             |

### 2.4. Complete 30-Icon Nurse Pokémon Visual System (`public/icons/`)

<sub><em>Catálogo completo de los 30 iconos vectoriales SVG diseñados para cada módulo</em></sub>

|                                     CRUD & Inspection (6)                                      |                                                                                                |                                                                                                       |                                                                                                |                                                                                                         |                                                                                                |
| :--------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: |
| <img src="public/icons/crud-create.svg" width="48" alt="Create" /><br><sub>`crud-create`</sub> | <img src="public/icons/crud-search.svg" width="48" alt="Search" /><br><sub>`crud-search`</sub> | <img src="public/icons/inspect-detail.svg" width="48" alt="Inspect" /><br><sub>`inspect-detail`</sub> | <img src="public/icons/crud-update.svg" width="48" alt="Update" /><br><sub>`crud-update`</sub> | <img src="public/icons/crud-delete-doc.svg" width="48" alt="Discard" /><br><sub>`crud-delete-doc`</sub> | <img src="public/icons/crud-delete.svg" width="48" alt="Delete" /><br><sub>`crud-delete`</sub> |

|                                       Alerts, Notices & Status (8)                                       |                                                                                                     |                                                                                                     |                                                                                                  |                                                                                                           |                                                                                                             |                                                                                                     |                                                                                                  |
| :------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------: |
| <img src="public/icons/notification-bell.svg" width="44" alt="Bell" /><br><sub>`notification-bell`</sub> | <img src="public/icons/alert-success.svg" width="44" alt="Success" /><br><sub>`alert-success`</sub> | <img src="public/icons/alert-warning.svg" width="44" alt="Warning" /><br><sub>`alert-warning`</sub> | <img src="public/icons/alert-urgent.svg" width="44" alt="Urgent" /><br><sub>`alert-urgent`</sub> | <img src="public/icons/alert-megaphone.svg" width="44" alt="Megaphone" /><br><sub>`alert-megaphone`</sub> | <img src="public/icons/broadcast-notice.svg" width="44" alt="Broadcast" /><br><sub>`broadcast-notice`</sub> | <img src="public/icons/notices-hub.svg" width="44" alt="Notices Hub" /><br><sub>`notices-hub`</sub> | <img src="public/icons/help-empty.svg" width="44" alt="Help Empty" /><br><sub>`help-empty`</sub> |

|                     Authentication, Profiles, Clinical Operations & Support (16)                     |                                                                                                        |                                                                                                   |                                                                                                          |                                                                                                        |                                                                                                            |                                                                                                            |                                                                                                        |
| :--------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: |
| <img src="public/icons/auth-security.svg" width="44" alt="Security" /><br><sub>`auth-security`</sub> |  <img src="public/icons/nurse-profile.svg" width="44" alt="Profile" /><br><sub>`nurse-profile`</sub>   | <img src="public/icons/profile-photo.svg" width="44" alt="Photo" /><br><sub>`profile-photo`</sub> |    <img src="public/icons/contact-email.svg" width="44" alt="Email" /><br><sub>`contact-email`</sub>     |   <img src="public/icons/ward-metrics.svg" width="44" alt="Metrics" /><br><sub>`ward-metrics`</sub>    |    <img src="public/icons/ward-location.svg" width="44" alt="Location" /><br><sub>`ward-location`</sub>    |   <img src="public/icons/shift-schedule.svg" width="44" alt="Schedule" /><br><sub>`shift-schedule`</sub>   | <img src="public/icons/shift-calendar.svg" width="44" alt="Calendar" /><br><sub>`shift-calendar`</sub> |
|   <img src="public/icons/staff-chat.svg" width="44" alt="Staff Chat" /><br><sub>`staff-chat`</sub>   | <img src="public/icons/handover-notes.svg" width="44" alt="Handover" /><br><sub>`handover-notes`</sub> | <img src="public/icons/record-add.svg" width="44" alt="Record Add" /><br><sub>`record-add`</sub>  | <img src="public/icons/settings-config.svg" width="44" alt="Settings" /><br><sub>`settings-config`</sub> | <img src="public/icons/files-download.svg" width="44" alt="Download" /><br><sub>`files-download`</sub> | <img src="public/icons/medical-supplies.svg" width="44" alt="Supplies" /><br><sub>`medical-supplies`</sub> | <img src="public/icons/pharmacy-discard.svg" width="44" alt="Pharmacy" /><br><sub>`pharmacy-discard`</sub> | <img src="public/icons/system-support.svg" width="44" alt="Support" /><br><sub>`system-support`</sub>  |

### 2.5. Complete 6-Scene Diagnostic & HTTP Error Illustrations (`public/illustrations/`)

<sub><em>Las 6 ilustraciones escénicas SVG para páginas de error HTTP y estados vacíos</em></sub>

|                                                  `404` Route Not Found                                                  |                                                      `401` Auth Required                                                       |                                                 `403` Restricted / Locked                                                 |
| :---------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------: |
| <img src="public/illustrations/error-404.svg" width="230" alt="Error 404" /><br><sub>`/error/404` & wildcard `**`</sub> | <img src="public/illustrations/error-401.svg" width="230" alt="Error 401" /><br><sub>`/error/401` & guest locked preview</sub> | <img src="public/illustrations/error-403.svg" width="230" alt="Error 403" /><br><sub>`/error/403` & lockout context</sub> |

|                                                   `500` Internal Server Error                                                    |                                                            `Offline` API Unreachable                                                            |                                                         `0` Empty / No Matches                                                          |
| :------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------: |
| <img src="public/illustrations/error-500.svg" width="230" alt="Error 500" /><br><sub>`/error/500` & sanitized `5xx` alerts</sub> | <img src="public/illustrations/error-offline.svg" width="230" alt="Error Offline" /><br><sub>`/error/offline` & network loss (`status 0`)</sub> | <img src="public/illustrations/empty-state.svg" width="230" alt="Empty State" /><br><sub>Empty roster & `404` zero search matches</sub> |

---

## 3. Connected Application Views (PR07)

<sub><em>3. Pantallas principales conectadas a la API REST en vivo</em></sub>

### 3.1. Home Hub (`/home`) — Live Search, 10-Card Preview & Safe Delete (`#24`)

<sub><em>Portal principal modular con buscador en vivo, vista previa de 10 enfermeros y borrado seguro en 2 pasos</em></sub>

- **Components:** `Home`, `HomeSearchBar` (`250 ms` debounce -> `GET /nurse/search?q=`), `HomeNursePreview` (`HOME_NURSE_PREVIEW_LIMIT = 10`, `+N more -> /nurse-list`), and `HomeNurseDialog` (native `<dialog>` with `'inspect' | 'delete' | 'pick-delete'` modes).
- **Security Gating:** Unauthenticated guests trigger zero API requests and see a locked `401` preview + auth-required search popup.

|                           Desktop (`1440×900`, Authenticated)                            |                                Tablet (`768×1024`)                                |                                Mobile (`390×844`)                                 |
| :--------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------: |
| <img src="docs/screens/home/home-api-auth-desktop.png" alt="Home Desktop" width="320" /> | <img src="docs/screens/home/home-api-tablet.png" alt="Home Tablet" width="210" /> | <img src="docs/screens/home/home-api-mobile.png" alt="Home Mobile" width="125" /> |

|                              Guest Mode (`401` Protected)                               |                            Live Search Popup (`GET /nurse/search`)                             |                                  10-Nurse Preview Grid                                   |                                     2-Step Delete `<dialog>`                                     |
| :-------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------: |
| <img src="docs/screens/home/home-api-guest-desktop.png" alt="Home Guest" width="205" /> | <img src="docs/screens/home/home-api-search-results.png" alt="Home Live Search" width="205" /> | <img src="docs/screens/home/home-api-auth-preview.png" alt="Home Preview" width="205" /> | <img src="docs/screens/home/home-api-delete-confirm.png" alt="Home Delete Dialog" width="205" /> |

### 3.2. Nurse Registration (`/register`) & Staff Login (`/login`) (`#25`, `#32`)

<sub><em>Alta de personal (`POST /nurse`) y autenticación con gestión de sesión (`POST /nurse/login`)</em></sub>

- **`Register`:** `[(ngModel)]` form with live staff badge preview, real-time password strength checklist, and `409 Conflict` duplicate email handling.
- **`Login`:** Authenticates by nurse name or email, stores sanitized `{ id, name, email }` in `AuthService`, redirects to `/nurse-list`, locks the form after 3 failed attempts (`400`/`401`), and distinguishes server outages (`status 0`) without consuming attempts.

|                                  Register (`POST /nurse`)                                   |                              Login (`POST /nurse/login`)                               |                              Login Lockout (3 Failures)                              |                            Login Success (`Navbar` Synced)                             |
| :-----------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------: |
| <img src="docs/screens/register/register-desktop.png" alt="Register Desktop" width="205" /> | <img src="docs/screens/login/login-api-desktop.png" alt="Login Desktop" width="205" /> | <img src="docs/screens/login/login-api-locked.png" alt="Login Locked" width="205" /> | <img src="docs/screens/login/login-api-success.png" alt="Login Success" width="205" /> |

### 3.3. Nurse List Management Panel (`/nurse-list`) (`#33`)

<sub><em>Panel de gestión conectado a `GET /nurse/index` con imágenes de perfil y paginación escalable</em></sub>

- Verified live against **101,006 real nurses** from Supabase PostgreSQL with deterministic profile avatars (`Nurse.profileImageUrl`), KPI summary banner, real-time quick filter (`26.63 ms`), sorting (`ID ↑`, `A–Z`, `Z–A`), **Cards / Table** view toggle, smart pagination (`12 / 24 / 48` rows), sticky Record Inspector (`Copy Email`), and HTML `5xx` error sanitization.

|                                Desktop (`1440×900`, Cards + Inspector)                                |                                            Table View Mode                                             |                               Quick Filter (`Garcia`) + `A–Z` + `Copied ✓`                               |                                       Backend Offline State                                       |
| :---------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-list/nurse-list-api-desktop.png" alt="Nurse List Desktop" width="205" /> | <img src="docs/screens/nurse-list/nurse-list-api-table-view.png" alt="Nurse List Table" width="205" /> | <img src="docs/screens/nurse-list/nurse-list-api-filter-sort.png" alt="Nurse List Filter" width="205" /> | <img src="docs/screens/nurse-list/nurse-list-api-error.png" alt="Nurse List Error" width="205" /> |

### 3.4. Nurse Search (`/nurse-search`), My Profile (`/profile`), Layout & Diagnostic Center (`#26`, `#27`, `#22`, `#23`)

<sub><em>Búsqueda dedicada, gestión de perfil propio, layout compartido responsive y centro diagnóstico</em></sub>

|                                     Nurse Search (`GET /nurse/search`)                                      |                              My Profile (`PUT` & `DELETE`)                               |                                     Shared Mobile Navbar (`#22`)                                      |                                Diagnostic Center `/error/404` (`#23`)                                |
| :---------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------: |
| <img src="docs/screens/nurse-search/nurse-search-api-desktop.png" alt="Nurse Search Desktop" width="215" /> | <img src="docs/screens/profile/profile-desktop.png" alt="Profile Desktop" width="215" /> | <img src="docs/screens/brand-layout/layout-navbar-mobile-menu.png" alt="Mobile Navbar" width="115" /> | <img src="docs/screens/brand-layout/error-404-desktop.png" alt="Diagnostic Error 404" width="215" /> |

---

## 4. Architecture, Navigation & Sequence Maps

<sub><em>4. Mapas de navegación SPA, arquitectura de componentes y diagramas de secuencia</em></sub>

### 4.1. SPA Route & Auth Guard Map (`src/app/app.routes.ts`)

<sub><em>Mapa de rutas SPA y protección con `authGuard`</em></sub>

```mermaid
flowchart LR
    Root["/ (root)"] -->|redirectTo| Home["/home · Home Hub"]
    Home <-->|Public| Register["/register · Register (POST /nurse)"]
    Register <-->|Redirect after 201| Login["/login · Login (POST /nurse/login)"]
    Home <-->|Public| Login
    Login -->|Session active| List["/nurse-list · authGuard"]
    Home <-->|authGuard| List
    Home <-->|authGuard| Search["/nurse-search · authGuard"]
    Home <-->|authGuard| Profile["/profile · authGuard"]
    Home -.->|"/error/:code & **"| Error["ErrorPage · 404 / 401 / 403 / 500 / Offline"]
```

### 4.2. Component, Shared Layout & Service Architecture

<sub><em>Arquitectura modular de componentes standalone, layout y servicios</em></sub>

```mermaid
graph TD
    App["App Shell (app.component.html)<br>Skip-Link · Navbar · main · Footer"] --> Home["Home<br>HomeSearchBar · HomeNursePreview · HomeNurseDialog"]
    App --> Register["Register<br>ngModel + Live Preview"]
    App --> Login["Login<br>ngModel + 3-Attempt Lockout"]
    App --> List["NurseList<br>Cards/Table + Pagination + Inspector"]
    App --> Search["NurseSearch<br>Live Search + Quick Chips"]
    App --> Profile["Profile<br>View + Update + Delete Account"]
    App --> Error["ErrorPage<br>5 Diagnostic Scenarios + Wildcard"]

    Model["models/nurse.model.ts<br>Nurse Class + NURSE_AVATAR_ASSETS"] --> Services["services/ & guards/<br>NurseService · AuthService · authGuard"]
    Services --> Home
    Services --> Register
    Services --> Login
    Services --> List
    Services --> Search
    Services --> Profile
    Brand["styles.css (--ns-*) + public/ 44 SVGs"] -.-> App
```

### 4.3. End-to-End Authentication, Search & Delete Sequence

<sub><em>Secuencia completa de autenticación, búsqueda en vivo y borrado seguro</em></sub>

```mermaid
sequenceDiagram
    actor U as Nursing Staff
    participant UI as Angular SPA (Login / Home / NurseList)
    participant Svc as NurseService & AuthService
    participant API as Symfony 7.4 REST API
    participant DB as PostgreSQL 15 / Supabase

    U->>UI: Sign in (name or email + password)
    UI->>Svc: login(username, password)
    Svc->>API: POST /api/nurse/login
    API->>DB: Verify credentials (Bcrypt)
    API-->>Svc: 200 OK { success, id, name, email } (no password)
    Svc->>Svc: setSession(nurse) -> signal + sessionStorage
    UI-->>U: Redirect to /nurse-list & unlock Home workspace

    U->>UI: Open /home -> type "Garcia" (250ms debounce)
    UI->>Svc: search("Garcia") & getAll()
    Svc->>API: GET /api/nurse/search?q=Garcia & GET /api/nurse/index
    API-->>UI: Live matches + 10-card preview (101,006 total)

    U->>UI: Delete Nurse -> Pick -> Confirm in <dialog>
    UI->>Svc: delete(id)
    Svc->>API: DELETE /api/nurse/{id}
    API->>DB: Remove record (FK check)
    API-->>UI: 200 OK -> Update list or auto-logout if self-delete
```

---

## 5. Quality Assurance, Pentesting (101,006 Records), Videos & CI/CD

<sub><em>5. Aseguramiento de calidad, pentesting, pruebas de carga (101.006 registros), vídeos y CI/CD</em></sub>

### 5.1. Automated Pentesting, E2E & High-Volume Load Testing (`docs/pentesting/`)

<sub><em>Suite reproducible en Python + Playwright probada al máximo contra 101.006 registros reales</em></sub>

Full report & reproducible scripts: **[`docs/pentesting/README.md`](docs/pentesting/README.md)** ([`run_full_qa_suite.py`](docs/pentesting/run_full_qa_suite.py), [`seed_load_dataset.py`](docs/pentesting/seed_load_dataset.py), [`run_multi_session_test.py`](docs/pentesting/run_multi_session_test.py), [`qa_report.json`](docs/pentesting/qa_report.json), [`multi_session_report.json`](docs/pentesting/multi_session_report.json)) and direct Symfony API security & ApacheBench level load audit (**[`docs/pentesting/backend-api-audit/README.md`](docs/pentesting/backend-api-audit/README.md)** by `@RogerTito455`).

| Verification Pillar                                        |    Result    | Verified Highlights                                                                                                                                                                                                               |
| :--------------------------------------------------------- | :----------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Security & Access Control (`SEC-01`–`SEC-05`)**          | **5/5 PASS** | `authGuard` redirects, `0` guest API calls, `0` password/Bcrypt leaks across `101,006` records, XSS literal escaping (`0` alerts) & SQLi rejection (`0` HTTP `5xx`), 3-attempt Login lockout.                                     |
| **Full-Stack E2E (`E2E-01`–`E2E-03`)**                     | **3/3 PASS** | All 6 SVG error scenes, responsive mobile navbar + `Escape` dismiss, complete live CRUD (`POST` -> `Login` -> `Nurse List` -> `Home` -> `Search` -> `PUT` -> `DELETE` + cleanup).                                                 |
| **Concurrent Load & 101k UI Stress (`LOAD-01`–`LOAD-03`)** | **3/3 PASS** | `60/60` concurrent HTTP requests (`100%` OK, 5 workers), `12` rapid SPA transitions (`46.23 ms` avg, `0` errors), and **101,006 live Supabase nurses** (`9.41 MB` JSON) rendered in `1.39 s` with **`26.63 ms`** quick filtering. |
| **Multi-Session Concurrency (`MS-01`–`MS-04`)**            | **4/4 PASS** | 3 isolated Chromium contexts authenticated simultaneously (`PUT 200 OK`, `101k` live roster, parallel search & isolated `Logout` -> `authGuard` with `0` cross-session bleed).                                                    |
| **Direct Symfony API Audit & Load Levels (`S1`–`S9`)**     | **Audited**  | ApacheBench Levels 1–5 (`1.45` -> `45.41 req/s`, `×30` gain with 8 workers + persistent Doctrine) and transparent backend hardening roadmap (`S1`–`S9`).                                                                          |

### 5.2. User Tour & Individual Error Simulation Videos (`docs/videos/`)

<sub><em>Grabaciones en vídeo WebM (1280×720) con guía independiente en cada carpeta</em></sub>

Master catalog & recorder script: **[`docs/videos/README.md`](docs/videos/README.md)** ([`record_demo_videos.py`](docs/videos/record_demo_videos.py)).

- **Normal User Full Tour:** [`docs/videos/user-tour/README.md`](docs/videos/user-tour/README.md) (`Home` -> `Register` -> `Login` -> `Nurse List 101k` -> `Home Search & <dialog>` -> `Nurse Search` -> `Profile Update & Delete`).
- **Individual Error Simulation Videos (1 dedicated video + `README.md` each):** [`error-404`](docs/videos/error-404/README.md) • [`error-401`](docs/videos/error-401/README.md) • [`error-403`](docs/videos/error-403/README.md) • [`error-500`](docs/videos/error-500/README.md) • [`error-offline`](docs/videos/error-offline/README.md) • [`error-validation-conflict`](docs/videos/error-validation-conflict/README.md).

### 5.3. Continuous Integration Pipelines (`.github/workflows/`)

<sub><em>Pipelines obligatorios de GitHub Actions en cada push y Pull Request hacia `staging` y `main`</em></sub>

| Workflow               | File                                                             | Automated Checks                                                               |
| :--------------------- | :--------------------------------------------------------------- | :----------------------------------------------------------------------------- |
| **1 - Unit Tests**     | [`1-unit-tests.yml`](.github/workflows/1-unit-tests.yml)         | `npm ci` + `npm run test:ci` (**16 spec files, 179/179 Vitest tests**).        |
| **2 - Build**          | [`2-build.yml`](.github/workflows/2-build.yml)                   | `npm ci` + `npm run build` (strict TypeScript + Angular `4 kB` style budgets). |
| **3 - Code Quality**   | [`3-code-quality.yml`](.github/workflows/3-code-quality.yml)     | `npm ci` + `npm run format:check` (Prettier) + `tsc --noEmit` (app & specs).   |
| **4 - Security Audit** | [`4-security-audit.yml`](.github/workflows/4-security-audit.yml) | `npm audit`, lockfile consistency, and `.env` leak prevention.                 |
| **Protect Main**       | [`protect-main.yml`](.github/workflows/protect-main.yml)         | Restricts `main` updates exclusively to reviewed promotions from `staging`.    |

---

## 6. Quickstart & Local Full-Stack Setup Instructions

<sub><em>6. Instrucciones de instalación, ejecución Full-Stack y verificación</em></sub>

### Prerequisites

<sub><em>Requisitos previos</em></sub>

- **Node.js `20+` (LTS)** & **`npm 11+`**
- Running **[`Nurse-Simulator`](https://github.com/Ignaciobrenas/Nurse-Simulator)** Symfony backend on `http://127.0.0.1:8000`
- _(Optional for QA/Videos)_ **Python `3.11+`** & **Playwright**

### Environment & Proxy Configuration

<sub><em>Configuración de entornos y proxy `/api`</em></sub>

| Mode                             | Environment File                              | `apiUrl`                | Transport to Symfony                                             |
| :------------------------------- | :-------------------------------------------- | :---------------------- | :--------------------------------------------------------------- |
| **Development (`npm start`)**    | `src/environments/environment.development.ts` | `/api`                  | Angular Dev Proxy (`proxy.conf.json`) -> `http://127.0.0.1:8000` |
| **Production (`npm run build`)** | `src/environments/environment.ts`             | `http://localhost:8000` | Direct cross-origin HTTP permitted by Symfony CORS (`#81`)       |

### Run Full-Stack Locally

<sub><em>Arranque local completo (Backend + Frontend + Tests + Suite Playwright)</em></sub>

```bash
# Terminal 1 — Start Symfony Backend (Nurse-Simulator repo)
cd Nurse-Simulator
composer install
php -S 127.0.0.1:8000 -t public

# Terminal 2 — Install & Start Angular Frontend (this repo)
git clone https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend.git
cd Nurse-Simulator-Frontend
npm install
npm start                    # http://localhost:4200 (proxy /api -> 127.0.0.1:8000)

# Quality & Verification Commands
npm run build                # Production bundle + strict budget checks
npm run test:ci              # 16 files / 179 Vitest unit tests
npm run format:check         # Prettier style verification

# Reproducible Pentesting, E2E & 101k Load Suite (Python + Playwright)
pip install -r docs/pentesting/requirements.txt
playwright install chromium
python docs/pentesting/run_full_qa_suite.py --base-url http://localhost:4200
```

---

## 7. Repository Structure Map

<sub><em>7. Mapa de estructura del repositorio</em></sub>

```text
Nurse-Simulator-Frontend/
├── .github/
│   ├── workflows/                      # 1-unit-tests, 2-build, 3-code-quality, 4-security-audit, protect-main
│   └── pull_request_template.md        # Official Pull Request checklist
├── docs/
│   ├── ci/                             # GitHub Actions green run evidences (#29)
│   ├── general/
│   │   ├── DOCUMENTACION_ES.md         # Complete technical report (Spanish)
│   │   ├── DOCUMENTATION_EN.md         # Complete technical report (English)
│   │   └── Nurse-Simulator-Frontend-pr0{6,7}.{docx,pdf}  # Official PR06 & PR07 Word/PDF deliverables
│   ├── pentesting/                     # Python + Playwright QA, security, 101k load & multi-session (#31)
│   │   ├── README.md                   # Reproducible instructions & verified metrics (11/11 + 4/4 PASS)
│   │   ├── run_full_qa_suite.py        # Security + E2E + concurrent HTTP + 101k UI stress script
│   │   ├── run_multi_session_test.py   # 3-session isolated Chromium concurrency verification script
│   │   ├── seed_load_dataset.py        # PostgreSQL COPY 100,000-row generator & cleanup script
│   │   ├── qa_report.json              # Last verified QA execution telemetry
│   │   ├── multi_session_report.json   # Verified 3-session concurrency report
│   │   └── backend-api-audit/          # Direct Symfony API audit (S1–S9) & ApacheBench levels 1–5
│   ├── screens/                        # Organized desktop/tablet/mobile & state captures
│   │   ├── api-proxy/                  # Proxy & HttpClient verification (#20)
│   │   ├── brand-layout/               # Shared Navbar, Footer & Diagnostic ErrorPage (#22, #23)
│   │   ├── home/                       # Home PR06 & PR07 home-api-* captures (#2, #24)
│   │   ├── login/                      # Login PR06 & PR07 login-api-* captures (#3, #32)
│   │   ├── nurse-list/                 # Nurse List PR06 & PR07 nurse-list-api-* captures (#4, #33)
│   │   ├── nurse-search/               # Nurse Search PR06 & PR07 nurse-search-api-* captures (#5, #26)
│   │   ├── profile/                    # Profile view, update & delete captures (#27)
│   │   └── register/                   # Registration validation & conflict captures (#25)
│   └── videos/                         # User tour + 6 individual error simulation videos (#31)
│       ├── README.md                   # Master video index & recording instructions
│       ├── record_demo_videos.py       # Reproducible Playwright WebM video recorder
│       ├── user-tour/                  # Full normal-user flow video + README
│       └── error-{404,401,403,500,offline,validation-conflict}/
├── public/                             # 44 vector SVG brand assets + legacy fallbacks (#23)
│   ├── nurse-logo{,-wordmark,-wordmark-dark,-stacked}.svg
│   ├── favicon.{svg,ico}, nurse-list.svg, nurse-silhouette.svg, user-avatar.svg
│   ├── icons/                          # 30 custom Nurse Pokémon SVG icons
│   └── illustrations/                  # 6 scenic HTTP error & empty-state SVG illustrations
├── src/
│   ├── app/
│   │   ├── components/                 # home (+3 subcomponents), register, login, nurse-list, nurse-search, profile, error-page
│   │   ├── guards/                     # auth.guard.ts (#21)
│   │   ├── layout/                     # Shared standalone navbar/ & footer/ (#22)
│   │   ├── models/                     # Unified Nurse class + deterministic profileImageUrl (#19, #33)
│   │   ├── services/                   # NurseService & AuthService (#21)
│   │   └── app.{component,config,routes}.ts
│   ├── environments/                   # environment.ts & environment.development.ts (#20)
│   └── styles.css                      # Global --ns-* design tokens & shared clinical utilities
├── AGENTS.md                           # Shared multi-repo engineering & AI rules
├── DESIGN.md                           # Full brand identity & SVG design specification
├── proxy.conf.json                     # Angular dev proxy (/api -> Symfony 127.0.0.1:8000)
└── README.md
```

---

<div align="center">
  <img src="public/nurse-logo-wordmark.svg" alt="NurseSimulator Wordmark" width="220" /><br />
  <sub><strong>Nurse Simulator Ecosystem</strong> · Developed by Ignacio Breñas, Christopher Roger Tito, Gorka Ramirez &amp; Zehao Yin · STUCOM Pelai (Barcelona) · DAW 2 (2026/27)</sub><br />
  <sub><em>Ecosistema Nurse Simulator · Desarrollado por el equipo de 2º DAW · STUCOM Pelai (Barcelona) · Curso 2026/27</em></sub>
</div>
