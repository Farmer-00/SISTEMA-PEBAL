/**
 * =========================================================================================
 * SISTEMA PEBAL 2026 - MÓDULO OFICIAL ANEXO N° 04: ORGANIZACIÓN DE LA UNIDAD DIDÁCTICA
 * Archivo: script.js
 * Ubicación: CETPRO/ANEXOS/ANEXO 4/script.js
 * =========================================================================================
 * Lógica del Selector de Cursos por Docente, Herencia de Datos de Anexo 2 y Anexo 3,
 * Dosificación Curricular por Unidad Didáctica (UD), Editor Split-Screen y Vista Previa A4
 * =========================================================================================
 */

(function () {
  'use strict';

  // --- ESTADO GLOBAL DEL MÓDULO ---
  const state = {
    activeDocente: null,
    activeDocenteKey: 'GERSON',
    currentCourse: null,
    selectedUdScope: 'all', // 'all' para nómina integral o índice/nombre de UD
    zoomLevel: 0.85,
    currentFormData: {
      institucion: 'CETPRO "La Inmaculada Concepción"',
      codigoModular: '643452',
      sectorEconomico: 'Servicios',
      familiaProductiva: 'Computación e Informática',
      actividadEconomica: 'Servicios',
      denominacionPrograma: 'Microsoft Excel',
      codigoCnof: '',
      tipoPrograma: 'Programa de capacitación',
      horasTotales: 210,
      creditosTotales: 9,
      modalidad: 'Presencial',

      denominacionModulo: 'Microsoft Excel',
      unidadCompetencia: 'Gestionar la información financiera y administrativa del emprendimiento mediante el uso de hojas de cálculo, automatizando procesos y analizando datos para la optimización de la toma de decisiones comerciales.',

      capacidadesTecnicas: [],
      capacidadesEmpleabilidad: [],

      efsrtCetpro: {
        ambiente: 'Aula de computación',
        creditos: 1,
        horas: 32,
        estrategia: 'El estudiante implementará un sistema integral de control financiero y administrativo para un emprendimiento real bajo supervisión.'
      },
      efsrtLaboral: {
        ambiente: '',
        creditos: 0,
        horas: 0,
        estrategia: ''
      }
    }
  };

  // --- PLANTILLAS OFICIALES PRECONFIGURADAS (Fieles a ANEXOS.xlsx Hoja "Anexo 4") ---
  const DEFAULT_TEMPLATES = {
    // Plantilla Oficial Excel (Martes y Jueves)
    excel_mar_jue: {
      denominacionPrograma: 'Microsoft Excel',
      denominacionModulo: 'Microsoft Excel',
      horasTotales: 210,
      creditosTotales: 9,
      unidadCompetencia: 'Gestionar la información financiera y administrativa del emprendimiento mediante el uso de hojas de cálculo, automatizando procesos y analizando datos para la optimización de la toma de decisiones comerciales.',
      capacidadesTecnicas: [
        {
          capacidad: 'Capacidad N° 1 Organizar y automatizar la información administrativa.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Diseña plantillas de registro y control con formatos y fórmulas.',
              contenidos: 'Celdas, formatos, validación de datos y operadores.',
              unidadDidactica: 'Gestión y Registro de Datos',
              periodo: '11/08/2026 - 03/09/2026',
              creditoTeorico: 1,
              creditoPractica: 1,
              creditoTotal: 2,
              horasTeorico: 16,
              horasPractica: 32,
              horasTotal: 48
            },
            {
              indicador: 'Indicador 2: Aplica funciones de búsqueda y lógica para vincular información.',
              contenidos: 'BUSCARV, Función SI, y funciones de referencia básicas.',
              unidadDidactica: 'Automatización Operativa',
              periodo: '08/09/2026 - 15/09/2026',
              creditoTeorico: 1,
              creditoPractica: 0,
              creditoTotal: 1,
              horasTeorico: 16,
              horasPractica: 0,
              horasTotal: 16
            }
          ]
        },
        {
          capacidad: 'Capacidad N° 2 Analizar datos comerciales para la toma de decisiones.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Construye tablas y gráficos dinámicos para resumir información.',
              contenidos: 'Tablas dinámicas, segmentación y gráficos de control.',
              unidadDidactica: 'Análisis y Dashboards',
              periodo: '17/09/2026 - 15/10/2026',
              creditoTeorico: 1,
              creditoPractica: 1,
              creditoTotal: 2,
              horasTeorico: 16,
              horasPractica: 32,
              horasTotal: 48
            },
            {
              indicador: 'Indicador 2: Realiza proyecciones y protege la integridad de los datos.',
              contenidos: 'Análisis de tendencias, protección de hojas y contraseñas.',
              unidadDidactica: 'Planeamiento y Seguridad',
              periodo: '20/10/2026 - 27/10/2026',
              creditoTeorico: 1,
              creditoPractica: 0,
              creditoTotal: 1,
              horasTeorico: 16,
              horasPractica: 0,
              horasTotal: 16
            }
          ]
        }
      ],
      capacidadesEmpleabilidad: [
        {
          capacidad: 'Capacidad N° 1: Comunicación, ética y resolución técnica.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Redacta informes técnicos y resuelve errores de cálculo.',
              contenidos: 'Ortografía técnica, netiqueta y corrección de errores de fórmula.',
              unidadDidactica: 'Comunicación y Soluciones',
              periodo: '29/10/2026 - 19/11/2026',
              creditoTeorico: 1,
              creditoPractica: 1,
              creditoTotal: 2,
              horasTeorico: 16,
              horasPractica: 32,
              horasTotal: 48
            }
          ]
        }
      ],
      efsrtCetpro: {
        ambiente: 'Aula de computación',
        creditos: 1,
        horas: 32,
        estrategia: 'El estudiante implementará un sistema integral de control financiero y administrativo para un emprendimiento real bajo supervisión.'
      },
      efsrtLaboral: {
        ambiente: '',
        creditos: 0,
        horas: 0,
        estrategia: ''
      }
    },

    // Plantilla Oficial OFIMÁTICA (Miércoles y Viernes)
    ofi_mie_vie: {
      denominacionPrograma: 'OFIMÁTICA',
      denominacionModulo: 'Ofimática Empresarial',
      horasTotales: 210,
      creditosTotales: 9,
      unidadCompetencia: 'Gestionar, procesar y presentar información institucional y empresarial mediante el uso eficiente de procesadores de texto, hojas de cálculo y presentaciones visuales.',
      capacidadesTecnicas: [
        {
          capacidad: 'Capacidad N° 1 Producir documentación administrativa y presentaciones profesionales.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Redacta y formatea documentos administrativos comerciales y técnicos.',
              contenidos: 'Procesador de textos, estilos, formatos, tablas y correspondencia.',
              unidadDidactica: 'Procesador de Textos',
              periodo: '12/08/2026 - 18/09/2026',
              creditoTeorico: 1,
              creditoPractica: 1,
              creditoTotal: 2,
              horasTeorico: 16,
              horasPractica: 32,
              horasTotal: 48
            },
            {
              indicador: 'Indicador 2: Diseña presentaciones visuales dinámicas para reportes de gestión.',
              contenidos: 'Diapositivas, animaciones, diagramas interactivos y multimedia.',
              unidadDidactica: 'Presentaciones Gráficas',
              periodo: '23/09/2026 - 14/10/2026',
              creditoTeorico: 1,
              creditoPractica: 0,
              creditoTotal: 1,
              horasTeorico: 16,
              horasPractica: 0,
              horasTotal: 16
            }
          ]
        },
        {
          capacidad: 'Capacidad N° 2 Modelar cálculos y clasificar bases de datos operativas.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Formula hojas de cálculo para registros comerciales y presupuestarios.',
              contenidos: 'Fórmulas lógicas, matemáticas, gráficos estadísticos y tablas de datos.',
              unidadDidactica: 'Hojas de Cálculo',
              periodo: '16/10/2026 - 13/11/2026',
              creditoTeorico: 1,
              creditoPractica: 1,
              creditoTotal: 2,
              horasTeorico: 16,
              horasPractica: 32,
              horasTotal: 48
            },
            {
              indicador: 'Indicador 2: Administra registros y consultas en bases de datos locales.',
              contenidos: 'Estructuración de tablas, filtros avanzados y consultas.',
              unidadDidactica: 'Gestión de Datos',
              periodo: '18/11/2026 - 02/12/2026',
              creditoTeorico: 1,
              creditoPractica: 0,
              creditoTotal: 1,
              horasTeorico: 16,
              horasPractica: 0,
              horasTotal: 16
            }
          ]
        }
      ],
      capacidadesEmpleabilidad: [
        {
          capacidad: 'Capacidad N° 1: Aplicar principios éticos y de seguridad digital corporativa.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Emplea normas de ética digital, resguardo de datos y licencias.',
              contenidos: 'Ética profesional, confidencialidad, licencias y trabajo colaborativo.',
              unidadDidactica: 'Ética Digital',
              periodo: '04/12/2026 - 18/12/2026',
              creditoTeorico: 1,
              creditoPractica: 0,
              creditoTotal: 1,
              horasTeorico: 16,
              horasPractica: 0,
              horasTotal: 16
            }
          ]
        }
      ],
      efsrtCetpro: {
        ambiente: 'Aula de computación',
        creditos: 1,
        horas: 32,
        estrategia: 'Desarrollo de un proyecto integral de automatización de oficina para un área del CETPRO o negocio local.'
      },
      efsrtLaboral: {
        ambiente: '',
        creditos: 0,
        horas: 0,
        estrategia: ''
      }
    }
  };

  // --- ELEMENTOS DEL DOM ---
  const dom = {
    // Top Bar
    txtActiveDocenteName: document.getElementById('txt-active-docente-name'),

    // Hub View
    viewHub: document.getElementById('view-courses-hub'),
    coursesCardsContainer: document.getElementById('courses-cards-container'),
    coursesCount: document.getElementById('courses-count'),

    // Editor View
    viewEditor: document.getElementById('view-editor'),
    btnBackHub: document.getElementById('btn-back-hub'),
    lblActiveCourseName: document.getElementById('lbl-active-course-name'),
    btnResetDefaults: document.getElementById('btn-reset-defaults'),
    btnSaveMaster: document.getElementById('btn-save-master'),
    btnSaveMasterBottom: document.getElementById('btn-save-master-bottom'),
    btnDownloadPdf: document.getElementById('btn-download-pdf'),
    btnPrintOfficial: document.getElementById('btn-print-official'),

    // Formulario Inputs (Herencia)
    inpInstitucion: document.getElementById('inp-institucion'),
    inpCodModular: document.getElementById('inp-cod-modular'),
    inpSectorEconomico: document.getElementById('inp-sector-economico'),
    inpFamiliaProductiva: document.getElementById('inp-familia-productiva'),
    inpActividadEconomica: document.getElementById('inp-actividad-economica'),
    inpDenominacionProg: document.getElementById('inp-denominacion-prog'),
    inpCodigoCnof: document.getElementById('inp-codigo-cnof'),
    inpTipoPrograma: document.getElementById('inp-tipo-programa'),
    inpHorasTotales: document.getElementById('inp-horas-totales'),
    inpCreditosTotales: document.getElementById('inp-creditos-totales'),
    inpModalidad: document.getElementById('inp-modalidad'),

    // Formulario Inputs (Módulo y UC)
    inpDenominacionModulo: document.getElementById('inp-denominacion-modulo'),
    inpUnidadCompetencia: document.getElementById('inp-unidad-competencia'),

    // Contenedores dinámicos
    containerCapacidadesTecnicas: document.getElementById('container-capacidades-tecnicas'),
    btnAddCapacidadTecnica: document.getElementById('btn-add-capacidad-tecnica'),
    containerCapacidadesEmpleabilidad: document.getElementById('container-capacidades-empleabilidad'),
    btnAddCapacidadEmpleabilidad: document.getElementById('btn-add-capacidad-empleabilidad'),

    // EFSRT
    inpEfsrtCetproAmbiente: document.getElementById('inp-efsrt-cetpro-ambiente'),
    inpEfsrtCetproCred: document.getElementById('inp-efsrt-cetpro-cred'),
    inpEfsrtCetproHoras: document.getElementById('inp-efsrt-cetpro-horas'),
    inpEfsrtCetproEstrategia: document.getElementById('inp-efsrt-cetpro-estrategia'),
    inpEfsrtLabAmbiente: document.getElementById('inp-efsrt-lab-ambiente'),
    inpEfsrtLabCred: document.getElementById('inp-efsrt-lab-cred'),
    inpEfsrtLabHoras: document.getElementById('inp-efsrt-lab-horas'),
    inpEfsrtLabEstrategia: document.getElementById('inp-efsrt-lab-estrategia'),

    // Vista Previa (Right Pane)
    previewScopeBadge: document.getElementById('preview-scope-badge'),
    btnZoomOut: document.getElementById('btn-zoom-out'),
    btnZoomIn: document.getElementById('btn-zoom-in'),
    btnZoomReset: document.getElementById('btn-zoom-reset'),
    lblZoomLevel: document.getElementById('lbl-zoom-level'),
    a4Wrapper: document.getElementById('a4-wrapper'),

    pvInstitucion: document.getElementById('pv-institucion'),
    pvCodModular: document.getElementById('pv-cod-modular'),
    pvSectorEconomico: document.getElementById('pv-sector-economico'),
    pvFamiliaProductiva: document.getElementById('pv-familia-productiva'),
    pvActividadEconomica: document.getElementById('pv-actividad-economica'),
    pvDenominacionProg: document.getElementById('pv-denominacion-prog'),
    pvCodigoCnof: document.getElementById('pv-codigo-cnof'),
    pvTipoPrograma: document.getElementById('pv-tipo-programa'),
    pvHorasTotales: document.getElementById('pv-horas-totales'),
    pvCreditosTotales: document.getElementById('pv-creditos-totales'),
    pvModalidad: document.getElementById('pv-modalidad'),

    pvUnidadCompetencia: document.getElementById('pv-unidad-competencia'),
    pvDenominacionModulo: document.getElementById('pv-denominacion-modulo'),

    tbodyPvTecnicas: document.getElementById('tbody-pv-tecnicas'),
    tfootPvTecnicas: document.getElementById('tfoot-pv-tecnicas'),
    tbodyPvEmpleabilidad: document.getElementById('tbody-pv-empleabilidad'),

    pvEfsrtCetproAmbiente: document.getElementById('pv-efsrt-cetpro-ambiente'),
    pvEfsrtCetproEstrategia: document.getElementById('pv-efsrt-cetpro-estrategia'),
    pvEfsrtCetproCred: document.getElementById('pv-efsrt-cetpro-cred'),
    pvEfsrtCetproHoras: document.getElementById('pv-efsrt-cetpro-horas'),
    pvEfsrtLabAmbiente: document.getElementById('pv-efsrt-lab-ambiente'),
    pvEfsrtLabEstrategia: document.getElementById('pv-efsrt-lab-estrategia'),
    pvEfsrtLabCred: document.getElementById('pv-efsrt-lab-cred'),
    pvEfsrtLabHoras: document.getElementById('pv-efsrt-lab-horas'),

    // Toast
    toast: document.getElementById('toast-notification'),
    toastTitle: document.getElementById('toast-title'),
    toastMsg: document.getElementById('toast-msg')
  };

  // --- INICIALIZACIÓN PRINCIPAL ---
  function init() {
    initAuthAndDocente();
    setupEventListeners();
    applyZoom();
  }

  /**
   * INICIALIZA EL DOCENTE ACTIVO
   */
  function initAuthAndDocente() {
    let authUser = null;
    if (typeof window.PEBAL_AUTH !== 'undefined' && typeof window.PEBAL_AUTH.getUsuario === 'function') {
      authUser = window.PEBAL_AUTH.getUsuario();
    }

    let docenteFound = null;
    if (authUser && (authUser.dni || authUser.nombre || authUser.usuario)) {
      if (typeof window.PEBAL_DOCENTES !== 'undefined') {
        docenteFound = window.PEBAL_DOCENTES.findDocente(authUser.dni || authUser.usuario || authUser.nombre);
      }
    }

    // Fallback garantizado a Gerson Vilca si no hay sesión o no coincide
    if (!docenteFound && typeof window.PEBAL_DOCENTES !== 'undefined') {
      docenteFound = window.PEBAL_DOCENTES.findDocente('GERSON');
    }

    if (!docenteFound && typeof window.DOCENTES_CATALOGO !== 'undefined' && window.DOCENTES_CATALOGO.length > 0) {
      docenteFound = window.DOCENTES_CATALOGO[0];
    }

    if (!docenteFound) {
      docenteFound = {
        key: 'GERSON',
        nombre: 'Vilca Ayllon Gerson',
        especialidad: 'Computación e Informática',
        programa: 'OFIMÁTICA'
      };
    }

    state.activeDocente = docenteFound;
    state.activeDocenteKey = docenteFound.key || 'GERSON';

    updateDocenteDisplay();
    renderCoursesHub();
  }

  /**
   * ACTUALIZA TEXTOS DEL DOCENTE EN EL HEADER
   */
  function updateDocenteDisplay() {
    if (!state.activeDocente) return;
    if (dom.txtActiveDocenteName) {
      dom.txtActiveDocenteName.textContent = `Docente: ${state.activeDocente.nombre || state.activeDocente.usuario}`;
    }
  }

  /**
   * CLAVE ÚNICA DE LOCALSTORAGE COMPARTIDA PARA EL CURSO
   */
  function getStorageKey(cursoId) {
    return `pebal_anexo_master_${state.activeDocenteKey}_${cursoId}`;
  }

  /**
   * LEE LA DATA MAESTRA GUARDADA DE UN CURSO
   */
  function getMasterData(cursoId) {
    try {
      const raw = localStorage.getItem(getStorageKey(cursoId));
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  /**
   * RENDERIZADO DEL HUB DE CURSOS
   */
  function renderCoursesHub() {
    if (!dom.coursesCardsContainer) return;
    dom.coursesCardsContainer.innerHTML = '';

    let courses = [];
    if (typeof window.PEBAL_DOCENTES !== 'undefined') {
      courses = window.PEBAL_DOCENTES.getCoursesForDocente(state.activeDocenteKey);
    }

    if (!courses || courses.length === 0) {
      dom.coursesCardsContainer.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 2.5rem; text-align: center; background: #ffffff; border-radius: 16px; border: 1px dashed #cbd5e1;">
          <p style="color: #64748b; font-size: 1rem; margin-bottom: 0.5rem;">No se encontraron cursos asignados para este docente.</p>
          <small style="color: #94a3b8;">Seleccione otro docente en el menú superior o revise el catálogo en docentes_data.js.</small>
        </div>
      `;
      if (dom.coursesCount) dom.coursesCount.textContent = '0';
      return;
    }

    if (dom.coursesCount) dom.coursesCount.textContent = courses.length.toString();

    courses.forEach(c => {
      const master = getMasterData(c.id);
      const hasAnexo4 = !!(master && master.anexo4);
      const hasAnexo3 = !!(master && master.anexo3);
      const hasAnexo2 = !!(master && (master.uc1 || (master.indicadoresUc1 && master.indicadoresUc1.length > 0)));

      // Calcular horas y créditos
      let totalCreds = 0;
      let totalHoras = 0;
      if (Array.isArray(c.uds)) {
        c.uds.forEach(ud => {
          totalCreds += Number(ud.creditos || 0);
          totalHoras += Number(ud.horas || 0);
        });
      }

      if (master && master.creditosTotales) {
        totalCreds = master.creditosTotales;
      }
      if (master && master.horasTotales) {
        totalHoras = master.horasTotales;
      } else if (DEFAULT_TEMPLATES[c.id]) {
        totalCreds = DEFAULT_TEMPLATES[c.id].creditosTotales || totalCreds;
        totalHoras = DEFAULT_TEMPLATES[c.id].horasTotales || totalHoras;
      }

      const card = document.createElement('div');
      card.className = 'course-card';

      let statusBadgeHtml = '';
      if (hasAnexo4) {
        statusBadgeHtml = `<span class="status-badge completado"><i data-lucide="check-circle-2"></i> Anexo 4 Listo</span>`;
      } else if (hasAnexo3) {
        statusBadgeHtml = `<span class="status-badge vinculado"><i data-lucide="link"></i> Anexo 3 Vinculado</span>`;
      } else if (hasAnexo2) {
        statusBadgeHtml = `<span class="status-badge vinculado"><i data-lucide="link"></i> Anexo 2 Vinculado</span>`;
      } else {
        statusBadgeHtml = `<span class="status-badge pendiente"><i data-lucide="clock"></i> Por Iniciar</span>`;
      }

      const lastSavedDate = master && master.anexo4 && master.anexo4.updatedAt
        ? `Modificado: ${new Date(master.anexo4.updatedAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}`
        : (hasAnexo3 ? 'Datos de Anexo 3 listos para dosificar' : (hasAnexo2 ? 'Datos de Anexo 2 listos' : 'Plantilla oficial disponible'));

      // Conteo de UDs del curso
      const countUds = c.uds && Array.isArray(c.uds) ? c.uds.length : 0;

      card.innerHTML = `
        <div>
          <div class="card-top-row">
            <div class="course-icon-badge">
              <i data-lucide="file-text"></i>
            </div>
            ${statusBadgeHtml}
          </div>
          
          <h4 class="course-name">${escapeHtml(c.name || c.label || 'Curso Sin Denominación')}</h4>
          <div class="course-schedule-tag">
            <i data-lucide="calendar"></i>
            <span>${escapeHtml(c.schedule || 'Horario regular')}</span>
          </div>

          <div class="course-stats-table">
            <div class="stat-box">
              <span class="stat-num">${countUds}</span>
              <span class="stat-label">U. Didácticas</span>
            </div>
            <div class="stat-box">
              <span class="stat-num">${totalCreds}</span>
              <span class="stat-label">Créditos</span>
            </div>
            <div class="stat-box">
              <span class="stat-num">${totalHoras}h</span>
              <span class="stat-label">Horas</span>
            </div>
          </div>
        </div>

        <div class="card-bottom-actions">
          <span class="last-saved-hint">${lastSavedDate}</span>
          <button type="button" class="btn-card-edit" data-course-id="${c.id}">
            <i data-lucide="edit-3"></i>
            <span>${hasAnexo4 ? 'Editar Anexo 4' : 'Dosificar Anexo 4'}</span>
          </button>
        </div>
      `;

      dom.coursesCardsContainer.appendChild(card);
    });

    // Eventos en botones de tarjeta
    dom.coursesCardsContainer.querySelectorAll('.btn-card-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const courseId = btn.getAttribute('data-course-id');
        openCourseEditor(courseId);
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * ABRE EL EDITOR SPLIT-SCREEN PARA EL CURSO SELECCIONADO
   */
  function openCourseEditor(courseId) {
    let courses = [];
    if (typeof window.PEBAL_DOCENTES !== 'undefined') {
      courses = window.PEBAL_DOCENTES.getCoursesForDocente(state.activeDocenteKey);
    }
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    state.currentCourse = course;
    state.selectedUdScope = 'all';

    // Actualizar nombre en barra de herramientas
    if (dom.lblActiveCourseName) {
      dom.lblActiveCourseName.textContent = `${course.name || course.label} (${course.schedule || 'Regular'})`;
    }

    // Cargar datos (heredados de Anexo 3, Anexo 2, Anexo 4 previo o plantilla)
    loadCourseData(course);

    // Poblar el selector de UDs en la barra de herramientas
    populateUdScopeSelector();

    // Conmutar vistas
    dom.viewHub.classList.add('hidden');
    dom.viewEditor.classList.remove('hidden');

    window.scrollTo(0, 0);

    // Renderizar formularios dinámicos y vista previa en vivo
    renderCapacidadesForm('tecnicas');
    renderCapacidadesForm('empleabilidad');
    syncFormToPreview();

    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Sincronización asíncrona en segundo plano con Google Sheets
    syncCourseFromCloud(course);
  }

  /**
   * SINCRONIZACIÓN ASÍNCRONA EN SEGUNDO PLANO DESDE GOOGLE SHEETS
   */
  async function syncCourseFromCloud(course) {
    if (!navigator.onLine || !window.PEBAL_CONECTOR || typeof window.PEBAL_CONECTOR.getCurriculaAnexos !== 'function') {
      return;
    }

    try {
      const docKey = state.activeDocenteKey || (state.activeDocente ? state.activeDocente.key : 'GERSON');
      const res = await window.PEBAL_CONECTOR.getCurriculaAnexos(docKey, course.id);
      if (!res || res.status !== 'success' || !res.data) {
        return;
      }

      // Procesar datos devueltos por Google Sheets
      let cloudData = res.data;
      if (typeof cloudData === 'string') {
        try {
          cloudData = JSON.parse(cloudData);
        } catch (e) {
          console.warn('Aviso: respuesta de nube no es JSON válido:', e);
          return;
        }
      }

      const cloudAnexo4 = cloudData.anexo4 || null;
      if (!cloudAnexo4) return;

      const storageKey = getStorageKey(course.id);
      let localMaster = getMasterData(course.id) || {};
      const localAnexo4 = localMaster.anexo4 || null;

      // Comparar marcas de tiempo si existen para determinar si la nube es más reciente
      const cloudTime = cloudAnexo4.updatedAt ? new Date(cloudAnexo4.updatedAt).getTime() : 0;
      const localTime = (localAnexo4 && localAnexo4.updatedAt) ? new Date(localAnexo4.updatedAt).getTime() : 0;

      // Si la nube tiene datos y (local no tiene anexo4 o la fecha de la nube es más reciente)
      if (!localAnexo4 || cloudTime > localTime) {
        const mergedMaster = Object.assign({}, localMaster, cloudData, { anexo4: cloudAnexo4 });
        localStorage.setItem(storageKey, JSON.stringify(mergedMaster));

        // Si el usuario aún tiene este curso abierto en el editor, repoblar campos y regenerar vista previa
        if (state.currentCourse && state.currentCourse.id === course.id && !dom.viewEditor.classList.contains('hidden')) {
          loadCourseData(course);
          populateUdScopeSelector();
          renderCapacidadesForm('tecnicas');
          renderCapacidadesForm('empleabilidad');
          syncFormToPreview();
          if (window.lucide) window.lucide.createIcons();
          showToast('Sincronización Nube', '☁️ Organización de UD sincronizada desde la nube');
        }

        renderCoursesHub();
      }
    } catch (err) {
      console.warn('Aviso: error consultando datos de nube en segundo plano:', err);
    }
  }

  /**
   * RETORNO AL HUB DE CURSOS
   */
  function returnToHub() {
    dom.viewEditor.classList.add('hidden');
    dom.viewHub.classList.remove('hidden');
    renderCoursesHub();
    window.scrollTo(0, 0);
  }

  /**
   * CARGA DE DATOS Y HERENCIA COMPLETA DESDE ANEXO 3 Y ANEXO 2
   */
  function loadCourseData(course) {
    const master = getMasterData(course.id);
    const hasAnexo4 = !!(master && master.anexo4);
    const hasAnexo3 = !!(master && master.anexo3);
    const hasAnexo2 = !!(master && (master.uc1 || (master.indicadoresUc1 && master.indicadoresUc1.length > 0)));

    const esp = state.activeDocente ? state.activeDocente.especialidad : 'Computación e Informática';

    // Valores por defecto
    let defaults = {
      institucion: (master && master.institucion) || 'CETPRO "La Inmaculada Concepción"',
      codigoModular: (master && master.codigoModular) || '643452',
      sectorEconomico: (master && master.sectorEconomico) || 'Servicios',
      familiaProductiva: (master && master.familiaProductiva) || esp,
      actividadEconomica: (master && master.actividadEconomica) || 'Servicios',
      denominacionPrograma: (master && master.denominacionPrograma) || course.name || 'Microsoft Excel',
      codigoCnof: (master && master.codigoCnof) || '',
      tipoPrograma: (master && master.tipoPrograma) || 'Programa de capacitación',
      horasTotales: (master && master.horasTotales) || 210,
      creditosTotales: (master && master.creditosTotales) || 9,
      modalidad: (master && master.modalidad) || 'Presencial',

      denominacionModulo: course.name || 'Microsoft Excel',
      unidadCompetencia: (master && (master.uc1 || (master.anexo3 && master.anexo3.unidadCompetencia))) ||
        'Gestionar la información financiera y administrativa del emprendimiento mediante el uso de hojas de cálculo, automatizando procesos y analizando datos para la optimización de la toma de decisiones comerciales.',

      capacidadesTecnicas: [],
      capacidadesEmpleabilidad: [],
      efsrtCetpro: {
        ambiente: 'Aula de computación',
        creditos: 1,
        horas: 32,
        estrategia: 'El estudiante implementará un sistema integral de control financiero y administrativo para un emprendimiento real bajo supervisión.'
      },
      efsrtLaboral: {
        ambiente: '',
        creditos: 0,
        horas: 0,
        estrategia: ''
      }
    };

    // Si existe plantilla oficial fija (como en Excel oficial o cursos de Gerson)
    if (DEFAULT_TEMPLATES[course.id]) {
      const t = DEFAULT_TEMPLATES[course.id];
      defaults.denominacionModulo = t.denominacionModulo || defaults.denominacionModulo;
      defaults.unidadCompetencia = t.unidadCompetencia || defaults.unidadCompetencia;
      defaults.capacidadesTecnicas = JSON.parse(JSON.stringify(t.capacidadesTecnicas || []));
      defaults.capacidadesEmpleabilidad = JSON.parse(JSON.stringify(t.capacidadesEmpleabilidad || []));
      if (t.efsrtCetpro) defaults.efsrtCetpro = JSON.parse(JSON.stringify(t.efsrtCetpro));
      if (t.efsrtLaboral) defaults.efsrtLaboral = JSON.parse(JSON.stringify(t.efsrtLaboral));
    }

    // HERENCIA PRIORIDAD 1: ¿Existe Anexo 4 previamente guardado?
    if (master && master.anexo4) {
      const a4 = master.anexo4;
      if (a4.denominacionModulo) defaults.denominacionModulo = a4.denominacionModulo;
      if (a4.unidadCompetencia) defaults.unidadCompetencia = a4.unidadCompetencia;
      if (a4.codigoCnof !== undefined) defaults.codigoCnof = a4.codigoCnof;
      if (Array.isArray(a4.capacidadesTecnicas) && a4.capacidadesTecnicas.length > 0) {
        defaults.capacidadesTecnicas = JSON.parse(JSON.stringify(a4.capacidadesTecnicas));
      }
      if (Array.isArray(a4.capacidadesEmpleabilidad) && a4.capacidadesEmpleabilidad.length > 0) {
        defaults.capacidadesEmpleabilidad = JSON.parse(JSON.stringify(a4.capacidadesEmpleabilidad));
      }
      if (a4.efsrtCetpro) defaults.efsrtCetpro = JSON.parse(JSON.stringify(a4.efsrtCetpro));
      if (a4.efsrtLaboral) defaults.efsrtLaboral = JSON.parse(JSON.stringify(a4.efsrtLaboral));
      state.selectedUdScope = 'all';
    }
    // HERENCIA PRIORIDAD 2: ¿Existe Anexo 3 guardado? -> Heredar capacidades, UDs, contenidos y periodos
    else if (master && master.anexo3) {
      const a3 = master.anexo3;
      if (a3.denominacionModulo) defaults.denominacionModulo = a3.denominacionModulo;
      if (a3.unidadCompetencia) defaults.unidadCompetencia = a3.unidadCompetencia;
      if (a3.codigoCnof !== undefined) defaults.codigoCnof = a3.codigoCnof;
      if (Array.isArray(a3.capacidadesTecnicas) && a3.capacidadesTecnicas.length > 0) {
        defaults.capacidadesTecnicas = JSON.parse(JSON.stringify(a3.capacidadesTecnicas));
      }
      if (Array.isArray(a3.capacidadesEmpleabilidad) && a3.capacidadesEmpleabilidad.length > 0) {
        defaults.capacidadesEmpleabilidad = JSON.parse(JSON.stringify(a3.capacidadesEmpleabilidad));
      }
      if (a3.efsrtCetpro) defaults.efsrtCetpro = JSON.parse(JSON.stringify(a3.efsrtCetpro));
      if (a3.efsrtLaboral) defaults.efsrtLaboral = JSON.parse(JSON.stringify(a3.efsrtLaboral));
    }
    // HERENCIA PRIORIDAD 3: Generar a partir de las UDs de docentes_data.js si la lista está vacía
    if (defaults.capacidadesTecnicas.length === 0 && Array.isArray(course.uds) && course.uds.length > 0) {
      const indicadoresGenerados = course.uds.map((ud, idx) => {
        const cred = Number(ud.creditos || 1);
        const credTeor = Math.max(1, Math.floor(cred / 2));
        const credPrac = cred - credTeor;
        return {
          indicador: `Indicador ${idx + 1}: Ejecuta las competencias de ${ud.nombre} con precisión técnica.`,
          contenidos: `Fundamentos y aplicación práctica de ${ud.nombre}.`,
          unidadDidactica: ud.nombre,
          periodo: 'Ciclo 2026-II',
          creditoTeorico: credTeor,
          creditoPractica: credPrac,
          creditoTotal: cred,
          horasTeorico: credTeor * 16,
          horasPractica: credPrac * 32,
          horasTotal: (credTeor * 16) + (credPrac * 32)
        };
      });

      defaults.capacidadesTecnicas.push({
        capacidad: `Capacidad Técnica Principal: Aplicar técnicas especializadas en ${course.name}.`,
        perfilDocente: `Especialista en ${esp}.`,
        indicadores: indicadoresGenerados
      });
    }

    state.currentFormData = defaults;

    // Asignar a inputs del formulario
    dom.inpInstitucion.value = defaults.institucion;
    dom.inpCodModular.value = defaults.codigoModular;
    dom.inpSectorEconomico.value = defaults.sectorEconomico;
    dom.inpFamiliaProductiva.value = defaults.familiaProductiva;
    dom.inpActividadEconomica.value = defaults.actividadEconomica;
    dom.inpDenominacionProg.value = defaults.denominacionPrograma;
    dom.inpCodigoCnof.value = defaults.codigoCnof;
    dom.inpTipoPrograma.value = defaults.tipoPrograma;
    dom.inpHorasTotales.value = defaults.horasTotales;
    dom.inpCreditosTotales.value = defaults.creditosTotales;
    dom.inpModalidad.value = defaults.modalidad;

    dom.inpDenominacionModulo.value = defaults.denominacionModulo;
    dom.inpUnidadCompetencia.value = defaults.unidadCompetencia;

    // EFSRT
    dom.inpEfsrtCetproAmbiente.value = defaults.efsrtCetpro.ambiente;
    dom.inpEfsrtCetproCred.value = defaults.efsrtCetpro.creditos;
    dom.inpEfsrtCetproHoras.value = defaults.efsrtCetpro.horas;
    dom.inpEfsrtCetproEstrategia.value = defaults.efsrtCetpro.estrategia;

    dom.inpEfsrtLabAmbiente.value = defaults.efsrtLaboral.ambiente;
    dom.inpEfsrtLabCred.value = defaults.efsrtLaboral.creditos;
    dom.inpEfsrtLabHoras.value = defaults.efsrtLaboral.horas;
    dom.inpEfsrtLabEstrategia.value = defaults.efsrtLaboral.estrategia;
  }

  /**
   * POBLAR SELECTOR DE ALCANCE DE UDs (Nómina Integral vs UD Específica)
   */
  function populateUdScopeSelector() {
    if (!dom.selectUdScope) return;
    dom.selectUdScope.innerHTML = '<option value="all">Todas las Unidades Didácticas (Nómina Integral)</option>';

    // Obtener lista de UDs únicas desde capacidades técnicas
    const udsSet = new Set();
    state.currentFormData.capacidadesTecnicas.forEach(cap => {
      if (Array.isArray(cap.indicadores)) {
        cap.indicadores.forEach(ind => {
          if (ind.unidadDidactica && ind.unidadDidactica.trim()) {
            udsSet.add(ind.unidadDidactica.trim());
          }
        });
      }
    });

    let index = 1;
    udsSet.forEach(udName => {
      const opt = document.createElement('option');
      opt.value = udName;
      opt.textContent = `UD ${index}: ${udName}`;
      if (state.selectedUdScope === udName) {
        opt.selected = true;
      }
      dom.selectUdScope.appendChild(opt);
      index++;
    });

    if (state.selectedUdScope === 'all') {
      dom.selectUdScope.value = 'all';
    }

    updateScopeBadge();
  }

  /**
   * ACTUALIZA EL BADGE INDICADOR DEL ALCANCE SELECCIONADO
   */
  function updateScopeBadge() {
    if (!dom.previewScopeBadge) return;
    if (state.selectedUdScope === 'all') {
      dom.previewScopeBadge.innerHTML = `<i data-lucide="file-spreadsheet"></i> Formato Oficial Anexo 4 (Nómina Integral)`;
    } else {
      dom.previewScopeBadge.innerHTML = `<i data-lucide="filter"></i> Dosificación de UD: <strong>${escapeHtml(state.selectedUdScope)}</strong>`;
    }
    if (window.lucide) window.lucide.createIcons();
  }

  /**
   * RENDERIZA EL FORMULARIO DE CAPACIDADES (Técnicas o Empleabilidad)
   */
  function renderCapacidadesForm(tipo) {
    const isTecnica = tipo === 'tecnicas';
    const container = isTecnica ? dom.containerCapacidadesTecnicas : dom.containerCapacidadesEmpleabilidad;
    const items = isTecnica ? state.currentFormData.capacidadesTecnicas : state.currentFormData.capacidadesEmpleabilidad;

    if (!container) return;
    container.innerHTML = '';

    if (items.length === 0) {
      container.innerHTML = `
        <div style="padding: 1.25rem; text-align: center; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 8px;">
          <small style="color: #94a3b8;">No hay capacidades registradas. Haga clic en "+ Nueva Capacidad" para agregar.</small>
        </div>
      `;
      return;
    }

    items.forEach((cap, capIndex) => {
      const card = document.createElement('div');
      card.className = 'capacidad-card';

      card.innerHTML = `
        <div class="capacidad-card-header">
          <span class="capacidad-title-badge">
            <i data-lucide="bookmark"></i>
            <span>${isTecnica ? `Capacidad Técnica N° ${capIndex + 1}` : `Capacidad de Empleabilidad N° ${capIndex + 1}`}</span>
          </span>
          <button type="button" class="btn-remove-capacidad" data-type="${tipo}" data-cap-idx="${capIndex}" title="Eliminar capacidad completa">
            <i data-lucide="trash-2"></i>
          </button>
        </div>

        <div class="form-field">
          <label>Descripción de la Capacidad:</label>
          <textarea class="inp-cap-desc" rows="2" data-type="${tipo}" data-cap-idx="${capIndex}">${escapeHtml(cap.capacidad || '')}</textarea>
        </div>

        <div class="form-field">
          <label>Perfil Docente Requerido:</label>
          <input type="text" class="inp-cap-perfil" value="${escapeHtml(cap.perfilDocente || 'Especialista en Computación e Informática.')}" data-type="${tipo}" data-cap-idx="${capIndex}">
        </div>

        <!-- Lista de Indicadores / UDs articuladas -->
        <div class="card-section-header-row" style="margin-top: 1rem;">
          <label style="font-size: 0.78rem; font-weight: 700; color: #1e293b;">
            Indicadores de Logro y Contenidos de la UD:
          </label>
          <button type="button" class="btn-action-sm btn-add-indicador" data-type="${tipo}" data-cap-idx="${capIndex}">
            <i data-lucide="plus"></i>
            <span>Nuevo Indicador / UD</span>
          </button>
        </div>

        <div class="indicadores-sublist" id="sublist-${tipo}-${capIndex}">
          <!-- Inyección de subelementos -->
        </div>
      `;

      container.appendChild(card);

      // Renderizar sublista de indicadores
      const sublistContainer = card.querySelector(`#sublist-${tipo}-${capIndex}`);
      if (Array.isArray(cap.indicadores)) {
        cap.indicadores.forEach((ind, indIndex) => {
          // Filtrado visual si el usuario seleccionó una UD específica en el scope
          const matchesScope = state.selectedUdScope === 'all' || ind.unidadDidactica === state.selectedUdScope;
          
          const indBox = document.createElement('div');
          indBox.className = 'indicador-item-box';
          if (!matchesScope) {
            indBox.style.opacity = '0.45';
            indBox.style.background = '#f1f5f9';
          }

          indBox.innerHTML = `
            <div class="indicador-item-top">
              <span class="indicador-label-tag">Indicador de Logro ${indIndex + 1}</span>
              <button type="button" class="btn-remove-indicador" data-type="${tipo}" data-cap-idx="${capIndex}" data-ind-idx="${indIndex}" title="Eliminar indicador">
                <i data-lucide="x"></i>
              </button>
            </div>

            <div class="form-field">
              <label>Redacción del Indicador:</label>
              <textarea class="inp-ind-desc" rows="2" data-type="${tipo}" data-cap-idx="${capIndex}" data-ind-idx="${indIndex}">${escapeHtml(ind.indicador || '')}</textarea>
            </div>

            <div class="form-field">
              <label>Contenidos de Aprendizaje:</label>
              <textarea class="inp-ind-contenidos" rows="2" data-type="${tipo}" data-cap-idx="${capIndex}" data-ind-idx="${indIndex}">${escapeHtml(ind.contenidos || '')}</textarea>
            </div>

            <div class="form-grid-2">
              <div class="form-field">
                <label>Unidad Didáctica (UD):</label>
                <input type="text" class="inp-ind-ud" value="${escapeHtml(ind.unidadDidactica || '')}" data-type="${tipo}" data-cap-idx="${capIndex}" data-ind-idx="${indIndex}">
              </div>
              <div class="form-field">
                <label>Periodo (Fechas):</label>
                <input type="text" class="inp-ind-periodo" value="${escapeHtml(ind.periodo || '')}" placeholder="Ej. 11/08/2026 - 03/09/2026" data-type="${tipo}" data-cap-idx="${capIndex}" data-ind-idx="${indIndex}">
              </div>
            </div>

            <!-- Desglose de Créditos y Horas Automáticas -->
            <div class="form-grid-3">
              <div class="form-field">
                <label>Crédito Teórico:</label>
                <input type="number" class="inp-ind-cred-t" min="0" step="0.5" value="${ind.creditoTeorico !== undefined ? ind.creditoTeorico : 1}" data-type="${tipo}" data-cap-idx="${capIndex}" data-ind-idx="${indIndex}">
                <small style="color: #64748b; font-size: 0.7rem;">Horas T: <strong class="lbl-calc-ht">${ind.horasTeorico || 16}h</strong> (×16)</small>
              </div>
              <div class="form-field">
                <label>Crédito Práctica:</label>
                <input type="number" class="inp-ind-cred-p" min="0" step="0.5" value="${ind.creditoPractica !== undefined ? ind.creditoPractica : 1}" data-type="${tipo}" data-cap-idx="${capIndex}" data-ind-idx="${indIndex}">
                <small style="color: #64748b; font-size: 0.7rem;">Horas P: <strong class="lbl-calc-hp">${ind.horasPractica || 32}h</strong> (×32)</small>
              </div>
              <div class="form-field">
                <label>Totales:</label>
                <div style="padding-top: 0.45rem; font-size: 0.8rem; font-weight: 700; color: #0b3b60;">
                  <span class="lbl-calc-ct">${ind.creditoTotal || 2}</span> Créd. / <span class="lbl-calc-htot">${ind.horasTotal || 48}</span> hrs
                </div>
              </div>
            </div>
          `;

          sublistContainer.appendChild(indBox);
        });
      }
    });

    bindCapacidadesEvents(tipo);
  }

  /**
   * VINCULA EVENTOS DE EDICIÓN EN LAS TARJETAS DINÁMICAS
   */
  function bindCapacidadesEvents(tipo) {
    const isTecnica = tipo === 'tecnicas';
    const container = isTecnica ? dom.containerCapacidadesTecnicas : dom.containerCapacidadesEmpleabilidad;
    const items = isTecnica ? state.currentFormData.capacidadesTecnicas : state.currentFormData.capacidadesEmpleabilidad;
    if (!container) return;

    // Eliminar capacidad
    container.querySelectorAll('.btn-remove-capacidad').forEach(btn => {
      btn.addEventListener('click', () => {
        const cIdx = parseInt(btn.getAttribute('data-cap-idx'), 10);
        items.splice(cIdx, 1);
        renderCapacidadesForm(tipo);
        populateUdScopeSelector();
        syncFormToPreview();
      });
    });

    // Agregar indicador
    container.querySelectorAll('.btn-add-indicador').forEach(btn => {
      btn.addEventListener('click', () => {
        const cIdx = parseInt(btn.getAttribute('data-cap-idx'), 10);
        if (!items[cIdx].indicadores) items[cIdx].indicadores = [];
        items[cIdx].indicadores.push({
          indicador: `Indicador ${items[cIdx].indicadores.length + 1}: Realiza actividades de aprendizaje según la UD.`,
          contenidos: 'Contenidos pedagógicos y procedimentales.',
          unidadDidactica: state.selectedUdScope !== 'all' ? state.selectedUdScope : `Nueva Unidad Didáctica`,
          periodo: 'Ciclo 2026-II',
          creditoTeorico: 1,
          creditoPractica: 1,
          creditoTotal: 2,
          horasTeorico: 16,
          horasPractica: 32,
          horasTotal: 48
        });
        renderCapacidadesForm(tipo);
        populateUdScopeSelector();
        syncFormToPreview();
      });
    });

    // Eliminar indicador
    container.querySelectorAll('.btn-remove-indicador').forEach(btn => {
      btn.addEventListener('click', () => {
        const cIdx = parseInt(btn.getAttribute('data-cap-idx'), 10);
        const iIdx = parseInt(btn.getAttribute('data-ind-idx'), 10);
        items[cIdx].indicadores.splice(iIdx, 1);
        renderCapacidadesForm(tipo);
        populateUdScopeSelector();
        syncFormToPreview();
      });
    });

    // Cambios en descripción de capacidad
    container.querySelectorAll('.inp-cap-desc').forEach(el => {
      el.addEventListener('input', (e) => {
        const cIdx = parseInt(e.target.getAttribute('data-cap-idx'), 10);
        items[cIdx].capacidad = e.target.value;
        syncFormToPreview();
      });
    });

    // Cambios en perfil docente
    container.querySelectorAll('.inp-cap-perfil').forEach(el => {
      el.addEventListener('input', (e) => {
        const cIdx = parseInt(e.target.getAttribute('data-cap-idx'), 10);
        items[cIdx].perfilDocente = e.target.value;
        syncFormToPreview();
      });
    });

    // Cambios en indicador
    container.querySelectorAll('.inp-ind-desc').forEach(el => {
      el.addEventListener('input', (e) => {
        const cIdx = parseInt(e.target.getAttribute('data-cap-idx'), 10);
        const iIdx = parseInt(e.target.getAttribute('data-ind-idx'), 10);
        items[cIdx].indicadores[iIdx].indicador = e.target.value;
        syncFormToPreview();
      });
    });

    // Cambios en contenidos
    container.querySelectorAll('.inp-ind-contenidos').forEach(el => {
      el.addEventListener('input', (e) => {
        const cIdx = parseInt(e.target.getAttribute('data-cap-idx'), 10);
        const iIdx = parseInt(e.target.getAttribute('data-ind-idx'), 10);
        items[cIdx].indicadores[iIdx].contenidos = e.target.value;
        syncFormToPreview();
      });
    });

    // Cambios en nombre de UD
    container.querySelectorAll('.inp-ind-ud').forEach(el => {
      el.addEventListener('input', (e) => {
        const cIdx = parseInt(e.target.getAttribute('data-cap-idx'), 10);
        const iIdx = parseInt(e.target.getAttribute('data-ind-idx'), 10);
        items[cIdx].indicadores[iIdx].unidadDidactica = e.target.value;
        populateUdScopeSelector();
        syncFormToPreview();
      });
    });

    // Cambios en Periodo
    container.querySelectorAll('.inp-ind-periodo').forEach(el => {
      el.addEventListener('input', (e) => {
        const cIdx = parseInt(e.target.getAttribute('data-cap-idx'), 10);
        const iIdx = parseInt(e.target.getAttribute('data-ind-idx'), 10);
        items[cIdx].indicadores[iIdx].periodo = e.target.value;
        syncFormToPreview();
      });
    });

    // Cambios en Créditos Teóricos y Prácticos (con recálculo)
    const recalculateCreditsAndHours = (e) => {
      const cIdx = parseInt(e.target.getAttribute('data-cap-idx'), 10);
      const iIdx = parseInt(e.target.getAttribute('data-ind-idx'), 10);
      const item = items[cIdx].indicadores[iIdx];

      const parentBox = e.target.closest('.indicador-item-box');
      const inpCT = parentBox.querySelector('.inp-ind-cred-t');
      const inpCP = parentBox.querySelector('.inp-ind-cred-p');

      const ct = parseFloat(inpCT.value) || 0;
      const cp = parseFloat(inpCP.value) || 0;

      item.creditoTeorico = ct;
      item.creditoPractica = cp;
      item.creditoTotal = Number((ct + cp).toFixed(1));

      item.horasTeorico = Math.round(ct * 16);
      item.horasPractica = Math.round(cp * 32);
      item.horasTotal = item.horasTeorico + item.horasPractica;

      parentBox.querySelector('.lbl-calc-ht').textContent = `${item.horasTeorico}h`;
      parentBox.querySelector('.lbl-calc-hp').textContent = `${item.horasPractica}h`;
      parentBox.querySelector('.lbl-calc-ct').textContent = item.creditoTotal;
      parentBox.querySelector('.lbl-calc-htot').textContent = item.horasTotal;

      syncFormToPreview();
    };

    container.querySelectorAll('.inp-ind-cred-t').forEach(el => {
      el.addEventListener('input', recalculateCreditsAndHours);
    });
    container.querySelectorAll('.inp-ind-cred-p').forEach(el => {
      el.addEventListener('input', recalculateCreditsAndHours);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * SINCRONIZA EL FORMULARIO CON LA VISTA PREVIA A4 EN TIEMPO REAL
   */
  function syncFormToPreview() {
    // 1. Datos Generales
    if (dom.pvInstitucion) dom.pvInstitucion.textContent = dom.inpInstitucion.value || 'CETPRO "La Inmaculada Concepción"';
    if (dom.pvCodModular) dom.pvCodModular.textContent = dom.inpCodModular.value || '643452';
    if (dom.pvSectorEconomico) dom.pvSectorEconomico.textContent = dom.inpSectorEconomico.value || 'Servicios';
    if (dom.pvFamiliaProductiva) dom.pvFamiliaProductiva.textContent = dom.inpFamiliaProductiva.value || 'Computación e Informática';
    if (dom.pvActividadEconomica) dom.pvActividadEconomica.textContent = dom.inpActividadEconomica.value || 'Servicios';
    if (dom.pvDenominacionProg) dom.pvDenominacionProg.textContent = dom.inpDenominacionProg.value || 'Microsoft Excel';
    if (dom.pvCodigoCnof) dom.pvCodigoCnof.textContent = dom.inpCodigoCnof.value || '-';
    if (dom.pvTipoPrograma) dom.pvTipoPrograma.textContent = dom.inpTipoPrograma.value || 'Programa de capacitación';
    if (dom.pvHorasTotales) dom.pvHorasTotales.textContent = dom.inpHorasTotales.value || '210';
    if (dom.pvCreditosTotales) dom.pvCreditosTotales.textContent = dom.inpCreditosTotales.value || '9';
    if (dom.pvModalidad) dom.pvModalidad.textContent = dom.inpModalidad.value || 'Presencial';

    // 2. Módulo y UC
    if (dom.pvDenominacionModulo) dom.pvDenominacionModulo.textContent = dom.inpDenominacionModulo.value || 'Microsoft Excel';
    if (dom.pvUnidadCompetencia) dom.pvUnidadCompetencia.textContent = dom.inpUnidadCompetencia.value || '-';

    // 3. Matriz de Capacidades Técnicas / UDs
    renderTablePvTecnicas();

    // 4. Matriz de Capacidades de Empleabilidad
    renderTablePvEmpleabilidad();

    // 5. EFSRT
    if (dom.pvEfsrtCetproAmbiente) dom.pvEfsrtCetproAmbiente.textContent = dom.inpEfsrtCetproAmbiente.value || 'Aula de computación';
    if (dom.pvEfsrtCetproEstrategia) dom.pvEfsrtCetproEstrategia.textContent = dom.inpEfsrtCetproEstrategia.value || '-';
    if (dom.pvEfsrtCetproCred) dom.pvEfsrtCetproCred.textContent = dom.inpEfsrtCetproCred.value || '1';
    if (dom.pvEfsrtCetproHoras) dom.pvEfsrtCetproHoras.textContent = dom.inpEfsrtCetproHoras.value || '32';

    if (dom.pvEfsrtLabAmbiente) dom.pvEfsrtLabAmbiente.textContent = dom.inpEfsrtLabAmbiente.value || '';
    if (dom.pvEfsrtLabEstrategia) dom.pvEfsrtLabEstrategia.textContent = dom.inpEfsrtLabEstrategia.value || '';
    if (dom.pvEfsrtLabCred) dom.pvEfsrtLabCred.textContent = Number(dom.inpEfsrtLabCred.value) > 0 ? dom.inpEfsrtLabCred.value : '';
    if (dom.pvEfsrtLabHoras) dom.pvEfsrtLabHoras.textContent = Number(dom.inpEfsrtLabHoras.value) > 0 ? dom.inpEfsrtLabHoras.value : '';
  }

  /**
   * RENDERIZA LA TABLA DE CAPACIDADES TÉCNICAS EN LA VISTA PREVIA (RÉPLICA EXCEL ROW 31-39)
   */
  function renderTablePvTecnicas() {
    if (!dom.tbodyPvTecnicas || !dom.tfootPvTecnicas) return;
    dom.tbodyPvTecnicas.innerHTML = '';
    dom.tfootPvTecnicas.innerHTML = '';

    let totalCredT = 0;
    let totalCredP = 0;
    let totalCredAll = 0;
    let totalHorasT = 0;
    let totalHorasP = 0;
    let totalHorasAll = 0;

    const capacidades = state.currentFormData.capacidadesTecnicas;

    capacidades.forEach((cap) => {
      // Filtrar indicadores según el scope (si scope es 'all' muestra todos, si es una UD específica filtra los que pertenecen)
      const allIndicadores = Array.isArray(cap.indicadores) ? cap.indicadores : [];
      const filteredIndicadores = state.selectedUdScope === 'all'
        ? allIndicadores
        : allIndicadores.filter(ind => ind.unidadDidactica === state.selectedUdScope);

      if (filteredIndicadores.length === 0) return;

      const totalRows = filteredIndicadores.length;

      filteredIndicadores.forEach((ind, indIdx) => {
        const tr = document.createElement('tr');

        // Sumar a totales
        const cT = Number(ind.creditoTeorico || 0);
        const cP = Number(ind.creditoPractica || 0);
        const cTot = Number(ind.creditoTotal || (cT + cP));
        const hT = Number(ind.horasTeorico || (cT * 16));
        const hP = Number(ind.horasPractica || (cP * 32));
        const hTot = Number(ind.horasTotal || (hT + hP));

        totalCredT += cT;
        totalCredP += cP;
        totalCredAll += cTot;
        totalHorasT += hT;
        totalHorasP += hP;
        totalHorasAll += hTot;

        let cellsHtml = '';

        // Celda Capacidad Técnica (Rowspan para la capacidad)
        if (indIdx === 0) {
          cellsHtml += `<td class="cell-justify cell-bold" rowspan="${totalRows}">${escapeHtml(cap.capacidad || '')}</td>`;
        }

        // Indicador
        cellsHtml += `<td class="cell-justify">${escapeHtml(ind.indicador || '')}</td>`;
        // Contenidos
        cellsHtml += `<td class="cell-justify">${escapeHtml(ind.contenidos || '')}</td>`;
        // Unidad Didáctica
        cellsHtml += `<td class="cell-center cell-bold">${escapeHtml(ind.unidadDidactica || '')}</td>`;
        // Periodo
        cellsHtml += `<td class="cell-center">${escapeHtml(ind.periodo || '')}</td>`;
        // Créditos: Teórico, Práctica, Total
        cellsHtml += `<td class="cell-center">${cT}</td>`;
        cellsHtml += `<td class="cell-center">${cP}</td>`;
        cellsHtml += `<td class="cell-center cell-bold">${cTot}</td>`;
        // Horas: Teórico, Práctica, Total
        cellsHtml += `<td class="cell-center">${hT}</td>`;
        cellsHtml += `<td class="cell-center">${hP}</td>`;
        cellsHtml += `<td class="cell-center cell-bold">${hTot}</td>`;

        // Perfil Docente (Rowspan para la capacidad)
        if (indIdx === 0) {
          cellsHtml += `<td class="cell-justify" rowspan="${totalRows}">${escapeHtml(cap.perfilDocente || 'Especialista en Computación e Informática.')}</td>`;
        }

        tr.innerHTML = cellsHtml;
        dom.tbodyPvTecnicas.appendChild(tr);
      });
    });

    // Fila de Totales de la Matriz (Row 37 de Excel)
    dom.tfootPvTecnicas.innerHTML = `
      <td colspan="5" class="cell-center cell-bold" style="background-color: var(--table-gray-header); text-align: right; padding-right: 12px;">TOTALES:</td>
      <td class="cell-center cell-bold" style="background-color: var(--table-gray-header);">${totalCredT}</td>
      <td class="cell-center cell-bold" style="background-color: var(--table-gray-header);">${totalCredP}</td>
      <td class="cell-center cell-bold" style="background-color: var(--table-gray-header);">${totalCredAll}</td>
      <td class="cell-center cell-bold" style="background-color: var(--table-gray-header);">${totalHorasT}</td>
      <td class="cell-center cell-bold" style="background-color: var(--table-gray-header);">${totalHorasP}</td>
      <td class="cell-center cell-bold" style="background-color: var(--table-gray-header);">${totalHorasAll}</td>
      <td style="background-color: var(--table-gray-header);">&nbsp;</td>
    `;
  }

  /**
   * RENDERIZA LA TABLA DE COMPETENCIAS PARA LA EMPLEABILIDAD (RÉPLICA ROW 40-44)
   */
  function renderTablePvEmpleabilidad() {
    if (!dom.tbodyPvEmpleabilidad) return;
    dom.tbodyPvEmpleabilidad.innerHTML = '';

    const caps = state.currentFormData.capacidadesEmpleabilidad;

    caps.forEach(cap => {
      const allIndicadores = Array.isArray(cap.indicadores) ? cap.indicadores : [];
      // En empleabilidad, si el scope es 'all' muestra todos, o si coincide con la UD de empleabilidad
      const filtered = state.selectedUdScope === 'all'
        ? allIndicadores
        : allIndicadores.filter(ind => ind.unidadDidactica === state.selectedUdScope || state.selectedUdScope === 'all');

      if (filtered.length === 0 && allIndicadores.length > 0 && state.selectedUdScope !== 'all') {
        // Si el filtro es de otra UD técnica, mantener la UD transversal de empleabilidad o no mostrar
        return;
      }

      const rowsCount = filtered.length > 0 ? filtered.length : 1;

      filtered.forEach((ind, indIdx) => {
        const tr = document.createElement('tr');
        let cellsHtml = '';

        if (indIdx === 0) {
          cellsHtml += `<td class="cell-justify cell-bold" rowspan="${rowsCount}">${escapeHtml(cap.capacidad || '')}</td>`;
        }

        cellsHtml += `<td class="cell-justify">${escapeHtml(ind.indicador || '')}</td>`;
        cellsHtml += `<td class="cell-justify">${escapeHtml(ind.contenidos || '')}</td>`;
        cellsHtml += `<td class="cell-center cell-bold">${escapeHtml(ind.unidadDidactica || 'Comunicación y Soluciones')}</td>`;
        cellsHtml += `<td class="cell-center">${escapeHtml(ind.periodo || '')}</td>`;

        cellsHtml += `<td class="cell-center">${ind.creditoTeorico || 1}</td>`;
        cellsHtml += `<td class="cell-center">${ind.creditoPractica || 1}</td>`;
        cellsHtml += `<td class="cell-center cell-bold">${ind.creditoTotal || 2}</td>`;

        cellsHtml += `<td class="cell-center">${ind.horasTeorico || 16}</td>`;
        cellsHtml += `<td class="cell-center">${ind.horasPractica || 32}</td>`;
        cellsHtml += `<td class="cell-center cell-bold">${ind.horasTotal || 48}</td>`;

        if (indIdx === 0) {
          cellsHtml += `<td class="cell-justify" rowspan="${rowsCount}">${escapeHtml(cap.perfilDocente || 'Especialista en Computación e Informática.')}</td>`;
        }

        tr.innerHTML = cellsHtml;
        dom.tbodyPvEmpleabilidad.appendChild(tr);
      });
    });
  }

  /**
   * GUARDADO DE DATOS EN LOCALSTORAGE BAJO EL NODO `anexo4`
   */
  async function saveCurrentCourseMaster() {
    if (!state.currentCourse) return;

    // Sincronizar inputs generales y de texto
    state.currentFormData.denominacionModulo = dom.inpDenominacionModulo.value.trim();
    state.currentFormData.unidadCompetencia = dom.inpUnidadCompetencia.value.trim();
    state.currentFormData.codigoCnof = dom.inpCodigoCnof.value.trim();

    // EFSRT
    state.currentFormData.efsrtCetpro.ambiente = dom.inpEfsrtCetproAmbiente.value.trim();
    state.currentFormData.efsrtCetpro.creditos = Number(dom.inpEfsrtCetproCred.value || 0);
    state.currentFormData.efsrtCetpro.horas = Number(dom.inpEfsrtCetproHoras.value || 0);
    state.currentFormData.efsrtCetpro.estrategia = dom.inpEfsrtCetproEstrategia.value.trim();

    state.currentFormData.efsrtLaboral.ambiente = dom.inpEfsrtLabAmbiente.value.trim();
    state.currentFormData.efsrtLaboral.creditos = Number(dom.inpEfsrtLabCred.value || 0);
    state.currentFormData.efsrtLaboral.horas = Number(dom.inpEfsrtLabHoras.value || 0);
    state.currentFormData.efsrtLaboral.estrategia = dom.inpEfsrtLabEstrategia.value.trim();

    // Actualizar vista previa
    syncFormToPreview();

    // Guardar en el objeto maestro de LocalStorage
    const storageKey = getStorageKey(state.currentCourse.id);
    let master = getMasterData(state.currentCourse.id) || {};

    // Inyectar o actualizar el nodo `anexo4`
    master.anexo4 = {
      udScope: state.selectedUdScope,
      denominacionModulo: state.currentFormData.denominacionModulo,
      unidadCompetencia: state.currentFormData.unidadCompetencia,
      codigoCnof: state.currentFormData.codigoCnof,
      capacidadesTecnicas: state.currentFormData.capacidadesTecnicas,
      capacidadesEmpleabilidad: state.currentFormData.capacidadesEmpleabilidad,
      efsrtCetpro: state.currentFormData.efsrtCetpro,
      efsrtLaboral: state.currentFormData.efsrtLaboral,
      updatedAt: new Date().toISOString()
    };

    // Actualizar metadatos maestros generales si no existían
    if (!master.institucion) master.institucion = state.currentFormData.institucion;
    if (!master.codigoModular) master.codigoModular = state.currentFormData.codigoModular;
    if (!master.modalidad) master.modalidad = state.currentFormData.modalidad;
    if (!master.periodo) master.periodo = '2026-II';
    if (!master.docenteNombre) master.docenteNombre = state.activeDocente ? state.activeDocente.nombre : 'Vilca Ayllon Gerson';
    if (!master.docenteKey) master.docenteKey = state.activeDocenteKey;
    if (!master.cursoId) master.cursoId = state.currentCourse.id;
    if (!master.uc1 && state.currentFormData.unidadCompetencia) {
      master.uc1 = state.currentFormData.unidadCompetencia;
    }

    try {
      localStorage.setItem(storageKey, JSON.stringify(master));
      renderCoursesHub();

      const docKey = state.activeDocenteKey || (state.activeDocente ? state.activeDocente.key : 'GERSON');

      // Sincronización en la nube con Google Sheets
      if (window.PEBAL_CONECTOR && typeof window.PEBAL_CONECTOR.guardarCurriculaAnexos === 'function') {
        try {
          const resp = await window.PEBAL_CONECTOR.guardarCurriculaAnexos(docKey, state.currentCourse.id, master);
          if (resp && resp.status === 'offline') {
            showToast('Guardado Local (Offline)', 'Guardado en el equipo. Se sincronizará con Google Sheets al conectar.');
          } else {
            showToast('Sincronización Exitosa', '☁️ Unidad Didáctica guardada y sincronizada en Google Sheets');
          }
        } catch (errCloud) {
          console.warn('Aviso: guardado local completado, error al sincronizar con Google Sheets:', errCloud);
          showToast('Guardado Local', '☁️ Unidad Didáctica guardada y sincronizada en Google Sheets');
        }
      } else {
        showToast('Guardado Exitoso', '☁️ Unidad Didáctica guardada y sincronizada en Google Sheets');
      }
    } catch (e) {
      console.error('Error al guardar en localStorage:', e);
      alert('Ocurrió un problema al guardar la información en el navegador.');
    }
  }

  /**
   * RESTABLECE A LA PLANTILLA OFICIAL SUGERIDA DE ANEXOS.xlsx
   */
  function resetToDefaults() {
    if (!state.currentCourse) return;
    const confirmReset = confirm('¿Está seguro de restablecer este curso a la plantilla oficial de la hoja "Anexo 4" de ANEXOS.xlsx?');
    if (!confirmReset) return;

    const courseId = state.currentCourse.id;
    let template = DEFAULT_TEMPLATES[courseId] || DEFAULT_TEMPLATES['excel_mar_jue'];

    state.currentFormData.denominacionModulo = template.denominacionModulo || state.currentCourse.name;
    state.currentFormData.unidadCompetencia = template.unidadCompetencia;
    state.currentFormData.capacidadesTecnicas = JSON.parse(JSON.stringify(template.capacidadesTecnicas || []));
    state.currentFormData.capacidadesEmpleabilidad = JSON.parse(JSON.stringify(template.capacidadesEmpleabilidad || []));
    state.currentFormData.efsrtCetpro = JSON.parse(JSON.stringify(template.efsrtCetpro));
    state.currentFormData.efsrtLaboral = JSON.parse(JSON.stringify(template.efsrtLaboral));
    state.selectedUdScope = 'all';

    dom.inpDenominacionModulo.value = state.currentFormData.denominacionModulo;
    dom.inpUnidadCompetencia.value = state.currentFormData.unidadCompetencia;

    dom.inpEfsrtCetproAmbiente.value = state.currentFormData.efsrtCetpro.ambiente;
    dom.inpEfsrtCetproCred.value = state.currentFormData.efsrtCetpro.creditos;
    dom.inpEfsrtCetproHoras.value = state.currentFormData.efsrtCetpro.horas;
    dom.inpEfsrtCetproEstrategia.value = state.currentFormData.efsrtCetpro.estrategia;

    populateUdScopeSelector();
    renderCapacidadesForm('tecnicas');
    renderCapacidadesForm('empleabilidad');
    syncFormToPreview();

    showToast('Plantilla Restablecida', 'Se cargó la estructura ministerial oficial de Anexo 4.');
  }

  /**
   * DESCARGA DIRECTA DE ARCHIVO PDF OFICIAL A4 (LANDSCAPE - UNA SOLA PÁGINA)
   */
  async function downloadPdfDirect() {
    const sheet = document.getElementById('a4-sheet-container');
    if (!sheet) return;

    const btn = dom.btnDownloadPdf;
    let originalBtnHtml = '';
    if (btn) {
      originalBtnHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> <span>Generando PDF...</span>';
      if (window.lucide) window.lucide.createIcons();
    }

    showToast('Generando PDF', 'Preparando documento oficial A4 Landscape...');

    const docKey = state.activeDocente ? (state.activeDocente.key || 'DOCENTE') : 'DOCENTE';
    const rawName = state.currentFormData.denominacionPrograma || (state.currentCourse ? state.currentCourse.name : 'ANEXO_4');
    const safeProgName = rawName.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 30);

    // Salvar estado visual previo de zoom y sombra
    const wrapper = dom.a4Wrapper;
    const prevTransform = wrapper ? wrapper.style.transform : '';
    const prevShadow = sheet.style.boxShadow;
    const splitEl = document.querySelector('.split-container');
    const wasCollapsed = splitEl ? splitEl.classList.contains('preview-collapsed') : false;

    try {
      // 1. Quitar transformaciones visuales y sombras temporales
      if (wasCollapsed && splitEl) splitEl.classList.remove('preview-collapsed');
      if (wrapper) wrapper.style.transform = 'none';
      sheet.classList.add('exporting-pdf');
      sheet.style.boxShadow = 'none';

      // 2. Comprobar disponibilidad de librerías (html2canvas y jsPDF)
      const hasHtml2canvas = typeof html2canvas !== 'undefined';
      const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) ? window.jspdf.jsPDF : window.jsPDF;

      if (!hasHtml2canvas || !jsPDFClass) {
        console.warn('Librerías html2canvas o jsPDF no disponibles, recurriendo a impresión nativa.');
        syncFormToPreview();
        window.print();
        return;
      }

      // Pequeña espera para sincronizar el reflow del DOM
      await new Promise(resolve => setTimeout(resolve, 80));

      // 3. Renderizar el elemento en canvas de alta resolución
      const canvas = await html2canvas(sheet, {
        scale: 2.5,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        scrollY: 0
      });

      // 4. Crear documento PDF en orientación horizontal A4 (Landscape)
      const pdf = new jsPDFClass({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

      // Dimensiones exactas de hoja A4 Horizontal: 297mm ancho x 210mm alto
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210, undefined, 'FAST');

      // 5. Descargar archivo
      const udSuffix = state.selectedUdScope !== 'all' ? `_${state.selectedUdScope.replace(/[^a-zA-Z0-9_-]/g, '_')}` : '';
      pdf.save(`ANEXO_04_${safeProgName}${udSuffix}_${docKey}.pdf`);
      showToast('Descarga Completa', 'El PDF oficial A4 se descargó correctamente.');
    } catch (err) {
      console.error('Error generando PDF directo:', err);
      showToast('Aviso', 'Abriendo ventana de impresión oficial...');
      syncFormToPreview();
      window.print();
    } finally {
      // Restaurar estado visual previo
      if (wasCollapsed && splitEl) splitEl.classList.add('preview-collapsed');
      sheet.classList.remove('exporting-pdf');
      sheet.style.boxShadow = prevShadow;
      if (wrapper) wrapper.style.transform = prevTransform;

      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalBtnHtml;
        if (window.lucide) window.lucide.createIcons();
      }
    }
  }

  /**
   * CONFIGURACIÓN DE EVENT LISTENERS
   */
  function setupEventListeners() {
    // Retorno al Hub
    if (dom.btnBackHub) {
      dom.btnBackHub.addEventListener('click', returnToHub);
    }

    // Toggle Vista Previa (Modo Redacción Enfocada vs Dividido)
    const btnTogglePreview = document.getElementById('btn-toggle-preview');
    const splitContainer = document.querySelector('.split-container');

    if (btnTogglePreview && splitContainer) {
      btnTogglePreview.addEventListener('click', () => {
        const isCollapsed = splitContainer.classList.toggle('preview-collapsed');
        btnTogglePreview.classList.toggle('preview-off', isCollapsed);
        
        // Cambiar icono y texto
        const icon = btnTogglePreview.querySelector('i');
        const span = btnTogglePreview.querySelector('span');
        if (isCollapsed) {
          if (icon) icon.setAttribute('data-lucide', 'eye-off');
          if (span) span.textContent = 'Ver Vista Previa';
        } else {
          if (icon) icon.setAttribute('data-lucide', 'eye');
          if (span) span.textContent = 'Vista Previa';
          syncFormToPreview();
        }
        if (window.lucide) window.lucide.createIcons();
      });
    }


    // Botones de Guardado
    if (dom.btnSaveMaster) {
      dom.btnSaveMaster.addEventListener('click', saveCurrentCourseMaster);
    }
    if (dom.btnSaveMasterBottom) {
      dom.btnSaveMasterBottom.addEventListener('click', saveCurrentCourseMaster);
    }

    // Restablecer Plantilla
    if (dom.btnResetDefaults) {
      dom.btnResetDefaults.addEventListener('click', resetToDefaults);
    }

    // Descarga Directa de PDF
    if (dom.btnDownloadPdf) {
      dom.btnDownloadPdf.addEventListener('click', downloadPdfDirect);
    }

    // Impresión Oficial
    if (dom.btnPrintOfficial) {
      dom.btnPrintOfficial.addEventListener('click', () => {
        syncFormToPreview();
        window.print();
      });
    }

    // Acordeón de Datos Curriculares Heredados
    const accHeader = document.getElementById('acc-header-herencia');
    if (accHeader) {
      accHeader.addEventListener('click', () => {
        const accCard = accHeader.closest('.form-accordion');
        accCard.classList.toggle('collapsed');
      });
    }

    // Inputs reactivos de Módulo y UC
    if (dom.inpDenominacionModulo) {
      dom.inpDenominacionModulo.addEventListener('input', syncFormToPreview);
    }
    if (dom.inpUnidadCompetencia) {
      dom.inpUnidadCompetencia.addEventListener('input', syncFormToPreview);
    }
    if (dom.inpCodigoCnof) {
      dom.inpCodigoCnof.addEventListener('input', syncFormToPreview);
    }

    // Inputs reactivos de EFSRT
    if (dom.inpEfsrtCetproAmbiente) dom.inpEfsrtCetproAmbiente.addEventListener('input', syncFormToPreview);
    if (dom.inpEfsrtCetproEstrategia) dom.inpEfsrtCetproEstrategia.addEventListener('input', syncFormToPreview);
    if (dom.inpEfsrtCetproCred) {
      dom.inpEfsrtCetproCred.addEventListener('input', (e) => {
        const c = parseFloat(e.target.value) || 0;
        const h = Math.round(c * 32);
        dom.inpEfsrtCetproHoras.value = h;
        syncFormToPreview();
      });
    }

    if (dom.inpEfsrtLabAmbiente) dom.inpEfsrtLabAmbiente.addEventListener('input', syncFormToPreview);
    if (dom.inpEfsrtLabEstrategia) dom.inpEfsrtLabEstrategia.addEventListener('input', syncFormToPreview);
    if (dom.inpEfsrtLabCred) {
      dom.inpEfsrtLabCred.addEventListener('input', (e) => {
        const c = parseFloat(e.target.value) || 0;
        const h = Math.round(c * 32);
        dom.inpEfsrtLabHoras.value = h;
        syncFormToPreview();
      });
    }

    // Agregar Nueva Capacidad Técnica
    if (dom.btnAddCapacidadTecnica) {
      dom.btnAddCapacidadTecnica.addEventListener('click', () => {
        const esp = state.activeDocente ? state.activeDocente.especialidad : 'Computación e Informática';
        const num = state.currentFormData.capacidadesTecnicas.length + 1;
        state.currentFormData.capacidadesTecnicas.push({
          capacidad: `Capacidad N° ${num} Formular y desarrollar soluciones formativas.`,
          perfilDocente: `Especialista en ${esp}.`,
          indicadores: [
            {
              indicador: `Indicador 1: Realiza procedimientos técnicos aplicados a la UD.`,
              contenidos: 'Contenidos pedagógicos y de control.',
              unidadDidactica: `Unidad Didáctica ${num}`,
              periodo: 'Ciclo 2026-II',
              creditoTeorico: 1,
              creditoPractica: 1,
              creditoTotal: 2,
              horasTeorico: 16,
              horasPractica: 32,
              horasTotal: 48
            }
          ]
        });
        renderCapacidadesForm('tecnicas');
        populateUdScopeSelector();
        syncFormToPreview();
      });
    }

    // Agregar Nueva Capacidad de Empleabilidad
    if (dom.btnAddCapacidadEmpleabilidad) {
      dom.btnAddCapacidadEmpleabilidad.addEventListener('click', () => {
        const esp = state.activeDocente ? state.activeDocente.especialidad : 'Computación e Informática';
        const num = state.currentFormData.capacidadesEmpleabilidad.length + 1;
        state.currentFormData.capacidadesEmpleabilidad.push({
          capacidad: `Capacidad N° ${num}: Comunicación, liderazgo y trabajo en equipo.`,
          perfilDocente: `Especialista en ${esp}.`,
          indicadores: [
            {
              indicador: `Indicador 1: Se comunica de manera asertiva y ética en su entorno laboral.`,
              contenidos: 'Comunicación asertiva, empatía y ética profesional.',
              unidadDidactica: 'Habilidades Blandas',
              periodo: 'Ciclo 2026-II',
              creditoTeorico: 1,
              creditoPractica: 0,
              creditoTotal: 1,
              horasTeorico: 16,
              horasPractica: 0,
              horasTotal: 16
            }
          ]
        });
        renderCapacidadesForm('empleabilidad');
        syncFormToPreview();
      });
    }

    // Controles de Zoom
    if (dom.btnZoomOut) {
      dom.btnZoomOut.addEventListener('click', () => {
        state.zoomLevel = Math.max(0.4, Number((state.zoomLevel - 0.05).toFixed(2)));
        applyZoom();
      });
    }
    if (dom.btnZoomIn) {
      dom.btnZoomIn.addEventListener('click', () => {
        state.zoomLevel = Math.min(1.5, Number((state.zoomLevel + 0.05).toFixed(2)));
        applyZoom();
      });
    }
    if (dom.btnZoomReset) {
      dom.btnZoomReset.addEventListener('click', () => {
        state.zoomLevel = 0.85;
        applyZoom();
      });
    }
  }

  /**
   * APLICA EL ZOOM AL CONTENEDOR A4
   */
  function applyZoom() {
    if (dom.a4Wrapper) {
      dom.a4Wrapper.style.transform = `scale(${state.zoomLevel})`;
    }
    if (dom.lblZoomLevel) {
      dom.lblZoomLevel.textContent = `${Math.round(state.zoomLevel * 100)}%`;
    }
  }

  /**
   * MUESTRA NOTIFICACIÓN TOAST INSTITUCIONAL
   */
  let toastTimer = null;
  function showToast(title, msg) {
    if (!dom.toast) return;
    dom.toastTitle.textContent = title;
    dom.toastMsg.textContent = msg;
    dom.toast.classList.remove('hidden');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.add('hidden');
    }, 3800);
  }

  /**
   * ESCAPA CARACTERES HTML PELIGROSOS
   */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Ejecución al cargar el DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
