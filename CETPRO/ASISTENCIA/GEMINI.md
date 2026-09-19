# REGLAS PERMANENTES DE DISEÑO - CONTROL DE ASISTENCIA (SISTEMA PEBAL 2026)

Este documento establece las directrices de diseño y desarrollo obligatorias y permanentes para el módulo de **Control de Asistencias** (`CETPRO/ASISTENCIA/`), aplicables a cualquier futura pestaña, ventana emergente (modal), modal de justificaciones, vista de exportación o submódulo complementario.

---

## 1. Encabezado Oficial Institucional
- **Color de Fondo Sólido:** Debe mantener siempre el fondo sólido azul marino institucional `#07253d` (sin degradados ni gradientes).
- **Borde Inferior:** `border-bottom: 1px solid rgba(255, 255, 255, 0.12);`
- **Clases CSS Autorizadas:** Emplear la clase local `.app-header` o la clase maestra `.pebal-header-institucional` de `COMPARTIDO/css/pebal-core.css`.
- **Tipografía y Contraste:** Todos los textos, títulos principales (`h1`, `h2`), subtítulos (`p`) e insignias (`.info-badge`) deben mantener un contraste nítido con color blanco (`#ffffff`).

---

## 2. Botones de Navegación y Salida
- **Botones de Retorno / Menú:** Deben mantenerse sobrios y limpios (ej. `.btn-volver-menu` con fondo y borde translúcido blanco, texto `#ffffff`).
- **Botón de "Cerrar Sesión":**
  * Si se incorpora o utiliza un botón de cierre de sesión en cualquier vista o modal, debe llevar obligatoriamente la clase oficial `.pebal-btn-logout` de `COMPARTIDO/css/pebal-core.css`.
  * **Estilo obligatorio:** Fondo rojo `#dc2626`, hover `#b91c1c`, bordes redondeados `6px`, texto en blanco `#ffffff`.
  * **Texto exacto:** `"Cerrar Sesión"` (estrictamente sin flechas `←`, `→` ni emoticones `🚪`, `🔒`).
  * **Ejemplo estándar:**
    ```html
    <button type="button" class="pebal-btn-logout" id="btnLogout" onclick="window.PEBAL_AUTH.cerrarSesion('../../index.html')" title="Cerrar sesión">Cerrar Sesión</button>
    ```

---

## 3. Favicon Oficial
- Todo nuevo archivo HTML creado para este módulo debe incluir obligatoriamente el enlace al favicon oficial en su etiqueta `<head>`:
  ```html
  <link rel="icon" type="image/jpeg" href="../../COMPARTIDO/mini logo.jpg">
  ```

---

## 4. Consumo Centralizado
- Para nuevas vistas o modales, vincular las librerías y estilos centrales de `COMPARTIDO/`:
  ```html
  <link rel="stylesheet" href="../../COMPARTIDO/css/pebal-core.css">
  ```
- No duplicar librerías localmente; consumir `exceljs`, `jspdf` y `autotable` directamente desde `../../COMPARTIDO/libs/`.

---

> [!IMPORTANT]
> Esta directriz queda fijada como estándar visual permanente e inmutable del módulo de Asistencia.
