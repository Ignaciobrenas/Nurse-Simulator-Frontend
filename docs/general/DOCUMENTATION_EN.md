# Nurse Simulator Frontend — Technical Documentation (PR06)

> **M0616 - Intermodular Project | DAW 2 (Academic Year 2026/2027)**  
> **Institution:** STUCOM Pelai (Barcelona)  
> **Practice:** PR06 — Intro to Front-End (Angular & TypeScript)  
> **Authors:** Ignacio Breñas Muñoz, Christopher Roger Tito Farez, Gorka Ramirez, Zehao Yin  
> **Repository:** [https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend)

---

## 1. Project Overview & Team

**Nurse Simulator Frontend** is the web client application built with **Angular** and **TypeScript** to display and navigate between the core screens of the **Nurse Simulator** hospital management system.

Following the **PR06 specification (`pr06_daw_front_end.pdf`)**, the goal of this phase is to build each screen as an independent component with its own `.html` file, configure bidirectional navigation across views, and apply Angular's modern control flow (`@if` / `@switch` and `@for`), `(click)` interactions, and iconography **without connecting to the backend API**.

### Development Team & Screen Ownership

| Member | GitHub | Prefix | PR06 Responsibility | Issue |
| :--- | :--- | :--- | :--- | :--- |
| **Ignacio Breñas Muñoz** | `@Ignaciobrenas` | `ibrenas` | Initial Angular setup & base routing + **Home** screen | [#1](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/1), [#2](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/2) |
| **Christopher Roger Tito Farez** | `@RogerTito455` | `rtito` | Nurse **Login** validation screen | [#3](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/3) |
| **Gorka Ramirez** | `@gorkarmz` | `gramirez` | **Registered Nurses List** screen | [#4](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/4) |
| **Zehao Yin** | `@zyin-08` | `zyin-08` | **Nurse Search** by name (3 simulated results) | [#5](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/5) |
| **All team members** | — | — | Joint technical documentation and in-person review | [#6](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/6) |

---

## 2. Tech Stack & Conventions

- **Framework:** Angular `^22.2.0` (standalone components, `@if` / `@switch` / `@for` control flow, `RouterOutlet`, `RouterLink`)
- **Language:** TypeScript `~6.0.2` (strict compiler options in `tsconfig.json`)
- **Testing:** Vitest `^5.0.0` (`ng test`) with `jsdom` `^30.0.0`
- **Formatting:** Prettier `^3.8.1` (`.prettierrc`: `singleQuote: true`, `printWidth: 100`, `angular` parser for `*.html`) and `.editorconfig` (2 spaces, UTF-8)

---

## 3. Git Workflow & Project Board

Development follows the **Issue -> Linked Branch -> Pull Request -> `staging` -> `main`** flow tracked on [Nurse Simulator´s Project (#8)](https://github.com/users/Ignaciobrenas/projects/8):

1. Every issue uses a dedicated linked branch (`<issue-number>-<slug>`) created from `staging`.
2. Commits follow `<user>/<Type>: <concise description in English> #<issue>`.
3. Changes are integrated into `staging` via reviewed Pull Requests linked to both their branch and issue.

---

## 4. Official Angular Tutorial Exercises (Deliverable 1.a)

Following the specification (`angular.dev/tutorials` -> *Learn Angular*), the 10 yellow-marked tutorial exercises cover the foundations later applied to the shared project:

| # | Exercise (`angular.dev/tutorials`) | Core Concept Applied in Nurse Simulator | Status |
| :-: | :--- | :--- | :---: |
| 1 | *Anatomy of a Component* | `@Component` decorator, `selector`, `templateUrl`, `styleUrl` | [ ] |
| 2 | *Updating the component* | Component state and template interpolation `{{ }}` | [ ] |
| 3 | *Component composition* | Composing screens with standalone components | [ ] |
| 4 | *Control flow in components - `@if`* | Declarative conditional rendering in `.html` templates | [ ] |
| 5 | *Control flow - `@for`* | Iterating lists with `track` | [ ] |
| 6 | *Property Binding* | Dynamic attribute/class binding (`[routerLink]`, `[class.*]`) | [ ] |
| 7 | *Event handling* | Handling `(click)` events that update visible UI state | [ ] |
| 8 | *Enabling routing* | `provideRouter(routes)` in `app.config.ts` and `<router-outlet />` | [ ] |
| 9 | *Define a route* | Defining screen paths in `src/app/app.routes.ts` | [ ] |
| 10 | *Link to a route with `RouterLink`* | Client-side navigation between application screens | [ ] |

> *Individual tutorial exercise screenshots or evidence can be placed in [`docs/tutorials/`](../tutorials/).*

---

## 5. Individual Development & Final Result (Deliverable 1.b)

### 5.1. Initial Angular Setup & Basic Routing — Ignacio Breñas (`#1`)
- **Branch:** `1-initial-angular-setup-base-layout-and-navbar-with-routeroutlet`
- **Pull Request:** [PR #8](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/8) (`MERGED` into `staging`)
- **Implementation:**
  - Bootstrapped the Angular 22 + TypeScript workspace (`angular.json`, `package.json`, `tsconfig.json`, `.prettierrc`, `.editorconfig`).
  - Replaced the Angular CLI welcome placeholder in `src/app/app.component.html` with a minimal `<main class="app-shell"><router-outlet /></main>`.
  - Kept `provideRouter(routes)` configured in `src/app/app.config.ts`, `export const routes: Routes = []` ready in `src/app/app.routes.ts`, and updated `<title>Nurse Simulator</title>` in `src/index.html`.
  - Updated `src/app/app.component.spec.ts` to verify `App` instantiation and `<router-outlet>` rendering (2/2 tests passing).

### 5.2. Home Screen Component (`Home`) — Ignacio Breñas (`#2`)
- **Branch:** `2-develop-home-screen-component`
- **Pull Request:** [PR #9](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/9) (`MERGED` into `staging`)
- **Key files:** `src/app/components/home/` (`home.component.ts`, `home.component.html`, `home.component.css`, `home.component.spec.ts`), `public/nurse-logo.png`, `src/styles.css`, `src/app/app.routes.ts`.
- **Implementation & PR06 compliance:**
  - **Own HTML file:** dedicated `src/app/components/home/home.component.html` styled with a clinical white-and-green hospital palette (`--ns-*` CSS tokens in `src/styles.css`).
  - **Image & icons:** custom hospital shield emblem `<img src="nurse-logo.png">` and module SVG icons.
  - **Click interaction:** ward shift tabs (`Morning`, `Afternoon`, `Night`) via `selectShift(shift)` and `Switch Shift` button via `cycleShift()`, dynamically updating the visible shift label and schedule details.
  - **Control flow (`@switch` and `@for`):** `@switch (activeShift())` for shift details, `@for (shift of shifts; track shift)` for shift tabs, and `@for (screen of screens; track screen.route)` for module navigation cards.
  - **Navigation (`RouterLink`):** direct links to `/login`, `/nurse-list`, and `/nurse-search`, with `'' -> /home` configured in `src/app/app.routes.ts`.
  - **Verification:** clean `ng build` with zero warnings and `ng test` passing 5/5 tests (2 in `app.component.spec.ts`, 3 in `home.component.spec.ts`).
- **Evidence:** screenshots in [`docs/screens/home/`](../screens/home/):
  - [`home-desktop.png`](../screens/home/home-desktop.png) — Desktop view (`1440x900`) with hospital emblem, shift selector, and navigation cards.
  - [`home-tablet.png`](../screens/home/home-tablet.png) — Tablet responsive view (`768x1024`).
  - [`home-mobile.png`](../screens/home/home-mobile.png) — Mobile responsive view (`390x844`).
  - [`home-morning.png`](../screens/home/home-morning.png) — Initial view displaying the hospital logo, `Morning Shift`, and the 3 navigation cards.
  - [`home-night.png`](../screens/home/home-night.png) — Updated view after `(click)` interaction (`Night Shift` and `On-Call Guard` badge rendered via `@switch`).

### 5.3. Login Screen Component (`Login`) — Christopher Roger Tito (`#3`)
- **Branch:** `3-develop-login-component-with-validation-and-role-switcher`
- **Pull Request:** [PR #10](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/10) (`MERGED` into `staging`)
- **Key files:** `src/app/components/login/` (`login.component.ts`, `login.component.html`, `login.component.css`, `login.component.spec.ts`) and `src/app/app.routes.ts`.
- **Implementation & PR06 compliance:**
  - **Own HTML file:** standalone component generated with `ng generate component components/login`, with a dedicated `login.component.html` template and encapsulated styles reusing the `--ns-*` tokens from `src/styles.css`. Two-column layout: an information panel with a green gradient and the form card (single column on mobile).
  - **Simulated validation (no backend):** three demo accounts (one per role) defined in `DEMO_ACCOUNTS`. The `username` and `password` fields follow the backend `POST /nurse/login` contract, so the real API can be connected in a later phase.
    - Username required, at least 3 characters, only letters, numbers, `.` and `_`.
    - Password required, at least 6 characters.
    - Credentials are only accepted when they match the selected role.
    - After 3 failed attempts the form is locked until `Reset form` is clicked.
  - **Image & icons:** hospital emblem `<img src="nurse-logo.png">` in the top bar and side panel, plus SVG icons (back arrow, feature checks and access-granted shield).
  - **Click interaction:**
    - `selectRole(role.id)` changes the active role and updates the visible `Sign in as …` heading and role description.
    - `togglePassword()` shows or hides the password and switches the button label (`Show` / `Hide`).
    - `fillDemoAccount()` fills the form with the selected role's demo account.
    - `submit()` updates the remaining attempts counter or shows the welcome panel.
    - `resetForm()` (`Sign out` / `Reset form`) restores the initial view.
  - **Control flow (`@if`, `@switch` and `@for`):**
    - `@if` for field errors, invalid-credentials and lock alerts, and the welcome panel (`@if (status() === 'success' && loggedUser(); as user)` with its `@else` block).
    - `@switch (selectedRole())` for each role description.
    - `@for (role of roles; track role.id)` for the role switcher and `@for (feature of features; track feature.title)` for the side panel feature list.
  - **Navigation (`RouterLink`):** `{ path: 'login', component: Login }` registered in `src/app/app.routes.ts`. `Home -> Login` through the Home *Nurse Login* card and `Login -> Home` through `Back to Home` (top bar) and `Go to Home` (welcome panel).
  - **Verification:**
    - Clean `ng build` with zero warnings (component CSS within the 4 kB budget).
    - `ng test` passing 14/14 tests across 3 files, 9 of them new in `login.component.spec.ts`: rendering, navigation, role switch, validation, password toggle, invalid credentials, lock, wrong role and login/logout.
    - `Home -> Login -> Home` navigation checked in Chrome with no console errors.
- **Evidence:** screenshots in [`docs/screens/login/`](../screens/login/):
  - [`login-desktop.png`](../screens/login/login-desktop.png) — Desktop view (`1440x900`) with informational side panel and authentication form card.
  - [`login-tablet.png`](../screens/login/login-tablet.png) — Tablet responsive view (`768x1024`).
  - [`login-mobile.png`](../screens/login/login-mobile.png) — Mobile responsive view (`390x844`) with single-column stacked layout.
  - [`login-home-link.png`](../screens/login/login-home-link.png) — Home *Nurse Login* card that navigates to `/login`.
  - [`login-default.png`](../screens/login/login-default.png) — Initial view with the logo, the role switcher (`@for`) and the form.
  - [`login-role-switch.png`](../screens/login/login-role-switch.png) — After clicking `Head Nurse` (`(click)` -> `Sign in as Head Nurse` and description rendered via `@switch`).
  - [`login-validation-errors.png`](../screens/login/login-validation-errors.png) — Empty form submitted: per-field validation errors (`@if`).
  - [`login-invalid-credentials.png`](../screens/login/login-invalid-credentials.png) — Invalid credentials with remaining attempts and visible password (`Hide`).
  - [`login-locked.png`](../screens/login/login-locked.png) — Form locked after 3 failed attempts.
  - [`login-success.png`](../screens/login/login-success.png) — Access granted as `Supervisor` with the welcome panel and the `Go to Home` link.

### 5.4. Registered Nurses List Screen Component (`Nurse List`) — Gorka Ramirez (`#4`)
- **Branch:** `4-develop-registered-nurses-list-screen-component`
- **Pull Request:** [PR #11](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/11) (`MERGED` into `staging`)
- **Key files:** `src/app/components/nurse-list/` (`nurse-list.component.ts`, `nurse-list.component.html`, `nurse-list.component.css`, `nurse-list.component.spec.ts`), `src/app/models/nurse.model.ts`, `src/app/mocks/nurses.mock.ts`, and `src/app/app.routes.ts`.
- **Implementation & PR06 compliance:**
  - **Own HTML file:** standalone component `NurseList` with dedicated template `src/app/components/nurse-list/nurse-list.component.html` and encapsulated styles reusing the hospital palette (`--ns-*` CSS tokens in `src/styles.css`).
  - **Simulated data (no backend):** `Nurse` model (`src/app/models/nurse.model.ts`) and static `MOCK_NURSES` dataset of 10 nurses (`src/app/mocks/nurses.mock.ts`), displaying live roster counters (`filteredNurses().length` of `totalCount()` and `onDutyCount()`).
  - **Image & icons:** hospital emblem `<img src="nurse-logo.png">` in the top bar plus SVG icons for Home navigation, nurse avatar, ward/room pin (`roomOrWard`), detail panel close button, and placeholder/empty states.
  - **Click interaction:**
    - `selectFilter(shift)` (`All`, `Morning`, `Afternoon`, `Night`) and `Cycle Filter` (`cycleFilter()`) filter staff by shift and update the visible heading and counters.
    - `selectNurse(nurse)` when clicking any roster card displays that nurse's full profile in the top inspection card.
    - `clearSelection()` (`×` button) closes the detail panel and displays the informative placeholder.
    - `selectFilter('All')` (`Reset Filter`) resets the filter from the empty state.
  - **Control flow (`@if`, `@switch` and `@for`):**
    - `@if (selectedNurse(); as nurse)` with `@else` toggles between the inspection panel and placeholder (`nurse-placeholder`).
    - `@if (filteredNurses().length > 0)` with `@else` toggles between the roster grid and empty state.
    - `@switch (activeFilter())` renders the shift schedule description and `@switch (nurse.status)` renders status badges (`On Duty`, `On Call`, `Off Duty`) on both the detail panel and cards.
    - `@for (shift of filterShifts; track shift)` renders filter tabs and `@for (nurse of filteredNurses(); track nurse.id)` renders roster cards.
  - **Navigation (`RouterLink`):** `{ path: 'nurse-list', component: NurseList }` registered in `src/app/app.routes.ts`. `Home -> Nurse List` via the *Registered Nurses* module card, and `Nurse List -> Home` via `Return to Home` (top bar) and `Return to Hospital Home Portal` (footer).
  - **Verification:**
    - `ng test --watch=false` passing 5/5 tests in `nurse-list.component.spec.ts` (within the full 28/28 suite across 5 files): component creation, logo and `/home` link, rendering all 10 nurses, shift filtering/cycling, and selecting/closing nurse details.
    - `ng build` generates the bundle cleanly (with a CSS budget warning on `nurse-list.component.css`: `6.29 kB` vs the `4.00 kB` warning budget).
- **Evidence:** screenshots in [`docs/screens/nurse-list/`](../screens/nurse-list/):
  - [`nurse-list-desktop.png`](../screens/nurse-list/nurse-list-desktop.png) — Desktop view (`1440x900`) with upper inspection card and nurses roster grid.
  - [`nurse-list-tablet.png`](../screens/nurse-list/nurse-list-tablet.png) — Tablet responsive view (`768x1024`).
  - [`nurse-list-mobile.png`](../screens/nurse-list/nurse-list-mobile.png) — Mobile responsive view (`390x844`).
  - [`01_home_to_nurse_list.png`](../screens/nurse-list/01_home_to_nurse_list.png) — `Home` screen showing the *Registered Nurses* card linking to `/nurse-list`.
  - [`02_nurse_list_default_all.png`](../screens/nurse-list/02_nurse_list_default_all.png) — Initial view with the `All` filter (`10 of 10 Staff`, `7 On Duty`), `Ana` (`ID #1`) selected, and top roster cards.
  - [`02_nurse_list_default_all_fullpage.png`](../screens/nurse-list/02_nurse_list_default_all_fullpage.png) — Full-page capture showing all 10 roster cards and the footer link back to `Home`.
  - [`03_nurse_list_filter_morning.png`](../screens/nurse-list/03_nurse_list_filter_morning.png) — `Morning` filter (`(click)` -> `Morning Shift Nurses`, `4 of 10 Staff`, `07:00 – 15:00` note via `@switch`).
  - [`04_nurse_list_filter_afternoon.png`](../screens/nurse-list/04_nurse_list_filter_afternoon.png) — `Afternoon` filter (`Afternoon Shift Nurses`, `3 of 10 Staff`, `15:00 – 23:00`).
  - [`05_nurse_list_filter_night.png`](../screens/nurse-list/05_nurse_list_filter_night.png) — `Night` filter (`Night Shift Nurses`, `3 of 10 Staff`, `23:00 – 07:00`).
  - [`06_nurse_list_nurse_selected.png`](../screens/nurse-list/06_nurse_list_nurse_selected.png) — Selecting `Lucia` (`ID #3`, Pediatrics) after clicking her card (`selectNurse()`).
  - [`07_nurse_list_placeholder.png`](../screens/nurse-list/07_nurse_list_placeholder.png) — Inspection panel closed (`clearSelection()`), displaying the `@else` placeholder banner.
  - [`08_nurse_list_mobile_viewport.png`](../screens/nurse-list/08_nurse_list_mobile_viewport.png) — Mobile responsive viewport check (header, filter controls, and `Ana` inspection card).
  - [`09_nurse_list_mobile_fullpage.png`](../screens/nurse-list/09_nurse_list_mobile_fullpage.png) — Full-page mobile capture with single-column stacked roster cards.
  - [`10_nurse_list_mobile_morning.png`](../screens/nurse-list/10_nurse_list_mobile_morning.png) — Mobile view filtered by `Morning` (`4 of 10 Staff`).
  - [`11_nurse_list_mobile_night.png`](../screens/nurse-list/11_nurse_list_mobile_night.png) — Mobile view filtered by `Night` (`3 of 10 Staff`).
  - [`12_nurse_list_mobile_selected_detail.png`](../screens/nurse-list/12_nurse_list_mobile_selected_detail.png) — Mobile view after selecting `Maria Garcia` (`ID #4`, `On Call Guard` badge rendered via `@switch`).

### 5.5. Nurse Search Screen Component (`Nurse Search`) — Zehao Yin (`#5`)
- **Branch:** `5-develop-nurse-search-screen-component`
- **Pull Request:** [PR #12](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/12) (`MERGED` into `staging`)
- **Key files:** `src/app/components/nurse-search/` (`nurse-search.component.ts`, `nurse-search.component.html`, `nurse-search.component.css`, `nurse-search.component.spec.ts`), `src/app/models/nurse.model.ts`, `src/app/mocks/nurses.mock.ts`, and `src/app/app.routes.ts`.
- **Implementation & PR06 compliance:**
  - **Own HTML file:** standalone component `NurseSearch` with dedicated template `src/app/components/nurse-search/nurse-search.component.html` and encapsulated styles matching the `--ns-*` tokens.
  - **Simulated search by name (no backend):** reactive case-insensitive filter over `MOCK_NURSES` matching `nurse.name`. Initializes with `DEFAULT_QUERY = 'An'`, returning **3 simulated results** (`Ana`, `Antonio Garcia`, `Manuel Garcia`), alongside quick-search chips (`An`, `Garcia`, `Lucia`, `Pablo`).
  - **Image & icons:** hospital emblem `<img src="nurse-logo.png">` in the top bar plus SVG icons (search magnifying glass, nurse avatar on result cards, and Home back arrows).
  - **Click interaction:**
    - `search()` (via `Search` button / form submit) filters the roster by the entered query.
    - `applySuggestion(name)` (quick-search chips `An`, `Garcia`, `Lucia`, `Pablo`, and `Show sample results`) applies a preset query and refreshes visible results.
    - `clearSearch()` (`Clear` button) clears the query and switches to the empty-query state.
    - `selectNurse(nurse)` clicking a result card toggles its expandable details (`Email`, `Phone`, `Ward / Room`, `Experience`).
  - **Control flow (`@if`, `@switch` and `@for`):**
    - `@if (searchTerm())` with `@else` for the results summary; `@if (!searchTerm())` / `@else if (results().length === 0)` / `@else` for empty query, no-results, and results list states; `@if (selectedNurse()?.id === nurse.id)` for expandable card details.
    - `@switch (nurse.status)` renders the status pill (`On Duty`, `On Call`, `Off Duty`) on each result card.
    - `@for (name of suggestions; track name)` renders quick-search chips and `@for (nurse of results(); track nurse.id; let i = $index)` renders numbered result cards.
  - **Navigation (`RouterLink`):** `{ path: 'nurse-search', component: NurseSearch }` registered in `src/app/app.routes.ts`. `Home -> Nurse Search` via the *Nurse Search* module card, and `Nurse Search -> Home` via `Return to Home` (top bar) and `Return to Hospital Home Portal` (footer).
  - **Verification:**
    - `ng test --watch=false` passing 9/9 tests in `nurse-search.component.spec.ts` (within the full 28/28 suite across 5 files): component creation, logo/icon/Home links, 3 default results for `'An'`, typed-name search, restoring sample results from no-results state, quick-search chips, no-results state, clear search, and toggling nurse details.
    - `ng build` generates the bundle cleanly (with a CSS budget warning on `nurse-search.component.css`: `5.14 kB` vs the `4.00 kB` warning budget).
- **Evidence:** screenshots in [`docs/screens/nurse-search/`](../screens/nurse-search/):
  - [`nurse-search-desktop.png`](../screens/nurse-search/nurse-search-desktop.png) — Desktop view (`1440x900`) with search bar, quick-search chips, and 3 result cards.
  - [`nurse-search-tablet.png`](../screens/nurse-search/nurse-search-tablet.png) — Tablet responsive view (`768x1024`).
  - [`nurse-search-mobile.png`](../screens/nurse-search/nurse-search-mobile.png) — Mobile responsive view (`390x844`).
  - [`searchDefault.png`](../screens/nurse-search/searchDefault.png) — Initial view with default query `"An"` displaying 3 results (`Ana`, `Antonio Garcia`, `Manuel Garcia`).
  - [`searchTypedName.png`](../screens/nurse-search/searchTypedName.png) — Name search (`"lucia"`) showing `1 result for "lucia"` with the `Lucia` quick-search chip active.
  - [`searchResultDetails.png`](../screens/nurse-search/searchResultDetails.png) — Expanded details (`Email`, `Phone`, `Ward / Room`, `Experience`) rendered via `@if` after clicking `Antonio Garcia`.
  - [`searchNoResults.png`](../screens/nurse-search/searchNoResults.png) — No-results state (`"Pablo"`) rendered via `@else if` with the `Show sample results` recovery button.
  - [`searchEmpty.png`](../screens/nurse-search/searchEmpty.png) — Empty state after clicking `Clear`, rendering the `@if (!searchTerm())` prompt.
  - [`searchMobile.png`](../screens/nurse-search/searchMobile.png) — Mobile responsive layout check with stacked header, search form, chips, and the 3 `"An"` results.

---

## 6. PR06 Requirements Compliance Matrix

| Screen | Own `.html` file | `Home <-> Screen` Navigation | Image or Icon | `(click)` modifying view | `@if` / `@switch` & `@for` | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Home** | `home.component.html` | `/home` -> `/login`, `/nurse-list`, `/nurse-search` | `nurse-logo.png` + SVG | `selectShift()` / `cycleShift()` | `@switch` + `@for` | Completed (`PR #9`) |
| **Login** | `login.component.html` | `/login` <-> `/home` | `nurse-logo.png` + SVG | `selectRole()` / `togglePassword()` / `submit()` | `@if` + `@switch` + `@for` | Completed (`PR #10`) |
| **Nurse List** | `nurse-list.component.html` | `/nurse-list` <-> `/home` | `nurse-logo.png` + SVG | `selectFilter()` / `cycleFilter()` / `selectNurse()` / `clearSelection()` | `@if` + `@switch` + `@for` | Completed (`PR #11`) |
| **Nurse Search** | `nurse-search.component.html` | `/nurse-search` <-> `/home` | `nurse-logo.png` + SVG | `search()` / `applySuggestion()` / `clearSearch()` / `selectNurse()` | `@if` + `@switch` + `@for` | Completed (`PR #12`) |

---

## 7. Application Flowcharts and Navigation Architecture

### 7.1. SPA Route Map (`src/app/app.routes.ts`)

```mermaid
flowchart LR
    Root["/ (root) & ** (fallback)"] -->|redirectTo| Home["/home - Home: Portal & Shift Selector"]
    Home <-->|RouterLink| Login["/login - Login: Role-based Authentication"]
    Home <-->|RouterLink| List["/nurse-list - NurseList: Nurse Directory"]
    Home <-->|RouterLink| Search["/nurse-search - NurseSearch: Search by Name"]
```

### 7.2. Flowchart: Authentication & Attempt Control (`Login`)

```mermaid
flowchart TD
    Start(["Start: User accesses /login"]) --> SelectRole["Select Role: Nurse | Head Nurse | Supervisor"]
    SelectRole --> FillCreds["Enter credentials or click 'Fill demo account'"]
    FillCreds --> CheckToggle["(Optional) Click Show/Hide password"]
    CheckToggle --> Submit["Click 'Sign in' (submit)"]
    Submit --> ValidateFormat{"Empty fields or invalid format?"}
    ValidateFormat -- "Yes" --> ShowErrors["Show validation errors (@if)"]
    ShowErrors --> FillCreds
    ValidateFormat -- "No" --> CheckLocked{"Form locked? (attempts >= 3)"}
    CheckLocked -- "Yes" --> LockoutBanner["Show 'Account Locked' banner and disable controls"]
    CheckLocked -- "No" --> MatchDemo{"Do credentials match DEMO_ACCOUNTS?"}
    MatchDemo -- "No" --> IncAttempts["Increment failed attempt counter (+1)"]
    IncAttempts --> CheckNewLock{"Failed attempts >= 3?"}
    CheckNewLock -- "Yes" --> LockoutBanner
    CheckNewLock -- "No" --> ShowInvalidAlert["Show invalid credentials alert and remaining attempts"]
    ShowInvalidAlert --> FillCreds
    MatchDemo -- "Yes" --> ResetAttempts["Reset failure counter to 0"]
    ResetAttempts --> SuccessState["State 'success': Render welcome panel (@if)"]
    SuccessState --> LogoutAction["Options: 'Sign out' (resetForm) or 'Go to Home' (RouterLink)"]
```

### 7.3. Flowchart: Directory & Shift Filtering (`Nurse List`)

```mermaid
flowchart TD
    StartList(["Start: User accesses /nurse-list"]) --> LoadData["Load MOCK_NURSES (10 records) and metrics"]
    LoadData --> DefaultView["Active filter: 'All' / Upper panel: placeholder (@else)"]
    DefaultView --> UserAction{"User Action"}

    UserAction -- "Click shift tab" --> ApplyFilter["selectFilter(shift): Update activeFilter signal"]
    UserAction -- "Click 'Cycle Filter' button" --> CycleFilter["cycleFilter(): Cycle to next shift in list"]

    ApplyFilter --> EvalSwitch["Evaluate @switch (activeFilter) and filter staff"]
    CycleFilter --> EvalSwitch

    EvalSwitch --> CheckCount{"filteredNurses().length > 0?"}
    CheckCount -- "No" --> EmptyState["Show empty state (@else) and 'Reset Filter' button"]
    CheckCount -- "Yes" --> RenderGrid["Render cards with @for and status badges"]

    UserAction -- "Click nurse card" --> SelectNurse["selectNurse(nurse): Set selectedNurse signal"]
    SelectNurse --> ShowDetail["Render inspection panel (@if) with full profile"]
    ShowDetail --> ClearNurse["Click '×' button (clearSelection)"]
    ClearNurse --> DefaultView
```

### 7.4. Flowchart: Reactive Search & Dynamic Chips (`Nurse Search`)

```mermaid
flowchart TD
    StartSearch(["Start: User accesses /nurse-search"]) --> InitDefault["Load default query searchTerm = 'An'"]
    InitDefault --> ExecSearch["Run reactive filter over MOCK_NURSES"]
    ExecSearch --> ResultsDef["Get 3 sample results: Ana, Antonio Garcia, Manuel Garcia"]
    ResultsDef --> UserSearchAction{"User Action"}

    UserSearchAction -- "Type in search box" --> OnInput["onSearchChange(term)"]
    UserSearchAction -- "Click quick chip ('An', 'Garcia', 'Lucia', 'Pablo')" --> ApplyChip["applySuggestion(query)"]
    UserSearchAction -- "Click 'Clear' button" --> ClearInput["clearSearch(): searchTerm = ''"]

    OnInput --> EvalQuery{"Evaluate searchTerm()"}
    ApplyChip --> EvalQuery
    ClearInput --> EvalQuery

    EvalQuery -- "searchTerm is empty" --> PromptState["Show initial prompt (@if !searchTerm)"]
    EvalQuery -- "searchTerm has value" --> FilterMocks["Filter MOCK_NURSES by name (case-insensitive)"]

    FilterMocks --> CheckResults{"Matches found?"}
    CheckResults -- "0 matches" --> NoResultsState["Show no results state (@else if) & 'Show sample results' button"]
    NoResultsState -- "Click 'Show sample results'" --> InitDefault

    CheckResults -- ">= 1 matches" --> RenderResults["Show results count and list with @for"]
    RenderResults --> ClickResult["Click nurse card (selectNurse)"]
    ClickResult --> ToggleAccordion["Toggle expandable detail card (@if)"]
```

---

## 8. Repository Structure

```text
Nurse-Simulator-Frontend/
├── .github/
│   └── pull_request_template.md        # Official Pull Request template
├── docs/
│   ├── general/
│   │   ├── DOCUMENTACION_ES.md         # Spanish technical documentation
│   │   └── DOCUMENTATION_EN.md         # English technical documentation
│   ├── screens/
│   │   ├── home/                       # Home screen screenshots
│   │   ├── login/                      # Login screen screenshots
│   │   ├── nurse-list/                 # Nurse List screen screenshots
│   │   └── nurse-search/               # Nurse Search screen screenshots
│   └── tutorials/                      # angular.dev tutorial exercise evidence
├── public/
│   ├── favicon.ico
│   └── nurse-logo.png                  # Hospital emblem logo
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── home/                   # Home component (Issue #2)
│   │   │   ├── login/                  # Login component (Issue #3)
│   │   │   ├── nurse-list/             # Nurse List component (Issue #4)
│   │   │   └── nurse-search/           # Nurse Search component (Issue #5)
│   │   ├── mocks/
│   │   │   └── nurses.mock.ts          # Simulated nurse dataset (MOCK_NURSES)
│   │   ├── models/
│   │   │   └── nurse.model.ts          # Nurse, ShiftType & NurseStatus types
│   │   ├── app.component.css
│   │   ├── app.component.html          # Root shell with <router-outlet />
│   │   ├── app.component.spec.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts               # App config with provideRouter(routes)
│   │   └── app.routes.ts               # Application routes
│   ├── index.html
│   ├── main.ts
│   └── styles.css                      # Shared hospital CSS tokens (--ns-*)
├── AGENTS.md
├── angular.json
├── package.json
└── README.md
```

---

## 9. Local Setup & Execution

```bash
# 1. Clone repository
git clone https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend.git
cd Nurse-Simulator-Frontend

# 2. Install dependencies
npm install

# 3. Start local development server
npm start
# (or: npm run dev / ng serve -> http://localhost:4200/)

# 4. Build and run unit tests
npm run build
npm test
```

---

## 10. In-Person Review Checklist (Deliverable 2)

- [ ] All screens run locally via `ng serve` without console errors.
- [ ] Bidirectional navigation works across `Home <-> Login`, `Home <-> Nurse List`, and `Home <-> Nurse Search`.
- [ ] Evidence files added under `docs/tutorials/` and `docs/screens/`.
- [ ] Issues `#1`–`#6` closed with linked branches and Pull Requests merged to `staging`.

---

## 11. PR07 — Frontend-Backend Integration

In **PR07 (Front-End with Back-End Data)** the application stops using simulated data and consumes the [`Nurse-Simulator`](https://github.com/Ignaciobrenas/Nurse-Simulator) REST API. Sections 1 to 10 describe the PR06 deliverable; this section covers each member's contribution to PR07.

### 11.1. API Connection, CI and Login — Christopher Roger Tito (`#81`, `#20`, `#29`, `#32`)

| Issue | Repository | Branch | Pull Request |
| :--- | :--- | :--- | :--- |
| [#81](https://github.com/Ignaciobrenas/Nurse-Simulator/issues/81) CORS in Symfony | Backend | `81-configure-cors-headers-in-symfony-backend-for-angular-frontend` | [PR #83](https://github.com/Ignaciobrenas/Nurse-Simulator/pull/83) |
| [#20](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/20) HttpClient, environments and proxy | Frontend | `20-configure-httpclient-api-environment-urls-and-backend-proxy` | [PR #36](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/36) |
| [#29](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/29) CI workflows | Frontend | `29-add-github-actions-ci-workflows-for-build-vitest-unit-tests-and-prettier-check` and `29-add-ci-workflow-screenshots` | [PR #37](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/37), [PR #38](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/38) |
| [#32](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/32) Login against the API | Frontend | `32-connect-login-screen-to-backend-with-ngmodel-and-session-handling` | [PR #41](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/41) |

All Pull Requests are merged into `staging`.

#### CORS in the backend (`#81`)

- **Problem:** the browser blocks requests from `http://localhost:4200` (Angular) to `http://localhost:8000` (Symfony) because they are different origins.
- **Solution:** `nelmio/cors-bundle`, configured in the backend's `config/packages/nelmio_cors.yaml`. It answers `OPTIONS` preflight requests and adds the `Access-Control-Allow-*` headers.
  - **Allowed origin:** `CORS_ALLOW_ORIGIN` variable, declared in `.env.example` as `^http://localhost:4200$`.
  - **Methods:** `GET`, `POST`, `PUT`, `DELETE` and `OPTIONS`.
  - **Headers:** `Content-Type`, `Accept` and `Authorization`.
- **Security:** the Symfony 7.4 patch releases were updated because `composer audit` was already failing on `staging` with 7 advisories.
- **Verification:** 6 tests in `tests/Cors/CorsHeadersTest.php`, covering each method, an actual request and a disallowed origin.
- **Evidence (backend repository):** [`docs/cors/`](https://github.com/Ignaciobrenas/Nurse-Simulator/tree/staging/docs/cors).

#### HttpClient, API URLs and proxy (`#20`)

- **HttpClient:** `provideHttpClient(withFetch())` registered in `src/app/app.config.ts`.
- **API URL:** services read `environment.apiUrl`, and `angular.json` picks the file for each environment.

| Environment | File | `apiUrl` | Path to Symfony |
| :--- | :--- | :--- | :--- |
| Development (`ng serve`) | `src/environments/environment.development.ts` | `/api` | `proxy.conf.json` proxy |
| Production (`ng build`) | `src/environments/environment.ts` | `http://localhost:8000` | Direct request, allowed by CORS |

- **Proxy:** `/api/nurse/index` is forwarded to `http://127.0.0.1:8000/nurse/index`. The prefix is `/api` rather than `/nurse` so that reloading Angular routes such as `/nurse-list` does not reach the backend.
- **Evidence:** [`docs/screens/api-proxy/`](../screens/api-proxy/):
  - [`apiProxyRequests.png`](../screens/api-proxy/apiProxyRequests.png) — `GET` and `POST` answered by Symfony through the proxy.
  - [`apiProxyUnitTests.png`](../screens/api-proxy/apiProxyUnitTests.png) — Test checking that `HttpClient` is registered.

#### Frontend continuous integration (`#29`)

This issue adds three GitHub Actions workflows, which run on Node.js 24 for every `push` and Pull Request to `staging` or `main`:

| Workflow | Check |
| :--- | :--- |
| `1-unit-tests.yml` | Vitest unit tests (`npm run test:ci`) |
| `2-build.yml` | Angular production build (`npm run build`) |
| `3-code-quality.yml` | Prettier formatting (`npm run format:check`) and types with `tsc --noEmit` |

- **Evidence:** [`docs/ci/`](../ci/):
  - [`ciGreenPR.png`](../ci/ciGreenPR.png) — The three checks passing on PR #37.
  - Steps of each workflow: [`unitTestsGreenSteps.png`](../ci/unitTests/unitTestsGreenSteps.png), [`buildGreenSteps.png`](../ci/build/buildGreenSteps.png) and [`codeQualityGreenSteps.png`](../ci/codeQuality/codeQualityGreenSteps.png).
  - Run on `staging` after the merge: [`unitTestsGreenStaging.png`](../ci/unitTests/unitTestsGreenStaging.png), [`buildGreenStaging.png`](../ci/build/buildGreenStaging.png) and [`codeQualityGreenStaging.png`](../ci/codeQuality/codeQualityGreenStaging.png).

#### Login connected to the backend (`#32`)

- **Files:** `src/app/components/login/`.
- **Form:** `FormsModule` with `[(ngModel)]` for username and password, with no manual DOM reads. The username can be the nurse's name or email, and both fields are required.
- **Sign-in:** the component calls `NurseService.login()`. When the backend accepts the credentials, it stores the nurse in `AuthService` and opens `/nurse-list`, protected by `authGuard`.
- **Changes since PR06:** `DEMO_ACCOUNTS` and the role switcher are gone, because the backend `Nurse` entity has no role.

| Response | Behavior |
| :--- | :--- |
| `200` | Stores `id`, `name` and `email` in the session (never the password) and redirects to `/nurse-list` |
| `400` / `401` | Shows invalid credentials and remaining attempts; the third failure locks the form until `Reset form` is clicked |
| Other error or no connection | Reports that the server is not responding and consumes no attempt |

The lock only acts on the screen as guidance for the user; the backend does not limit attempts.

```mermaid
sequenceDiagram
    actor U as Nurse
    participant L as Login
    participant N as NurseService
    participant B as Symfony API
    participant A as AuthService
    U->>L: Name or email and password
    L->>N: login(username, password)
    N->>B: POST /nurse/login
    alt 200 OK
        B-->>N: success, id, name, email
        N-->>L: Nurse
        L->>A: setSession(nurse)
        L-->>U: Redirects to /nurse-list
    else 400 / 401
        B-->>N: success = false
        N-->>L: NurseApiError
        L-->>U: Invalid credentials and remaining attempts
    else Other error
        N-->>L: NurseApiError
        L-->>U: Server unavailable
    end
```

- **Verification:** 14 tests in `login.component.spec.ts`. It was also tested in Chromium against Symfony and PostgreSQL 15: sign-in by name and by email, wrong password, lock, session after reload, logout and `authGuard` redirect.
- **Evidence:** [`docs/screens/login/`](../screens/login/):
  - [`login-api-desktop.png`](../screens/login/login-api-desktop.png), [`login-api-tablet.png`](../screens/login/login-api-tablet.png) and [`login-api-mobile.png`](../screens/login/login-api-mobile.png) — Desktop, tablet and mobile views.
  - [`login-api-validation-errors.png`](../screens/login/login-api-validation-errors.png) — Empty required fields.
  - [`login-api-invalid-credentials.png`](../screens/login/login-api-invalid-credentials.png) — Credentials rejected by the backend.
  - [`login-api-locked.png`](../screens/login/login-api-locked.png) — Form locked after 3 attempts.
  - [`login-api-unavailable.png`](../screens/login/login-api-unavailable.png) — Server unavailable.
  - [`login-api-success.png`](../screens/login/login-api-success.png) — Signed in, with the nurse's name in the top bar.

---

### 11.2. Brand Identity, Shared Layout, Connected Nurse List and Home — Ignacio Breñas (`#23`, `#22`, `#33`, `#24`)

| Issue | Repository | Branch | Pull Request |
| :--- | :--- | :--- | :--- |
| [#23](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/23) Brand identity, SVG asset system & diagnostic error pages | Frontend & Backend | `23-integrate-new-brand-identity-logo-favicon-color-tokens-and-assets-across-app-and-repos` and `docs/integrate-brand-identity` (Backend) | [PR #35](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/35) (+ commit `12a1ba7` on Backend `staging`) |
| [#22](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/22) Shared layout components (`Navbar`, `Footer`) & base CSS | Frontend | `22-extract-shared-layout-components-header-navbar-footer-and-base-css-structure` | [PR #40](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/40) |
| [#33](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/33) Nurse List connected to `GET /nurse/index` with profile images | Frontend | `33-connect-nurse-list-screen-to-get-nurse-index-with-profile-images` | [PR #43](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/43) |
| [#24](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/issues/24) Reorganized `Home`, live search popup & PR07 routing flow | Frontend | `24-reorganize-home-screen-and-adapt-angular-routing-flow` | [PR #50](https://github.com/Ignaciobrenas/Nurse-Simulator-Frontend/pull/50) |

All Pull Requests are merged into `staging`.

#### Brand identity, SVG system and diagnostic center (`#23`)

- **Goal:** unify the **Clinical Mint & Nurse Pokémon** 100% vector `.svg` visual identity across the Angular application and both repositories (`Nurse-Simulator-Frontend` and `Nurse-Simulator`), ensuring **WCAG 2.1 AA/AAA** accessible contrast and visual consistency across every PR07 view.
- **Key assets & files:**
  - **Design guide:** [`DESIGN.md`](../../DESIGN.md) (mirrored in the Backend repository along with updated `README.md` and `docs/assets/nurse-logo*.svg`).
  - **Logos & favicons (`public/` and `src/index.html`):** `nurse-logo.svg`, `nurse-logo-wordmark.svg`, `nurse-logo-wordmark-dark.svg`, `nurse-logo-stacked.svg`, `favicon.svg`, `favicon.ico` (multi-resolution fallback), `nurse-list.svg`, `nurse-silhouette.svg`, `user-avatar.svg`, `<meta name="theme-color" content="#114f4e" />`, and `apple-touch-icon`.
  - **Vector catalog:** **30 custom SVG icons** under `public/icons/` (CRUD operations `crud-create`, `crud-search`, `inspect-detail`, `crud-update`, `crud-delete`, `crud-delete-doc`; alerts/notifications; profiles, schedules and ward indicators) and **6 scenic SVG illustrations** under `public/illustrations/` (`error-404.svg`, `error-401.svg`, `error-403.svg`, `error-500.svg`, `error-offline.svg`, `empty-state.svg`).
  - **Global tokens (`src/styles.css`):** complete `--ns-*` variable system (core brand palette `#114F4E`, `#0B3736`, `#147A63`, `#60D3A8`, `#F1FAF6`; semantic tokens `--ns-success-*`, `--ns-amber-*`, `--ns-danger-*`, `--ns-info-*`; reusable `.ns-card`, `.ns-alert`, `.ns-crud-btn--*` helpers, crisp `:focus-visible` rings, `prefers-reduced-motion` and `forced-colors` support).
  - **Standalone `ErrorPage` diagnostic center (`src/app/components/error-page/`):** wired to `/error/:code`, `/error`, and wildcard fallback `**` in `src/app/app.routes.ts`. Uses reactive signals (`activeCode`, `scenario`), `@for` for interactive scenario tabs (`404`, `401`, `403`, `500`, `offline`), `@switch (scenario().tone)` for severity pills, and recovery CTAs back to `/home` and `/login`.
- **Verification:** **3 tests** in `src/app/components/error-page/error-page.component.spec.ts` (route param resolution, interactive scenario switching, recovery links) and clean `npm run build` with zero warnings.
- **Evidence ([`docs/screens/brand-layout/`](../screens/brand-layout/)):**

| Error 404 (`/error/404` & `**`) | Error 401 (`/error/401`) | Error 403 (`/error/403`) |
| :---: | :---: | :---: |
| <img src="../screens/brand-layout/error-404-desktop.png" alt="Diagnostic Center Error 404" width="290" /> | <img src="../screens/brand-layout/error-401-desktop.png" alt="Diagnostic Center Error 401" width="290" /> | <img src="../screens/brand-layout/error-403-desktop.png" alt="Diagnostic Center Error 403" width="290" /> |

| Error 500 (`/error/500`) | Offline mobile (`390x844`, `/error/offline`) |
| :---: | :---: |
| <img src="../screens/brand-layout/error-500-desktop.png" alt="Diagnostic Center Error 500" width="340" /> | <img src="../screens/brand-layout/error-offline-mobile.png" alt="Diagnostic Center Offline mobile" width="150" /> |

  - [`error-404-desktop.png`](../screens/brand-layout/error-404-desktop.png) — `404` state with custom SVG illustration, interactive diagnostic tabs and recovery tips.
  - [`error-401-desktop.png`](../screens/brand-layout/error-401-desktop.png) — `401` state (staff sign-in required, `warning` tone).
  - [`error-403-desktop.png`](../screens/brand-layout/error-403-desktop.png) — `403` state (restricted/locked clinical resource, `danger` tone).
  - [`error-500-desktop.png`](../screens/brand-layout/error-500-desktop.png) — `500` state (internal Symfony/PostgreSQL server error, `danger` tone).
  - [`error-offline-mobile.png`](../screens/brand-layout/error-offline-mobile.png) — `offline` state verified on mobile viewport (`390x844`).

#### Shared layout components and base CSS structure (`#22`)

- **Problem solved:** in PR06 every view duplicated `<header class="top-bar">`, nested `<main>` landmarks, and repeated CSS rules (triggering Angular's `4 kB` `anyComponentStyle` budget warnings on `nurse-list` and `nurse-search`).
- **Key files:** `src/app/layout/navbar/`, `src/app/layout/footer/`, `src/app/app.component.html`, `src/app/app.component.ts`, and `src/styles.css`.
- **Technical implementation:**
  - **Root application shell (`App`):** `app.component.html` centralizes an accessible `Skip to main content` link, `<app-navbar />`, a single `<main id="main-content" class="app-main" tabindex="-1"><router-outlet /></main>` landmark, and `<app-footer />`.
  - **Shared `Navbar` (`<app-navbar />`):**
    - Responsive `<picture>` logo swap: `nurse-logo-wordmark-dark.svg` on desktop and `nurse-logo.svg` below `860px`.
    - Session-aware navigation driven by `AuthService.isLoggedIn()` via `@if`, `RouterLink`, `RouterLinkActive`, and `ariaCurrentWhenActive="page"`: guests see `Home` and `Staff Login`; authenticated staff see `Home`, `Nurse List`, `Nurse Search`, `Profile` (with avatar icon, online indicator dot, and logged nurse name `authService.currentUser()?.name`), and `Logout` (clears session and navigates to `/home`).
    - Responsive floating mobile dropdown (`<= 860px`) managed by the `menuOpen()` signal with backdrop click-outside dismiss (`navbar-backdrop`), `Escape` key handler (`host: { '(document:keydown.escape)': 'closeMenu()' }`), and automatic close on `NavigationEnd` via `takeUntilDestroyed()`.
  - **Shared `Footer` (`<app-footer />`):** compact single-row responsive footer with the `nurse-logo.svg` emblem, session-aware links, direct `Diagnostics` (`/error/404`) link, and dynamic copyright year (`currentYear`).
  - **CSS consolidation (`src/styles.css`):** moved shared `.workspace`, `.ns-card`, button, alert, badge, form and accessibility utilities into the global stylesheet, bringing every component stylesheet under the `4 kB` budget with **0 warnings** in `npm run build`.
- **Verification:** **5 tests** in `navbar.component.spec.ts`, **2 tests** in `footer.component.spec.ts`, and **9 tests** in `app.component.spec.ts` (**16 layout/shell tests** passing).
- **Evidence ([`docs/screens/brand-layout/`](../screens/brand-layout/)):**

| Guest Navbar (Desktop) | Authenticated Navbar with active user (Desktop) |
| :---: | :---: |
| <img src="../screens/brand-layout/layout-navbar-guest-desktop.png" alt="Guest navbar desktop" width="440" /> | <img src="../screens/brand-layout/layout-navbar-auth-desktop.png" alt="Authenticated navbar desktop" width="440" /> |

| Shared Footer (Desktop) | Mobile dropdown menu with backdrop (`390x844`) |
| :---: | :---: |
| <img src="../screens/brand-layout/layout-footer-desktop.png" alt="Shared footer desktop" width="440" /> | <img src="../screens/brand-layout/layout-navbar-mobile-menu.png" alt="Mobile navbar dropdown open" width="155" /> |

  - [`layout-navbar-guest-desktop.png`](../screens/brand-layout/layout-navbar-guest-desktop.png) — Guest header (`Home` and `Staff Login`) with the dark vector wordmark.
  - [`layout-navbar-auth-desktop.png`](../screens/brand-layout/layout-navbar-auth-desktop.png) — Authenticated header displaying `Nurse List`, `Nurse Search`, `Ana` profile badge, and `Logout`.
  - [`layout-navbar-mobile-menu.png`](../screens/brand-layout/layout-navbar-mobile-menu.png) — Responsive `<picture>` emblem swap and expanded mobile dropdown menu (`390x844`).
  - [`layout-footer-desktop.png`](../screens/brand-layout/layout-footer-desktop.png) — Shared footer with contextual links, `Diagnostics` link, and institutional copyright.

#### Nurse List connected to `GET /nurse/index` with profile images (`#33`)

- **Key files:** `src/app/components/nurse-list/` (`nurse-list.component.ts`, `.html`, `.css`, `.spec.ts`), `src/app/models/nurse.model.ts`, and `src/styles.css`.
- **Changes since PR06:**
  - Removed `MOCK_NURSES` and simulated fields not returned by the backend (`shift`, `status`, `department`, `phone`, `roomOrWard`, `licenseNumber`, `yearsOfExperience`).
  - Fetches live staff records through `NurseService.getAll()` (`GET /nurse/index`), displaying real entity properties (`id`, `name`, `email`) and never exposing passwords (stripped by `Nurse.fromJson()`).
  - **Deterministic profile images (`Nurse.profileImageUrl`):** added `NURSE_AVATAR_ASSETS` (`nurse-silhouette.svg`, `user-avatar.svg`, `icons/nurse-profile.svg`, `icons/profile-photo.svg`) in `src/app/models/nurse.model.ts` mapped deterministically via `(id - 1) % 4` alongside `Nurse.initials`, rendering `<img [src]="nurse.profileImageUrl">` on every card, table row, and inspector panel.
- **Scalable Nurse Management Panel (verified live against 1,006 Supabase PostgreSQL records):**
  - **KPI banner:** live registered staff total (`totalCount()`), active page range (`pageRangeLabel()`), and live connection timestamp (`lastSyncedAt()`), with quick links to `/nurse-search` and `Refresh`.
  - **Reactive management toolbar (Signals + `computed`):** real-time quick filter by name, email or `#ID` (`onSearchInput()` / `clearSearch()`), sorting (`ID ↑`, `A–Z`, `Z–A`), **Cards / Table** view switcher (`setViewMode()`), smart pagination with ellipsis (`12 / 24 / 48` rows per page), and `Copy Email` action with 2-second confirmation feedback (`Email Copied ✓`).
  - **Master-Detail workspace & resilient states (`@if` / `@else if` / `@else`):** loading state with `skeleton-grid` and `<progress>`, empty directory state, zero-matches filter state, API error state with HTML `5xx` sanitization (preventing raw Symfony error HTML from rendering) plus `Retry Connection`, and subscription/timer cleanup via `DestroyRef`.

```mermaid
sequenceDiagram
    actor U as Nurse
    participant NL as NurseList
    participant NS as NurseService
    participant API as Symfony API
    U->>NL: Opens /nurse-list (authGuard OK)
    NL->>NS: getAll()
    NS->>API: GET /api/nurse/index
    alt 200 OK
        API-->>NS: JSON array (id, name, email)
        NS-->>NL: Nurse[] with profileImageUrl
        NL-->>U: Renders KPIs, Cards/Table, pagination & Inspector
        U->>NL: Filters / sorts / toggles view / selects record
        NL-->>U: Updates computed signals & sticky Inspector
    else Error 0 / 5xx
        NS-->>NL: NurseApiError (sanitizes HTML 5xx)
        NL-->>U: Displays error-offline.svg & Retry Connection
    end
```

- **Verification:** **14 tests** in `src/app/components/nurse-list/nurse-list.component.spec.ts` (+ **15 tests** in `nurse.model.spec.ts`) covering loading, avatar rendering without password exposure, sorting, quick filtering, table view, pagination, inspector selection/close, email copy, empty state, HTML `500` sanitization, and retry recovery. Verified live in Chromium against Symfony + Supabase (**1,006 real nurses**).
- **Evidence ([`docs/screens/nurse-list/`](../screens/nurse-list/)):**

| Desktop (`1440x900`) — Cards View + Inspector | Tablet (`768x1024`) | Mobile (`390x844`) |
| :---: | :---: | :---: |
| <img src="../screens/nurse-list/nurse-list-api-desktop.png" alt="Nurse List API desktop" width="320" /> | <img src="../screens/nurse-list/nurse-list-api-tablet.png" alt="Nurse List API tablet" width="210" /> | <img src="../screens/nurse-list/nurse-list-api-mobile.png" alt="Nurse List API mobile" width="125" /> |

| Table View Mode (`Table`) | Quick filter (`Garcia`) + `A–Z` sort + `Email Copied ✓` |
| :---: | :---: |
| <img src="../screens/nurse-list/nurse-list-api-table-view.png" alt="Nurse List table view" width="420" /> | <img src="../screens/nurse-list/nurse-list-api-filter-sort.png" alt="Nurse List filtered and sorted" width="420" /> |

| Closed Inspector (`@else` placeholder) | Backend offline / error state (`Retry Connection`) |
| :---: | :---: |
| <img src="../screens/nurse-list/nurse-list-api-placeholder.png" alt="Nurse List inspector placeholder" width="420" /> | <img src="../screens/nurse-list/nurse-list-api-error.png" alt="Nurse List offline error state" width="420" /> |

  - [`nurse-list-api-desktop.png`](../screens/nurse-list/nurse-list-api-desktop.png), [`nurse-list-api-tablet.png`](../screens/nurse-list/nurse-list-api-tablet.png) and [`nurse-list-api-mobile.png`](../screens/nurse-list/nurse-list-api-mobile.png) — Responsive views connected to `GET /nurse/index` with 1,006 nurses and profile images.
  - [`nurse-list-api-table-view.png`](../screens/nurse-list/nurse-list-api-table-view.png) — Compact table mode with avatars, IDs, emails and synchronized inspector selection.
  - [`nurse-list-api-filter-sort.png`](../screens/nurse-list/nurse-list-api-filter-sort.png) — Quick filter `"Garcia"` (`1–24 of 59`), `A–Z` alphabetical sort, and `Email Copied ✓` confirmation.
  - [`nurse-list-api-placeholder.png`](../screens/nurse-list/nurse-list-api-placeholder.png) — Closed inspector showing the `@else` placeholder banner.
  - [`nurse-list-api-error.png`](../screens/nurse-list/nurse-list-api-error.png) — Connection failure state with `error-offline.svg` and `Retry Connection` recovery.

#### Reorganized `Home`, live search popup and PR07 routing flow (`#24`)

- **Key files:** `src/app/app.routes.ts` and modular `src/app/components/home/` architecture:
  - `home.component.*` — Main hub coordinating session state, live KPIs, 3-step access journey, and API calls (`getAll`, `search`, `delete`).
  - `home-search-bar/home-search-bar.component.*` — Top live search band with floating results popup.
  - `home-nurse-preview/home-nurse-preview.component.*` — Bottom staff directory snapshot (capped at `HOME_NURSE_PREVIEW_LIMIT = 10` nurses).
  - `home-nurse-dialog/home-nurse-dialog.component.*` — Reusable native `<dialog>` supporting `'inspect' | 'delete' | 'pick-delete'` modes.
- **Changes since PR06 & PR07 navigation flow compliance:**
  - Removed the simulated ward shift selector (`Morning` / `Afternoon` / `Night`) and aligned `src/app/app.routes.ts` with the PR07 journey: public routes (`/home`, `/register`, `/login`, `/error/:code`), `authGuard`-protected routes (`/nurse-list`, `/nurse-search`, `/profile`), and root redirect `'' -> /home`.
  - **Strict authentication gating (`AuthService.isLoggedIn()`):**
    - **Guest (logged out):** fires zero backend requests; displays a guest hero with `Staff Login` CTA, restricted module state, authentication warning banner, locked `401` Nurse List preview (`error-401.svg`), and an auth-required error inside the search popup if a guest tries searching.
    - **Authenticated:** time-of-day greeting (`Good morning` / `afternoon` / `evening`), Staff ID badge card with profile image, initials and `Sign Out`, 3 real-time KPI tiles, unlocked 3-step journey (`Home Portal -> Staff Login -> Clinical Workspace`), 4-card workspace (`Add New Nurse`, `Nurse Search`, `Registered Nurses`, `My Profile`), and hero actions (`+ Add Nurse`, `Delete Nurse`, `Full Directory`, `My Profile`).
  - **Top live search bar (`HomeSearchBar`):** wired to `NurseService.search()` (`GET /nurse/search?q=...`) with `250 ms` typing debounce, immediate submit/retry, HTTP `404` mapped cleanly to empty matches, empty-query validation, error state with `Retry Search`, click-outside / `Escape` dismissal, and IME-safe keyboard navigation (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`).
  - **10-nurse preview (`HomeNursePreview`):** displays up to 10 live nurses with profile images, `"You"` badge on the logged-in nurse, per-card `Inspect` and `Delete` buttons, and a footer bar with `View More` + `+<N> more` badge linking to `/nurse-list`.
  - **Quick inspect & 2-step delete flow (`HomeNurseDialog`):** native `<dialog>` with `closedby="any"` (plus `pointerdown`/`pointerup` fallback for browsers without native light-dismiss), filterable nurse picker (`pick-delete`), safe confirmation with default focus on **Cancel**, real `DELETE /nurse/{id}` call, inline API error handling (`401`, `403`, `404`, `409`, `5xx`), dismissible success banner, and automatic sign-out if the active user deletes their own account.

```mermaid
flowchart LR
    Root["/ (root)"] -->|redirectTo| Home["/home · Home Hub"]
    Home -->|Public| Login["/login · Staff Login"]
    Home -->|Public / Create| Register["/register · Add Nurse"]
    Login -->|Active session| Home
    Login -->|After 200 OK| List["/nurse-list · authGuard"]
    Home -->|authGuard| Search["/nurse-search · Nurse Search"]
    Home -->|authGuard| List
    Home -->|authGuard| Profile["/profile · My Profile"]
    Home -.-> Error["/error/:code & ** · ErrorPage"]
```

```mermaid
sequenceDiagram
    actor U as Authenticated Nurse
    participant H as Home + Subcomponents
    participant NS as NurseService
    participant API as Symfony API
    U->>H: Opens /home with active session
    H->>NS: getAll()
    NS->>API: GET /api/nurse/index
    API-->>H: Live roster (1,006) -> Renders 10 in Preview + KPI
    U->>H: Types "Garcia" in HomeSearchBar (250ms debounce)
    H->>NS: search("Garcia")
    NS->>API: GET /api/nurse/search?q=Garcia
    alt 200 OK
        API-->>H: Matches -> Floating results popup
    else 404 Not Found
        API-->>H: No matches -> Clean empty state
    end
    U->>H: Clicks Delete -> Picks nurse -> Confirm Delete
    H->>NS: delete(id)
    NS->>API: DELETE /api/nurse/{id}
    API-->>H: 200 OK -> Updates list or signs out on self-delete
```

- **Verification:** **12 tests** in `src/app/components/home/home.component.spec.ts` and **4 tests** in `src/app/components/home/home-search-bar/home-search-bar.component.spec.ts` (16 dedicated tests inside the full **16 files / 179 passed** suite), plus a clean `npm run build` with every component stylesheet within the `4 kB` budget.
- **Evidence ([`docs/screens/home/`](../screens/home/)):**

| Guest Home (`1440x900`) | Locked `401` preview (guest) | Auth-required search popup |
| :---: | :---: | :---: |
| <img src="../screens/home/home-api-guest-desktop.png" alt="Guest Home desktop" width="290" /> | <img src="../screens/home/home-api-guest-locked-preview.png" alt="Locked 401 preview" width="290" /> | <img src="../screens/home/home-api-guest-search-auth.png" alt="Guest search auth error" width="290" /> |

| Authenticated Home (`1440x900`) | Tablet (`768x1024`) | Mobile (`390x844`) |
| :---: | :---: | :---: |
| <img src="../screens/home/home-api-auth-desktop.png" alt="Authenticated Home desktop" width="320" /> | <img src="../screens/home/home-api-tablet.png" alt="Authenticated Home tablet" width="210" /> | <img src="../screens/home/home-api-mobile.png" alt="Authenticated Home mobile" width="125" /> |

| 10-Nurse preview + `View More (+996 more)` | Live search popup (`Garcia`, 59 matches) |
| :---: | :---: |
| <img src="../screens/home/home-api-auth-preview.png" alt="Home 10-nurse preview" width="420" /> | <img src="../screens/home/home-api-search-results.png" alt="Home live search results popup" width="420" /> |

| Live search empty state (`404` -> no matches) | Native `<dialog>` Quick Record Inspector |
| :---: | :---: |
| <img src="../screens/home/home-api-search-empty.png" alt="Home search popup no results" width="420" /> | <img src="../screens/home/home-api-inspect-dialog.png" alt="Home quick inspect dialog" width="420" /> |

| Native `<dialog>` Delete picker (`pick-delete`) | Native `<dialog>` 2-step delete confirmation (`Cancel` focused) |
| :---: | :---: |
| <img src="../screens/home/home-api-delete-picker.png" alt="Home delete picker dialog" width="420" /> | <img src="../screens/home/home-api-delete-confirm.png" alt="Home delete confirm dialog" width="420" /> |

  - [`home-api-guest-desktop.png`](../screens/home/home-api-guest-desktop.png), [`home-api-guest-locked-preview.png`](../screens/home/home-api-guest-locked-preview.png) and [`home-api-guest-search-auth.png`](../screens/home/home-api-guest-search-auth.png) — Complete unauthenticated gating (restricted access, locked `401` preview, and auth-required search popup).
  - [`home-api-auth-desktop.png`](../screens/home/home-api-auth-desktop.png), [`home-api-tablet.png`](../screens/home/home-api-tablet.png) and [`home-api-mobile.png`](../screens/home/home-api-mobile.png) — Responsive authenticated views on desktop, tablet and mobile.
  - [`home-api-auth-preview.png`](../screens/home/home-api-auth-preview.png) — Bottom 10-nurse snapshot with `"You"` badge, `Inspect`/`Delete` controls, and `View More (+996 more)` CTA.
  - [`home-api-search-results.png`](../screens/home/home-api-search-results.png) and [`home-api-search-empty.png`](../screens/home/home-api-search-empty.png) — Live search popup connected to `GET /nurse/search` showing multi-match results and clean HTTP `404` empty state.
  - [`home-api-inspect-dialog.png`](../screens/home/home-api-inspect-dialog.png), [`home-api-delete-picker.png`](../screens/home/home-api-delete-picker.png) and [`home-api-delete-confirm.png`](../screens/home/home-api-delete-confirm.png) — All three modes of the native `<dialog>` (quick inspect, filterable delete picker, and safe 2-step removal confirmation).

#### Pentesting, End-to-End Playwright QA, 100,000+ Record Load Tests and Demo Videos (`#31`)

To verify the full-stack application thoroughly prior to the PR07 review, a 100% reproducible **Python + Playwright** verification suite and **7 live-recorded walkthrough videos** were added:

- **Pentesting, E2E & Load Testing Suite ([`docs/pentesting/README.md`](../pentesting/README.md)):**
  - **Reproducible scripts:** [`docs/pentesting/run_full_qa_suite.py`](../pentesting/run_full_qa_suite.py), [`docs/pentesting/seed_load_dataset.py`](../pentesting/seed_load_dataset.py) (PostgreSQL `COPY` generator & seeder for **100,000 synthetic rows** with surgical cleanup), and [`docs/pentesting/requirements.txt`](../pentesting/requirements.txt).
  - **Verified live results (`11/11 PASS`, `0` browser console or `pageerror` exceptions):**
    - **Security & access control (`SEC-01`–`SEC-05`):** `authGuard` redirects, unauthenticated Home gating (`0` API calls), `0` password/Bcrypt hash leaks across `101,006` records, XSS escaping & SQLi rejection (`0` HTTP `5xx`), and 3-attempt Login brute-force UI lockout.
    - **Full E2E functional checks (`E2E-01`–`E2E-03`):** all 6 SVG diagnostic error states, responsive layout & `Escape` dismiss, and full live CRUD lifecycle (`POST /nurse` -> `POST /nurse/login` -> `Nurse List` -> `Home` -> `Nurse Search` -> `PUT /nurse/{id}` -> `DELETE /nurse/{id}` with automatic cleanup).
    - **Concurrent load & 101,006-record stress benchmark (`LOAD-01`–`LOAD-03`):** `60/60` concurrent HTTP requests (`100%` success across 5 workers), `12` rapid SPA transitions (`46.23 ms` avg), and live rendering of **101,006 real nurses (`9.41 MB` JSON)** in `/nurse-list` in `1,393.99 ms` with DOM capped at `24` cards (`4,209` pages), real-time quick filter in **`26.63 ms`**, `A–Z` sort in `195.32 ms`, and Cards->Table switch in `66.54 ms`.
  - **Evidence:** [`docs/pentesting/qa_report.json`](../pentesting/qa_report.json), [`docs/pentesting/load-100k-nurse-list.png`](../pentesting/load-100k-nurse-list.png), [`docs/pentesting/e2e-profile-verified.png`](../pentesting/e2e-profile-verified.png), **3-session isolated concurrency verification** ([`run_multi_session_test.py`](../pentesting/run_multi_session_test.py), [`multi_session_report.json`](../pentesting/multi_session_report.json), [`multi-session-verified.png`](../pentesting/multi-session-verified.png) — **`4/4 PASS`**), and direct Symfony API security audit & ApacheBench level load benchmarks ([`docs/pentesting/backend-api-audit/README.md`](../pentesting/backend-api-audit/README.md) by `@RogerTito455`).
- **Formal PR07 Technical Report (Word & PDF):** [`Nurse-Simulator-Frontend-pr07.docx`](Nurse-Simulator-Frontend-pr07.docx) and [`Nurse-Simulator-Frontend-pr07.pdf`](Nurse-Simulator-Frontend-pr07.pdf) with cover page, auto-updated native Word TOC, running header/footer pagination, design decisions, full-team screenshots, 100k+ load benchmarks, and multi-session results.
- **Demo Tour & Individual Error Simulation Videos ([`docs/videos/README.md`](../videos/README.md)):**
  - **Reproducible recorder script:** [`docs/videos/record_demo_videos.py`](../videos/record_demo_videos.py) (WebM VP8 `1280×720`).
  - **Normal user tour:** [`docs/videos/user-tour/README.md`](../videos/user-tour/README.md) ([`user-tour-full-flow.webm`](../videos/user-tour/user-tour-full-flow.webm)).
  - **One dedicated video + explanatory `README.md` per error scenario:**
    - [`error-404`](../videos/error-404/README.md) — Route not found (`**` / `/error/404`).
    - [`error-401`](../videos/error-401/README.md) — Unauthorized access, `authGuard` redirect, and `401` locked preview.
    - [`error-403`](../videos/error-403/README.md) — Login 3-attempt lockout and `/error/403` restricted area.
    - [`error-500`](../videos/error-500/README.md) — HTTP `500` server error, HTML sanitization, and `Retry Connection` recovery.
    - [`error-offline`](../videos/error-offline/README.md) — Network/backend outage (`status 0`) on Login, Nurse List, and `/error/offline`.
    - [`error-validation-conflict`](../videos/error-validation-conflict/README.md) — Client/server validation, `409 Conflict` duplicate email, `401` invalid credentials, and `404` empty search.
