<div align="center">

<img src="public/nurse-logo-stacked.svg" alt="NurseSimulator Official Stacked Brand Logo" width="320" />

# DESIGN.md — Guía Oficial de Identidad Visual y Sistema de Diseño

**NurseSimulator · Clinical Mint & Nurse Pokémon Visual System (100% Vector SVG)**  
M0616 — Proyecto Intermodular · DAW 2 · STUCOM Pelai (2026/27)

[README Principal](README.md) • [Normas de Agentes (AGENTS.md)](AGENTS.md) • [Tokens Globales (`src/styles.css`)](src/styles.css)

---

</div>

## 1. Visión y Filosofía de Diseño

**NurseSimulator** combina la **claridad clínica hospitalaria** (superficies blancas de alta legibilidad, contraste accesible **WCAG 2.1 AA** y jerarquía limpia) con una **mascota oficial memorable: nuestra Pokémon Enfermera** inspirada en Chansey.

Toda la identidad gráfica del ecosistema está construida al **100% en formato vectorial `.svg` puro** (sin dependencias de fuentes externas ni trazados rasterizados pesados), garantizando:

1. **Nitidez absoluta en cualquier resolución:** desde un _favicon_ de `16×16 px` hasta pantallas Retina/4K.
2. **Coherencia emocional y funcional:** la mascota cambia de expresión facial y postura según el contexto clínico (registro CRUD, inspección, éxito, advertencia, bloqueo, urgencia o páginas de error).
3. **Peso ultraligero y carga instantánea:** cada icono SVG ocupa entre `4 KB` y `7 KB` y utiliza curvas cúbicas limpias sin `clipPath` ni colisiones de IDs.

---

## 2. Logotipos Oficiales y Wordmark `NurseSimulator`

Todos los activos maestros residen en [`public/`](public/) y están listos para cabeceras claras, paneles oscuros, pestañas del navegador y documentación:

| Variante                                    |                                            Vista Previa                                            | Archivo SVG                                                                              | Uso Recomendado                                                                                              |
| :------------------------------------------ | :------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| **Emblema Oficial**                         |            <img src="public/nurse-logo.svg" alt="Emblema Nurse Simulator" width="84" />            | [`public/nurse-logo.svg`](public/nurse-logo.svg)                                         | Barra de navegación superior (`.top-bar`), avatares institucionales y cabeceras compactas.                   |
| **Wordmark Horizontal (Superficie Clara)**  |    <img src="public/nurse-logo-wordmark.svg" alt="Wordmark NurseSimulator Claro" width="290" />    | [`public/nurse-logo-wordmark.svg`](public/nurse-logo-wordmark.svg)                       | Banner de bienvenida en `Home`, cabeceras amplias y documentación sobre fondo blanco o menta suave.          |
| **Wordmark Horizontal (Superficie Oscura)** | <img src="public/nurse-logo-wordmark-dark.svg" alt="Wordmark NurseSimulator Oscuro" width="290" /> | [`public/nurse-logo-wordmark-dark.svg`](public/nurse-logo-wordmark-dark.svg)             | Paneles con degradado pino/esmeralda oscuro como la columna lateral de `Login` (`.brand-panel`).             |
| **Lockup Vertical / Hero**                  |     <img src="public/nurse-logo-stacked.svg" alt="Logo Apilado NurseSimulator" width="165" />      | [`public/nurse-logo-stacked.svg`](public/nurse-logo-stacked.svg)                         | Portadas de `README.md`, `DESIGN.md`, presentaciones y pantallas de carga.                                   |
| **Favicon Vectorial**                       |             <img src="public/favicon.svg" alt="Favicon Nurse Simulator" width="52" />              | [`public/favicon.svg`](public/favicon.svg)<br>[`public/favicon.ico`](public/favicon.ico) | Pestaña del navegador en [`src/index.html`](src/index.html) con contorno reforzado para tamaños `16px–32px`. |

### Anatomía del Wordmark `NurseSimulator`

- **Tipografía redondeada trazada a curvas (`<path>`):** cero dependencia de fuentes instaladas en el sistema operativo del usuario.
- **Bicolor semántico con extrusión tipo _sticker_:** `"Nurse"` en blanco hielo clínico (`#F4FDFA`) + `"Simulator"` en verde menta Chansey (`#60D3A8`), ambos con contorno grueso en pino profundo (`#114F4E`).
- **Pulso ECG inferior e insignia médica `+`:** línea de electrocardiograma activa que subraya el carácter hospitalario en tiempo real.

---

## 3. Paleta de Colores y Tokens CSS (`src/styles.css`)

Toda la aplicación consume variables CSS globales bajo el prefijo `--ns-*` declaradas en [`src/styles.css`](src/styles.css):

### 3.1. Colores Nucleares de Marca y Superficies

| Token CSS                             | HEX                   | Rol en la Interfaz                                                                                       | Contraste / Notas                   |
| :------------------------------------ | :-------------------- | :------------------------------------------------------------------------------------------------------- | :---------------------------------- |
| `--ns-pine` / `--ns-green-strong`     | `#114F4E`             | Contorno oficial del Pokémon, botones primarios, cabeceras activas y foco `:focus-visible`.              | **9.1 : 1** sobre `#FFFFFF` (AAA)   |
| `--ns-pine-deep` / `--ns-green-hover` | `#0B3736`             | Estado `:hover` de botones primarios y acentos profundos.                                                | **12.4 : 1** sobre `#FFFFFF` (AAA)  |
| `--ns-emerald` / `--ns-green`         | `#147A63`             | Etiquetas _eyebrow_, indicadores clínicos y enlaces interactivos.                                        | **5.3 : 1** sobre `#FFFFFF` (AA)    |
| `--ns-mint`                           | `#60D3A8`             | Verde menta oficial de la cofia, plumas, bolsillo y bordes laterales destacados (`border-inline-start`). | Acento de identidad visual          |
| `--ns-mint-light`                     | `#BCEAD8`             | Resaltados secundarios, bordes suaves activos y detalles de iconos.                                      | Superficie decorativa               |
| `--ns-bg`                             | `#F1FAF6`             | Fondo general del portal con matiz hospitalario menta ultraligero.                                       | Lienzo base relajante               |
| `--ns-surface`                        | `#FFFFFF`             | Tarjetas de enfermeros, paneles de formulario, barra superior y modales.                                 | Superficie principal                |
| `--ns-surface-muted`                  | `#E6F6EF`             | Selectores de turno/rol, campos de búsqueda en reposo y bloques de código.                               | Contenedor secundario               |
| `--ns-surface-elevated`               | `#F5FCF9`             | Tarjeta seleccionada (`.nurse-card--selected`) inspirada en el cuerpo `#F4FDFA` del Pokémon.             | Estado seleccionado                 |
| `--ns-border` / `--ns-border-hover`   | `#CAE4D9` / `#44B88D` | Contornos de tarjetas en reposo y realce al pasar el cursor.                                             | Delimitación limpia                 |
| `--ns-text` / `--ns-text-muted`       | `#0D2E2D` / `#3F615C` | Texto principal de máxima legibilidad y subtítulos/metadatos clínicos.                                   | **13.8 : 1** y **6.4 : 1** (AA/AAA) |

### 3.2. Colores Semánticos para Alertas, Notificaciones y Guardias

| Estado Clínico                                        | Tokens (`bg` / `border` / `text`)                               | Valores HEX                       | Cuándo usarlo                                                                                 |
| :---------------------------------------------------- | :-------------------------------------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------------- |
| **Éxito / Aprobado (`200`, `201`)**                   | `--ns-success-bg` · `--ns-success-border` · `--ns-success-text` | `#E3F7EF` · `#84D8B9` · `#0E5643` | Login correcto, alta de enfermero (`POST /nurse`), actualización guardada (`PUT`).            |
| **Advertencia / Guardia (`On-Call`, `409`, Lockout)** | `--ns-amber-bg` · `--ns-amber-border` · `--ns-amber-text`       | `#FEF5DC` · `#F0CB6E` · `#854D0E` | Turno nocturno (`Night`), guardia activa, cuenta bloqueada tras 3 intentos o conflicto `409`. |
| **Peligro / Baja (`401`, `422`, `500`, `DELETE`)**    | `--ns-danger-bg` · `--ns-danger-border` · `--ns-danger-text`    | `#FDE8E6` · `#F3B1AB` · `#991B1B` | Credenciales inválidas, errores de validación en formulario o confirmación de baja de cuenta. |
| **Información / Diagnóstico (`404`, Ayuda)**          | `--ns-info-bg` · `--ns-info-border` · `--ns-info-text`          | `#E6F4F1` · `#9AD0C4` · `#114F4E` | Mensajes orientativos, placeholders de inspección y estado informativo `404`.                 |

---

## 4. Avatares y Activos de Perfil (`public/`)

|                                  Vista Previa                                   | Archivo                                                      | Rol en la Aplicación                                                                                                          |
| :-----------------------------------------------------------------------------: | :----------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
|        <img src="public/user-avatar.svg" alt="User Avatar" width="68" />        | [`public/user-avatar.svg`](public/user-avatar.svg)           | Avatar de bienvenida en la tarjeta de **Login** (`data-testid="login-avatar"`) y cabecera de sesión.                          |
| <img src="public/nurse-silhouette.svg" alt="Nurse Profile Avatar" width="68" /> | [`public/nurse-silhouette.svg`](public/nurse-silhouette.svg) | Imagen por defecto devuelta por `Nurse.profileImageUrl` en tarjetas de **Nurse List**, **Nurse Search** y futuro **Profile**. |
|     <img src="public/nurse-list.svg" alt="Nurse List Banner" width="68" />      | [`public/nurse-list.svg`](public/nurse-list.svg)             | Ilustración principal de cabecera en el directorio **Nurse List** (`data-testid="nurse-list-banner-image"`).                  |

---

## 5. Catálogo Completo de 30 Iconos SVG del Pokémon Enfermera (`public/icons/`)

Cada apartado funcional de la web cuenta con su propio icono vectorial personalizado con halo blanco de alto contraste para verse perfecto desde `24px` hasta `250px`:

### 5.1. Operaciones CRUD Completas (`Create`, `Read`, `Update`, `Delete`)

|                                   Icono                                    | Archivo en `public/icons/`  | Token CSS              | Uso en la Web (PR06 & PR07)                                                               |
| :------------------------------------------------------------------------: | :-------------------------- | :--------------------- | :---------------------------------------------------------------------------------------- |
|     <img src="public/icons/crud-create.svg" width="58" alt="Create" />     | `icons/crud-create.svg`     | `--ns-icon-create`     | **Crear / Registrar (`POST /nurse`):** pantalla `/register` y botón de alta de personal.  |
|     <img src="public/icons/crud-search.svg" width="58" alt="Search" />     | `icons/crud-search.svg`     | `--ns-icon-search`     | **Leer / Buscar (`GET /nurse/name/{name}`):** módulo `/nurse-search` y tarjeta en `Home`. |
|   <img src="public/icons/inspect-detail.svg" width="58" alt="Inspect" />   | `icons/inspect-detail.svg`  | `--ns-icon-inspect`    | **Inspeccionar Ficha (`GET /nurse/{id}`):** panel superior de detalle en `/nurse-list`.   |
|     <img src="public/icons/crud-update.svg" width="58" alt="Update" />     | `icons/crud-update.svg`     | `--ns-icon-update`     | **Actualizar / Editar (`PUT /nurse/{id}`):** edición de datos propios en `/profile`.      |
| <img src="public/icons/crud-delete-doc.svg" width="58" alt="Delete Doc" /> | `icons/crud-delete-doc.svg` | `--ns-icon-delete-doc` | **Descartar / Limpiar Registro:** borrado de formularios o informes clínicos.             |
| <img src="public/icons/crud-delete.svg" width="58" alt="Delete Account" /> | `icons/crud-delete.svg`     | `--ns-icon-delete`     | **Eliminar / Darse de Baja (`DELETE /nurse/{id}`):** confirmación de baja en `/profile`.  |

### 5.2. Notificaciones, Alertas y Estados del Sistema

|                                   Icono                                    | Archivo en `public/icons/`    | Token CSS             | Uso en la Web                                                                                    |
| :------------------------------------------------------------------------: | :---------------------------- | :-------------------- | :----------------------------------------------------------------------------------------------- |
|   <img src="public/icons/notification-bell.svg" width="58" alt="Bell" />   | `icons/notification-bell.svg` | `--ns-icon-bell`      | Indicador activo `Nursing Station · Active` y campana de notificaciones.                         |
|   <img src="public/icons/alert-success.svg" width="58" alt="Success" />    | `icons/alert-success.svg`     | `--ns-icon-success`   | Bienvenida tras iniciar sesión, confirmaciones `200 OK` / `201 Created` y pasos de recuperación. |
|   <img src="public/icons/alert-warning.svg" width="58" alt="Warning" />    | `icons/alert-warning.svg`     | `--ns-icon-warning`   | Bloqueo por intentos fallidos en `Login`, avisos `409 Conflict` y precauciones.                  |
|    <img src="public/icons/alert-urgent.svg" width="58" alt="Urgent" />     | `icons/alert-urgent.svg`      | `--ns-icon-urgent`    | Alerta de credenciales inválidas y guardia nocturna de urgencias (`Night Shift`).                |
| <img src="public/icons/alert-megaphone.svg" width="58" alt="Megaphone" />  | `icons/alert-megaphone.svg`   | `--ns-icon-megaphone` | Avisos globales de planta y comunicados prioritarios.                                            |
| <img src="public/icons/broadcast-notice.svg" width="58" alt="Broadcast" /> | `icons/broadcast-notice.svg`  | —                     | Difusión de cambios de turno al equipo de enfermería.                                            |
|  <img src="public/icons/notices-hub.svg" width="58" alt="Notices Hub" />   | `icons/notices-hub.svg`       | —                     | Centro de avisos y notificaciones emergentes (_toasts_).                                         |
|   <img src="public/icons/help-empty.svg" width="58" alt="Help Empty" />    | `icons/help-empty.svg`        | `--ns-icon-help`      | Estado sin selección en `Nurse List`, consulta vacía en `Nurse Search` y ayuda contextual.       |

### 5.3. Autenticación, Perfiles, Turnos y Planta Hospitalaria

|                                   Icono                                   | Archivo en `public/icons/`   | Uso                                                       |                                   Icono                                   | Archivo en `public/icons/`   | Uso                                            |
| :-----------------------------------------------------------------------: | :--------------------------- | :-------------------------------------------------------- | :-----------------------------------------------------------------------: | :--------------------------- | :--------------------------------------------- |
|  <img src="public/icons/auth-security.svg" width="54" alt="Security" />   | `icons/auth-security.svg`    | Acceso por rol, `Login` y rutas protegidas (`authGuard`). |   <img src="public/icons/nurse-profile.svg" width="54" alt="Profile" />   | `icons/nurse-profile.svg`    | Directorio de personal y pantalla `/profile`.  |
|  <img src="public/icons/shift-schedule.svg" width="54" alt="Schedule" />  | `icons/shift-schedule.svg`   | Selector de turno activo (`Morning` / `Afternoon`).       |  <img src="public/icons/shift-calendar.svg" width="54" alt="Calendar" />  | `icons/shift-calendar.svg`   | Filtros por turno y cuadrante en `Nurse List`. |
|  <img src="public/icons/ward-location.svg" width="54" alt="Location" />   | `icons/ward-location.svg`    | Planta o habitación asignada (`roomOrWard`).              |    <img src="public/icons/contact-email.svg" width="54" alt="Email" />    | `icons/contact-email.svg`    | Correo hospitalario (`nurse.email`).           |
|      <img src="public/icons/staff-chat.svg" width="54" alt="Chat" />      | `icons/staff-chat.svg`       | Teléfono directo y mensajería interna.                    |   <img src="public/icons/ward-metrics.svg" width="54" alt="Metrics" />    | `icons/ward-metrics.svg`     | Años de experiencia clínica y métricas.        |
|   <img src="public/icons/handover-notes.svg" width="54" alt="Notes" />    | `icons/handover-notes.svg`   | Relevos de guardia y notas de paciente.                   |   <img src="public/icons/record-add.svg" width="54" alt="Add Record" />   | `icons/record-add.svg`       | Ampliación de historial clínico.               |
|    <img src="public/icons/profile-photo.svg" width="54" alt="Photo" />    | `icons/profile-photo.svg`    | Fotografía/galería de perfil sanitario.                   | <img src="public/icons/settings-config.svg" width="54" alt="Settings" />  | `icons/settings-config.svg`  | Configuración y preferencias de cuenta.        |
|  <img src="public/icons/files-download.svg" width="54" alt="Download" />  | `icons/files-download.svg`   | Descarga/exportación de listados.                         | <img src="public/icons/medical-supplies.svg" width="54" alt="Supplies" /> | `icons/medical-supplies.svg` | Botiquín y suministros de planta.              |
| <img src="public/icons/pharmacy-discard.svg" width="54" alt="Pharmacy" /> | `icons/pharmacy-discard.svg` | Control y descarte seguro de medicación.                  |  <img src="public/icons/system-support.svg" width="54" alt="Support" />   | `icons/system-support.svg`   | Soporte técnico y mantenimiento hospitalario.  |

---

## 6. Diseños de Páginas de Error y Estados Vacíos (`public/illustrations/`)

El componente standalone [`ErrorPage`](src/app/components/error-page/error-page.component.ts) cubre cualquier ruta desconocida (`**`) o estado diagnóstico (`/error/404`, `/error/401`, `/error/403`, `/error/500`, `/error/offline`) con ilustraciones panorámicas SVG (`680×390`):

| Código / Ruta                                                     |                                   Ilustración SVG                                    | Significado Visual                                                                                               |
| :---------------------------------------------------------------- | :----------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------- |
| **`404` — No Encontrado**<br>`/error/404` o ruta desconocida `**` |     <img src="public/illustrations/error-404.svg" width="270" alt="Error 404" />     | Nuestra Pokémon enfermera revisa un plano plegable del hospital con signo `?` al no localizar el ala solicitada. |
| **`401` — Sesión Requerida**<br>`/error/401`                      |     <img src="public/illustrations/error-401.svg" width="270" alt="Error 401" />     | Solicita acreditación sanitaria frente a una tarjeta de identificación hospitalaria protegida con candado.       |
| **`403` — Acceso Restringido / Bloqueo**<br>`/error/403`          |     <img src="public/illustrations/error-403.svg" width="270" alt="Error 403" />     | Expresión de precaución junto a un escudo clínico blindado cuando el rol o el bloqueo impide el paso.            |
| **`500` — Fallo Interno del Servidor**<br>`/error/500`            |     <img src="public/illustrations/error-500.svg" width="270" alt="Error 500" />     | La enfermera cuida un monitor clínico con tirita médica mientras el sistema backend se estabiliza.               |
| **`Offline` — Sin Conexión API**<br>`/error/offline`              | <img src="public/illustrations/error-offline.svg" width="270" alt="Error Offline" /> | Dos conectores hospitalarios desenchufados indicando caída de red o servidor Symfony apagado.                    |
| **`0` — Sin Resultados / Vacío**                                  |  <img src="public/illustrations/empty-state.svg" width="270" alt="Estado Vacío" />   | Carpeta clínica abierta con lupa cuando un filtro o búsqueda por nombre no arroja coincidencias.                 |

---

## 7. Cómo se Ve y Se Usa cada Apartado de la App

```mermaid
flowchart LR
    Home["/home · Home<br>Wordmark + Turno Activo + Módulos"] --> Login["/login · Login<br>Panel Oscuro + Selector Rol + Alertas SVG"]
    Home --> List["/nurse-list · Nurse List<br>Banner SVG + Filtros + Ficha Detalle"]
    Home --> Search["/nurse-search · Nurse Search<br>Buscador + Chips + Acordeón"]
    Home -.-> Error["/error/:code & **<br>Centro Diagnóstico 404/401/403/500/Offline"]
```

### Recetas Rápidas de Componentes Reutilizables (`src/styles.css`)

Para mantener una apariencia idéntica en nuevas pantallas (como `Register` `#25` o `Profile` `#27`), utiliza directamente las clases globales de [`src/styles.css`](src/styles.css):

```html
<!-- Alerta de éxito tras POST /nurse o PUT /nurse/{id} -->
<div class="ns-alert ns-alert--success" role="status">
  <img src="icons/alert-success.svg" alt="" width="38" height="38" aria-hidden="true" />
  <span>Nurse account registered successfully! Redirecting to login…</span>
</div>

<!-- Alerta de error 409 Conflict o 422 Validation -->
<div class="ns-alert ns-alert--danger" role="alert">
  <img src="icons/alert-urgent.svg" alt="" width="38" height="38" aria-hidden="true" />
  <span>This hospital email is already registered.</span>
</div>

<!-- Botones semánticos CRUD -->
<button type="submit" class="ns-crud-btn ns-crud-btn--create">Register Nurse</button>
<button type="button" class="ns-crud-btn ns-crud-btn--update">Update Profile</button>
<button type="button" class="ns-crud-btn ns-crud-btn--delete">Delete Account</button>
```

---

## 8. Reglas de Accesibilidad y Responsive Design

- **Tres viewports verificados:** Escritorio (`1440×900`), Tablet (`768×1024`) y Móvil (`390×844`).
- **Contraste garantizado:** texto principal `#0D2E2D` sobre `#FFFFFF` (`13.8:1`), botones primarios `#114F4E` con texto blanco (`9.1:1`) e iconos con halo blanco y trazo `#114F4E` (> `3:1` WCAG 1.4.11).
- **Semántica accesible:** todos los iconos decorativos llevan `alt=""` y `aria-hidden="true"`, mientras que los logos principales, ilustraciones diagnósticas y botones mantienen etiquetas descriptivas y anillos `:focus-visible` nítidos.
- **Respeto a preferencias del usuario:** soporte para `@media (prefers-reduced-motion: reduce)` y `@media (forced-colors: active)`.
