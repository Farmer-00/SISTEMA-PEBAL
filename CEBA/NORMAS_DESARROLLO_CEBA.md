# NORMAS DE DESARROLLO - MODULO CEBA
## Sistema PEBAL 2026 - Vigencia: Indefinida

> Estado   : DEFINITIVO - Norma de desarrollo oficial del modulo CEBA.
> Ruta     : g:\Mi unidad\APLICACIONES\PEBAL\SISTEMA PEBAL\CEBA\
> Autoridad: Establecida en sesion de desarrollo CEBA - 11/09/2026.

---

## REGLA 1 - Vinculacion CSS Global Obligatoria

Todo archivo HTML nuevo dentro de CEBA/ DEBE incluir en su <head>:

  <link rel="stylesheet" href="../COMPARTIDO/css/pebal-core.css">

- Va siempre como PRIMER <link> de estilos, antes de cualquier CSS propio.
- PRERREQUISITO EXTERNO: pebal-core.css debe existir en COMPARTIDO/css/
  Su creacion es responsabilidad del contexto que administra COMPARTIDO/.

---

## REGLA 2 - Encabezado Institucional Obligatorio

Todo <header> de cualquier vista en CEBA/ debe:
  Clase obligatoria : pebal-header-institucional
  Fondo             : background: #07253d  (azul solido institucional)
  Separador inferior: border-bottom: 1px solid rgba(255,255,255,0.12)
  Texto             : color: #ffffff

  <header class="pebal-header-institucional"> ... </header>

CSS estandar (definir en pebal-core.css):
  .pebal-header-institucional {
    background    : #07253d;
    color         : #ffffff;
    border-bottom : 1px solid rgba(255,255,255,0.12);
    padding       : 1.1rem 2rem;
    box-shadow    : 0 4px 12px rgba(7,37,61,0.25);
  }

---

## REGLA 3 - Boton de Cierre de Sesion Estandar

Todo boton de sesion en CEBA/ debe:
  Clase obligatoria: pebal-btn-logout
  Texto exacto     : Cerrar Sesion  (sin flechas ni iconos)

  <button class="pebal-btn-logout"
          onclick="window.PEBAL_AUTH.cerrarSesion('../index.html')">
    Cerrar Sesion
  </button>

CSS estandar (definir en pebal-core.css):
  .pebal-btn-logout       { background:#dc2626; border:1px solid #b91c1c;
                            color:#fff; padding:0.45rem 0.95rem;
                            font-size:0.82rem; font-weight:600;
                            border-radius:6px; cursor:pointer;
                            transition:all 0.15s ease; }
  .pebal-btn-logout:hover { background:#b91c1c; }

---

## Checklist para Nuevos Archivos CEBA

  [ ] <link> a pebal-core.css incluido como primer CSS.
  [ ] <header> usa clase pebal-header-institucional con fondo #07253d.
  [ ] Titulos en #ffffff, subtitulos en #bfdbfe.
  [ ] Boton sesion usa clase pebal-btn-logout con texto 'Cerrar Sesion'.
  [ ] No se tocan archivos fuera de CEBA/ sin aprobacion explicita.

---
Documento registrado: 11/09/2026 - Sistema PEBAL 2026 - Modulo CEBA
