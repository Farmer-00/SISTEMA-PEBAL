# SISTEMA INTEGRADO PEBAL 2026 - REGLAS INSTITUCIONALES Y DE DISEÑO

Este documento rige para todo el proyecto y todos sus módulos (CETPRO, CEBA, SECRETARÍA, DIRECCIÓN, COMPARTIDO).

---

## 1. MÓDULO DE CONTROL DE ASISTENCIA (`CETPRO/ASISTENCIA/`)
Para cualquier pestaña, ventana emergente, modal de justificaciones, vista de exportación o módulo complementario de Asistencias:
1. **Encabezado Oficial:** Mantener siempre el fondo sólido azul marino institucional `#07253d` (clase `.app-header` o `.pebal-header-institucional`), con textos, títulos e iconos en blanco nítido (`#ffffff`) y sin degradados.
   - Borde inferior: `border-bottom: 1px solid rgba(255, 255, 255, 0.12);`
2. **Botones de Navegación y Salida:**
   - Los botones de retorno deben mantenerse sobrios y limpios (ej. `.btn-volver-menu`).
   - Si se incorpora o utiliza un botón de "Cerrar Sesión", debe llevar obligatoriamente la clase oficial `"pebal-btn-logout"` de `COMPARTIDO/css/pebal-core.css`:
     * Fondo rojo `#dc2626`, hover `#b91c1c`, bordes redondeados `6px`.
     * Texto exacto: `"Cerrar Sesión"` (estrictamente sin flechas ni emoticones).
3. **Favicon:** Todo archivo HTML del módulo debe enlazar el favicon oficial institucional:
   ```html
   <link rel="icon" type="image/jpeg" href="../../COMPARTIDO/mini logo.jpg">
   ```
4. **Librerías Centralizadas:** Consumir siempre `exceljs`, `jspdf` y `autotable` desde `../../COMPARTIDO/libs/` sin duplicar librerías localmente.

---

## 2. REGLA DE CAPITALIZACIÓN (TITLE CASE)
- Los nombres de usuarios, profesores y alumnos deben siempre formatearse con Mayúscula Inicial en cada palabra (`Vilca Ayllon Gerson`, `Calla Condori Marcos Orlando`, usuario `Gerson`, etc.).
- Sin emojis decorativos innecesarios (salvo el icono de calendario `📅` en la selección de fecha).

---

## 3. MANDATO DE INTERCONEXIÓN TOTAL (100%) Y CONTROL DE PUNTOS CIEGOS
Toda la información del sistema debe fluir y estar interconectada en tiempo real sin excepción:
1. **Padrón Dinámico Bidireccional (Altas y Modificaciones):**
   - Cuando Secretaría matricula a un alumno nuevo o modifica los datos de uno existente (apellidos, nombres, curso asignado, teléfono, recibo), el cambio debe sincronizarse en vivo con Asistencia CETPRO, Portal Docente CETPRO, Dirección General y las nóminas de los Anexos (UGEL 01).
   - Ningún módulo debe hacer `return` prematuro al encontrar un DNI existente; debe actualizar los campos modificados en memoria.
2. **Generador de Anexos (UGEL 01):**
   - El Anexo 1 (y futuros Anexos 2, 3 y 4) deben consultar tanto el estado de avance (`getEstadoAnexo1`) como el padrón de alumnos en vivo (`getMatriculas`) desde Google Sheets, asegurando que las fichas imprimibles contengan la lista de estudiantes real y actualizada.
3. **Supervisión de Puntos Ciegos en Testeos:**
   - En cualquier testeo del sistema, certificar no solo que la interfaz cargue bien, sino que el ciclo de vida de la información (altas, ediciones, asistencias, avance curricular) esté 100% interconectado entre Secretaría, Docentes y Dirección.

---

## 4. CONTROL DE VERSIONES Y SINCRONIZACIÓN AUTOMÁTICA
- **Comando Clave de Usuario:** Si el usuario solicita `"Guarda todo"` (o variaciones como `"guarda todo"`, `"guarda y sube"`, etc.), el asistente ejecutará automáticamente el flujo completo de dos pasos:
  1. `git add .` y creación de un `git commit` con un mensaje descriptivo y claro de los cambios realizados.
  2. `git push origin main` para respaldar de inmediato en el repositorio remoto oficial de GitHub (`https://github.com/Farmer-00/SISTEMA-PEBAL.git`).
  3. Confirmar al usuario con el hash del commit y el estado limpio del repositorio.

