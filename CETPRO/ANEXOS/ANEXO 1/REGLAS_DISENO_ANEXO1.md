# REGLAS PERMANENTES DE DISEÑO - MÓDULO ANEXO 1 (CETPRO PEBAL)
**SISTEMA PEBAL 2026 · CETPRO PEBAL LA INMACULADA (UGEL 01)**

Este documento establece las directrices arquitectónicas y visuales de carácter **obligatorio y permanente** para el módulo `CETPRO/ANEXOS/ANEXO 1`. Toda modificación presente y futura debe alinearse estrictamente a estos principios sin requerir recordatorios adicionales.

---

## 1. Integración con el Sistema de Diseño Central
El módulo debe estar siempre enlazado a la hoja de estilos institucional centralizada:
`<link rel="stylesheet" href="../../../COMPARTIDO/css/pebal-core.css">`

---

## 2. Clases Globales Heredadas Obligatorias

### A. Encabezados Institucionales (`.pebal-header-institucional`)
Cualquier nueva ventana, modal, subpestaña, cabecera de vista previa o tarjeta de control principal que actúe como cabecera debe implementar la clase oficial `.pebal-header-institucional`:
- **Fondo:** `#07253d` sólido.
- **Tipografía:** Color blanco (`#ffffff`) para todos los títulos (`h1`, `h2`, `h3`), descripciones (`p`), subtítulos y etiquetas (`span`, `label`).
- **Borde inferior:** `1px solid rgba(255, 255, 255, 0.12)`.
- **Sombra:** `0 4px 16px rgba(5, 25, 41, 0.25)`.

### B. Botones de Cierre de Sesión o Salida (`.pebal-btn-logout`)
Cualquier botón de desconexión, salida o cierre de sesión del usuario o docente debe implementar la clase oficial `.pebal-btn-logout`:
- **Texto:** `"Cerrar Sesión"` (o similar según contexto de salida).
- **Background:** `#dc2626`.
- **Hover:** `#b91c1c` (con borde `#991b1b` y sombra de elevación).
- **Border:** `1px solid #b91c1c`.
- **Color:** `#ffffff`.
- **Border Radius:** `6px`.
- **Padding:** `0.45rem 0.95rem`.
- **Font Size:** `0.82rem`.
- **Font Weight:** `600`.

### C. Identidad Visual y Favicon
- El favicon institucional de todo documento HTML del módulo debe apuntar invariablemente a:
  `<link rel="icon" type="image/jpeg" href="mini logo.jpg">`
- No alterar ni reemplazar la ruta del favicon institucional.

---

## 3. Ámbito y Seguridad de Código
- El espacio de trabajo del asistente o desarrollador queda restringido **EXCLUSIVAMENTE** al directorio `CETPRO/ANEXOS/ANEXO 1`.
- Los archivos en `COMPARTIDO/` o fuera de este directorio no deben modificarse directamente desde este entorno de trabajo.
