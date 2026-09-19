# REGLAS PERMANENTES DE ARQUITECTURA Y DISEÑO INSTITUCIONAL
## MÓDULO DE DIRECCIÓN GENERAL — SISTEMA PEBAL 2026

**Ámbito:** Exclusivo para la carpeta `DIRECCION` y todos sus submódulos, subvistas, modales y reportes.  
**Vigencia:** Estándar obligatorio definitivo para la Fase 1 actual y futuras fases (Fase 2: Calificaciones y Reportes Modulares, Vistas de Supervisión Pedagógica, Exportaciones y Modales Ejecutivos).

---

### 1. Inclusión Obligatoria en `<head>`
Todo nuevo archivo HTML, subvista o reporte modular que se cree en la carpeta `DIRECCION` debe incluir obligatoriamente:
- **Favicon Oficial:**
  ```html
  <link rel="icon" type="image/jpeg" href="../COMPARTIDO/mini logo.jpg">
  ```
- **Hoja de Estilos Central:**
  ```html
  <link rel="stylesheet" href="../COMPARTIDO/css/pebal-core.css">
  ```
- **Tipografía Institucional:**
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  ```

---

### 2. Encabezado Oficial (`pebal-header-institucional`)
- Todo encabezado de módulo o subvista debe incorporar la clase global **`pebal-header-institucional`**.
- **Fondo:** Sólido azul marino carbón `#07253d` (estricta prohibición de degradés o gradientes).
- **Tipografía:** Nítida en color blanco `#ffffff`.
- **Sombra:** Sombra institucional nítida (`box-shadow: 0 4px 16px rgba(5, 25, 41, 0.25)`).
- **Subtítulo:** Delimitado estrictamente a *"Centro de Supervisión Académica"* o al rol directivo institucional correspondiente.
- **Identidad Directiva Oficial:** Dra. Naara Eunice Medina Altamirano (Directora General PEBAL).

---

### 3. Botón de Cerrar Sesión (`pebal-btn-logout`)
- Todo botón de cierre de sesión debe llevar la clase oficial **`pebal-btn-logout`**.
- **Texto exacto:** `Cerrar Sesión`.
- **Fondo:** Rojo `#dc2626`.
- **Hover:** Rojo oscuro `#b91c1c`.
- **Bordes / Esquinas:** Redondeadas a `6px` (`var(--pebal-radius-sm)`).
- **Iconografía:** Limpio, sin flechas ni emoticones.
- **Implementación HTML canónica:**
  ```html
  <button type="button" class="pebal-btn-logout" id="btnLogout" title="Cerrar sesión segura">
    <span>Cerrar Sesión</span>
  </button>
  ```
- **Integración con Autenticación:**
  ```javascript
  if (window.PEBAL_AUTH && typeof window.PEBAL_AUTH.cerrarSesion === 'function') {
    window.PEBAL_AUTH.cerrarSesion('../index.html');
  } else {
    sessionStorage.removeItem('pebal_usuario');
    localStorage.removeItem('pebal_usuario');
    window.location.href = '../index.html';
  }
  ```

---

### 4. Resumen de Clases CSS Globales de Dirección
```css
/* Encabezado Institucional Sólido */
.pebal-header-institucional {
  background: #07253d;
  color: #ffffff;
  padding: 0.9rem 1.8rem;
  box-shadow: 0 4px 16px rgba(5, 25, 41, 0.25);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

/* Botón Oficial de Cerrar Sesión */
.pebal-btn-logout {
  background: #dc2626;
  border: 1px solid #b91c1c;
  color: #ffffff;
  padding: 0.45rem 0.85rem;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.15s ease;
}

.pebal-btn-logout:hover {
  background: #b91c1c;
}
```
