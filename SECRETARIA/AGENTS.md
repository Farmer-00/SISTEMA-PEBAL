# REGLAS PERMANENTES - MÓDULO DE SECRETARÍA (SISTEMA PEBAL 2026)

Este documento establece las directrices arquitectónicas, de estilo y desarrollo permanentes para el módulo de **SECRETARÍA** (`SECRETARIA/`).

---

## 1. ESTÁNDARES DE DISEÑO Y CLASES MAESTRAS
Para cualquier nueva vista, submódulo (caja, matrículas, padrón), reportes o ventanas emergentes (modales):
- **Consumo Obligatorio de Estilos Centralizados:**
  Vincular y consumir obligatoriamente las clases maestras de `COMPARTIDO/css/pebal-core.css`:
  ```html
  <link rel="stylesheet" href="../COMPARTIDO/css/pebal-core.css">
  ```
- **Encabezado Institucional:**
  El encabezado debe conservar siempre el fondo sólido `#07253d` bajo la clase:
  ```html
  <header class="pebal-header-institucional">
  ```
  Asegurando que títulos y textos permanezcan en color blanco (`#ffffff`).
- **Botón de Salida / Cierre de Sesión:**
  El botón de salida institucional debe emplear la clase maestra `pebal-btn-logout` (`#dc2626`) con el texto exacto `"Cerrar Sesión"`:
  ```html
  <button type="button" class="pebal-btn-logout" id="btnLogout" onclick="window.PEBAL_AUTH.cerrarSesion('../index.html')" title="Cerrar sesión">Cerrar Sesión</button>
  ```

---

## 2. POLÍTICA DE DELIMITACIÓN ESTRICTA
- **Ámbito exclusivo:** Todo el desarrollo, refactorización y creación de archivos complementarios se limitará estrictamente al directorio `SECRETARIA/`.
- **Prohibición de modificaciones externas:** Prohibido modificar o crear archivos fuera de `SECRETARIA/` sin previa autorización expresa del usuario.