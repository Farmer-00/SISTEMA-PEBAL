/**
 * =========================================================================================
 * SISTEMA PEBAL 2026 - MÓDULO OFICIAL ANEXO N° 03: ORGANIZACIÓN DEL MÓDULO
 * Archivo: script.js
 * Ubicación: CETPRO/ANEXOS/ANEXO 3/script.js
 * =========================================================================================
 * Lógica del Selector de Cursos, Herencia de Anexo 2, Editor Reactivo Split-Screen y
 * Generador de Vista Previa A4 Landscape conforme a la plantilla oficial de ANEXOS.xlsx
 * =========================================================================================
 */

(function () {
  'use strict';

  // --- ESTADO GLOBAL DE LA APLICACIÓN ---
  const state = {
    activeDocente: null,
    activeDocenteKey: 'GERSON',
    currentCourse: null,
    zoomLevel: 0.85,
    currentFormData: {
      // Datos Generales Heredados
      institucion: 'CETPRO "PEBAL La Inmaculada"',
      codigoModular: '643452',
      sectorEconomico: 'SERVICIOS',
      familiaProductiva: 'COMPUTACIÓN E INFORMÁTICA',
      actividadEconomica: 'SERVICIOS',
      denominacionPrograma: 'MICROSOFT EXCEL',
      codigoCnof: '',
      tipoPrograma: 'PROGRAMA DE CAPACITACIÓN',
      horasTotales: 210,
      creditosTotales: 9,
      modalidad: 'PRESENCIAL',

      // Denominación del Módulo y Unidad de Competencia
      denominacionModulo: 'Excel (básico a avanzado)',
      unidadCompetencia: '',

      // Capacidades Técnicas o Específicas
      capacidadesTecnicas: [],

      // Competencias para la Empleabilidad
      empleabilidadDesc: '(Describir la o las competencias para la empleabilidad)',
      capacidadesEmpleabilidad: [],

      // EFSRT
      efsrtCetpro: {
        ambiente: 'Aula de cómputo',
        creditos: 1,
        horas: 32,
        estrategia: 'Se aplicará el Aprendizaje Basado en Proyectos (ABP). El estudiante desarrollará e implementará un sistema integral de control financiero y administrativo para un emprendimiento real, automatizando registros y generando tableros de control para la toma de decisiones bajo supervisión.'
      },
      efsrtLaboral: {
        ambiente: '',
        creditos: 0,
        horas: 0,
        estrategia: ''
      }
    }
  };

  // --- PLANTILLAS OFICIALES PRECONFIGURADAS ---
  const DEFAULT_TEMPLATES = {
    // 1. Curso Microsoft Excel (Martes y Jueves) - Fiel copia de la Hoja Anexo 3 de ANEXOS.xlsx
    excel_mar_jue: {
      denominacionModulo: 'Excel (básico a avanzado)',
      unidadCompetencia: 'Gestionar la información financiera y administrativa del emprendimiento mediante el uso de hojas de cálculo, automatizando procesos y analizando datos para la optimización de la toma de decisiones comerciales.',
      empleabilidadDesc: 'Comunicación y ética en el entorno laboral y comercial',
      capacidadesTecnicas: [
        {
          capacidad: 'Capacidad N° 1: Organizar y automatizar la información administrativa.',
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
          capacidad: 'Capacidad N° 2: Analizar datos comerciales para la toma de decisiones.',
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
          capacidad: 'Capacidad N° 1: Comunicación, ética, resolución técnica y gestión Estratégica',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Redacta informes técnicos, resuelve errores de cálculo y organiza presupuestos para el negocio.',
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
        ambiente: 'Aula de cómputo',
        creditos: 1,
        horas: 32,
        estrategia: 'Se aplicará el Aprendizaje Basado en Proyectos (ABP). El estudiante desarrollará e implementará un sistema integral de control financiero y administrativo para un emprendimiento real, automatizando registros y generando tableros de control para la toma de decisiones bajo supervisión.'
      },
      efsrtLaboral: {
        ambiente: '',
        creditos: 0,
        horas: 0,
        estrategia: ''
      }
    },

    // 2. Curso OFIMÁTICA (Miércoles y Viernes)
    ofi_mie_vie: {
      denominacionModulo: 'Ofimática Empresarial',
      unidadCompetencia: 'Gestionar, procesar y presentar información institucional y empresarial mediante el uso eficiente de procesadores de texto, hojas de cálculo, gestores de bases de datos y presentaciones visuales interactivas.',
      empleabilidadDesc: 'Comunicación asertiva, ética y liderazgo orientado a resultados en el ámbito laboral.',
      capacidadesTecnicas: [
        {
          capacidad: 'Capacidad N° 1: Producir documentación administrativa y presentaciones profesionales.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Redacta y formatea documentos administrativos comerciales y técnicos.',
              contenidos: 'Procesador de textos, estilos, formatos, tablas y combinación de correspondencia.',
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
              contenidos: 'Diapositivas, animaciones, diagramas interactivos y recursos multimedia.',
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
          capacidad: 'Capacidad N° 2: Modelar cálculos y clasificar bases de datos operativas.',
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
          capacidad: 'Capacidad N° 1: Aplicar principios éticos y de seguridad digital en el tratamiento de información corporativa.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Emplea normas de ética digital, resguardo de datos y uso legal del software.',
              contenidos: 'Ética profesional, confidencialidad, licencias y trabajo colaborativo en red.',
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
        ambiente: 'Aula taller de computación e informática',
        creditos: 1,
        horas: 32,
        estrategia: 'Desarrollo de un proyecto integrador de automatización de oficina para un área administrativa de la institución o emprendimiento local.'
      },
      efsrtLaboral: {
        ambiente: '',
        creditos: 0,
        horas: 0,
        estrategia: ''
      }
    },

    // 3. Curso OFIMÁTICA (Sábados)
    ofi_sab: {
      denominacionModulo: 'Herramientas Digitales y Productividad de Oficina',
      unidadCompetencia: 'Aplicar herramientas informáticas y de productividad digital para la elaboración colaborativa de documentos técnicos y el procesamiento eficiente de información operativa.',
      empleabilidadDesc: 'Adaptabilidad digital y trabajo colaborativo para la mejora continua del negocio.',
      capacidadesTecnicas: [
        {
          capacidad: 'Capacidad N° 1: Elaborar documentos y procesar registros tabulares mediante herramientas ofimáticas.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Estructura documentos comerciales y tablas de datos para el control operativo.',
              contenidos: 'Edición avanzada de textos, formateo documental y tablas de control.',
              unidadDidactica: 'Productividad de Textos',
              periodo: '15/08/2026 - 26/09/2026',
              creditoTeorico: 1,
              creditoPractica: 0,
              creditoTotal: 1,
              horasTeorico: 16,
              horasPractica: 0,
              horasTotal: 16
            },
            {
              indicador: 'Indicador 2: Realiza cálculos y depuración de inventarios en hojas electrónicas.',
              contenidos: 'Funciones numéricas, formatos condicionales y filtros de información.',
              unidadDidactica: 'Manejo de Datos',
              periodo: '03/10/2026 - 31/10/2026',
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
          capacidad: 'Capacidad N° 1: Colaborar y compartir recursos en la nube con criterios de ciberseguridad.',
          perfilDocente: 'Especialista en Computación e Informática.',
          indicadores: [
            {
              indicador: 'Indicador 1: Organiza unidades virtuales y proyectos compartidos en entornos digitales.',
              contenidos: 'Almacenamiento en nube, carpetas compartidas y copias de seguridad.',
              unidadDidactica: 'Entornos Colaborativos',
              periodo: '07/11/2026 - 05/12/2026',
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
        ambiente: 'Aula de cómputo',
        creditos: 0.5,
        horas: 16,
        estrategia: 'Elaboración y puesta en marcha de un repositorio documental digital colaborativo para optimizar los procesos de información.'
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
    // Vistas principales
    viewHub: document.getElementById('view-courses-hub'),
    viewEditor: document.getElementById('view-editor'),

    // Hub
    txtActiveDocenteName: document.getElementById('txt-active-docente-name'),
    selectDocenteHub: document.getElementById('select-docente-hub'),
    coursesCardsContainer: document.getElementById('courses-cards-container'),
    coursesCount: document.getElementById('courses-count'),
    hubWelcomeTitle: document.getElementById('hub-welcome-title'),
    hubWelcomeDesc: document.getElementById('hub-welcome-desc'),

    // Toolbar Editor
    btnBackHub: document.getElementById('btn-back-hub'),
    btnTogglePreview: document.getElementById('btn-toggle-preview'),
    lblActiveCourseName: document.getElementById('lbl-active-course-name'),
    btnResetDefaults: document.getElementById('btn-reset-defaults'),
    btnSaveMaster: document.getElementById('btn-save-master'),
    btnSaveMasterBottom: document.getElementById('btn-save-master-bottom'),
    btnDownloadPdf: document.getElementById('btn-download-pdf'),
    btnPrintOfficial: document.getElementById('btn-print-official'),
    splitContainer: document.querySelector('.split-container'),

    // Formulario - Bloque 1: Herencia Anexo 2
    accHeaderHerencia: document.getElementById('acc-header-herencia'),
    accBodyHerencia: document.getElementById('acc-body-herencia'),
    inpInstitucion: document.getElementById('inp-institucion'),
    inpCodModular: document.getElementById('inp-cod-modular'),
    inpSectorEconomico: document.getElementById('inp-sector-economico'),
    inpFamiliaProductiva: document.getElementById('inp-familia-productiva'),
    inpActividadEconomica: document.getElementById('inp-actividad-economica'),
    inpDenominacionProg: document.getElementById('inp-denominacion-prog'),
    inpTipoPrograma: document.getElementById('inp-tipo-programa'),
    inpCodigoCnof: document.getElementById('inp-codigo-cnof'),
    inpHorasTotales: document.getElementById('inp-horas-totales'),
    inpCreditosTotales: document.getElementById('inp-creditos-totales'),
    inpModalidad: document.getElementById('inp-modalidad'),

    // Formulario - Bloque 2: Módulo y UC
    inpDenominacionModulo: document.getElementById('inp-denominacion-modulo'),
    inpUnidadCompetencia: document.getElementById('inp-unidad-competencia'),

    // Formulario - Bloque 3: Capacidades Técnicas
    containerCapacidadesTecnicas: document.getElementById('container-capacidades-tecnicas'),
    btnAddCapacidadTecnica: document.getElementById('btn-add-capacidad-tecnica'),

    // Formulario - Bloque 4: Capacidades de Empleabilidad
    inpEmpleabilidadDesc: document.getElementById('inp-empleabilidad-desc'),
    containerCapacidadesEmpleabilidad: document.getElementById('container-capacidades-empleabilidad'),
    btnAddCapacidadEmpleabilidad: document.getElementById('btn-add-capacidad-empleabilidad'),

    // Formulario - Bloque 5: EFSRT
    inpEfsrtCetproAmbiente: document.getElementById('inp-efsrt-cetpro-ambiente'),
    inpEfsrtCetproCred: document.getElementById('inp-efsrt-cetpro-cred'),
    inpEfsrtCetproHoras: document.getElementById('inp-efsrt-cetpro-horas'),
    inpEfsrtCetproEstrategia: document.getElementById('inp-efsrt-cetpro-estrategia'),

    inpEfsrtLabAmbiente: document.getElementById('inp-efsrt-lab-ambiente'),
    inpEfsrtLabCred: document.getElementById('inp-efsrt-lab-cred'),
    inpEfsrtLabHoras: document.getElementById('inp-efsrt-lab-horas'),
    inpEfsrtLabEstrategia: document.getElementById('inp-efsrt-lab-estrategia'),

    // Vista Previa A4 Landscape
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
    pvEmpleabilidadDesc: document.getElementById('pv-empleabilidad-desc'),
    tbodyPvEmpleabilidad: document.getElementById('tbody-pv-empleabilidad'),

    pvEfsrtCetproAmbiente: document.getElementById('pv-efsrt-cetpro-ambiente'),
    pvEfsrtCetproCred: document.getElementById('pv-efsrt-cetpro-cred'),
    pvEfsrtCetproHoras: document.getElementById('pv-efsrt-cetpro-horas'),
    pvEfsrtCetproEstrategia: document.getElementById('pv-efsrt-cetpro-estrategia'),

    pvEfsrtLabAmbiente: document.getElementById('pv-efsrt-lab-ambiente'),
    pvEfsrtLabCred: document.getElementById('pv-efsrt-lab-cred'),
    pvEfsrtLabHoras: document.getElementById('pv-efsrt-lab-horas'),
    pvEfsrtLabEstrategia: document.getElementById('pv-efsrt-lab-estrategia'),

    // Zoom Controls
    btnZoomOut: document.getElementById('btn-zoom-out'),
    btnZoomIn: document.getElementById('btn-zoom-in'),
    btnZoomReset: document.getElementById('btn-zoom-reset'),
    lblZoomLevel: document.getElementById('lbl-zoom-level'),
    a4Wrapper: document.getElementById('a4-wrapper'),

    // Toast
    toast: document.getElementById('toast-notification'),
    toastTitle: document.getElementById('toast-title'),
    toastMsg: document.getElementById('toast-msg')
  };

  /**
   * INICIALIZACIÓN
   */
  function init() {
    initAuthAndDocente();
    setupEventListeners();
    renderCoursesHub();
    setZoom(0.85);

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * AUTENTICACIÓN Y SELECCIÓN DE DOCENTE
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

    // Fallback garantizado a Gerson Vilca
    if (!docenteFound && typeof window.PEBAL_DOCENTES !== 'undefined') {
      docenteFound = window.PEBAL_DOCENTES.findDocente('GERSON');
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

    populateDocenteDropdown();
    updateDocenteDisplay();
  }

  /**
   * Rellena el menú selector de docentes
   */
  function populateDocenteDropdown() {
    if (!dom.selectDocenteHub || typeof window.PEBAL_DOCENTES === 'undefined') return;

    const docentes = window.PEBAL_DOCENTES.getAllDocentes();
    dom.selectDocenteHub.innerHTML = '';

    docentes.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.key;
      opt.textContent = `${d.key} (${d.especialidad || d.programa || 'Docente'})`;
      if (d.key === state.activeDocenteKey) {
        opt.selected = true;
      }
      dom.selectDocenteHub.appendChild(opt);
    });
  }

  /**
   * Actualiza el encabezado y textos con el docente activo
   */
  function updateDocenteDisplay() {
    const dName = state.activeDocente ? state.activeDocente.nombre : 'Vilca Ayllon Gerson';
    if (dom.txtActiveDocenteName) {
      dom.txtActiveDocenteName.textContent = `Docente: ${dName}`;
    }
    if (dom.hubWelcomeTitle) {
      dom.hubWelcomeTitle.textContent = `Cursos a Cargo: ${dName}`;
    }
  }

  /**
   * Conmuta el docente activo
   */
  function switchDocente(newDocenteKey) {
    if (typeof window.PEBAL_DOCENTES === 'undefined') return;
    const doc = window.PEBAL_DOCENTES.findDocente(newDocenteKey);
    if (!doc) return;

    state.activeDocente = doc;
    state.activeDocenteKey = doc.key;
    updateDocenteDisplay();
    renderCoursesHub();
  }

  /**
   * Clave única de LocalStorage compartida para el curso
   */
  function getStorageKey(cursoId) {
    return `pebal_anexo_master_${state.activeDocenteKey}_${cursoId}`;
  }

  /**
   * Lee la data maestra guardada de un curso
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
      if (hasAnexo3) {
        statusBadgeHtml = `<span class="status-badge completado"><i data-lucide="check-circle-2"></i> Anexo 3 Listo</span>`;
      } else if (hasAnexo2) {
        statusBadgeHtml = `<span class="status-badge vinculado"><i data-lucide="link"></i> Anexo 2 Vinculado</span>`;
      } else {
        statusBadgeHtml = `<span class="status-badge pendiente"><i data-lucide="clock"></i> Por Iniciar</span>`;
      }

      const lastSavedDate = master && master.anexo3 && master.anexo3.updatedAt
        ? `Modificado: ${new Date(master.anexo3.updatedAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}`
        : (hasAnexo2 ? 'Datos de Anexo 2 listos' : 'Plantilla oficial disponible');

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
              <span class="stat-num">${c.uds ? c.uds.length : 0}</span>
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
            <span>${hasAnexo3 ? 'Editar Anexo 3' : 'Redactar Anexo 3'}</span>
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

    // Actualizar nombre en barra de herramientas
    if (dom.lblActiveCourseName) {
      dom.lblActiveCourseName.textContent = `${course.name || course.label} (${course.schedule || 'Regular'})`;
    }

    // Cargar datos (heredados de Anexo 2, Anexo 3 previo o plantilla oficial)
    loadCourseData(course);

    // Conmutar vistas
    dom.viewHub.classList.add('hidden');
    dom.viewEditor.classList.remove('hidden');

    // Asegurar vista previa visible
    if (!dom.splitContainer) dom.splitContainer = document.querySelector('.split-container');
    if (dom.splitContainer) dom.splitContainer.classList.remove('preview-collapsed');
    if (dom.btnTogglePreview) {
      dom.btnTogglePreview.classList.add('active');
      dom.btnTogglePreview.innerHTML = '<i data-lucide="eye"></i><span>Vista Previa</span>';
      dom.btnTogglePreview.title = 'Ocultar vista previa en vivo';
    }

    window.scrollTo(0, 0);

    // Renderizar formularios dinámicos y vista previa en vivo
    renderCapacidadesForm('tecnicas');
    renderCapacidadesForm('empleabilidad');
    updateLivePreview();

    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Sincronización en segundo plano desde Google Sheets (Nube)
    syncFromCloudInBackground(course);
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
   * CARGA DE DATOS Y HERENCIA DIRECTA DESDE ANEXO 2
   */
  function loadCourseData(course) {
    const master = getMasterData(course.id);
    const hasAnexo2 = !!(master && (master.uc1 || (master.indicadoresUc1 && master.indicadoresUc1.length > 0)));

    // Badge de estado de sincronización
    if (dom.badgeAnexo2Status) {
      if (hasAnexo2) {
        dom.badgeAnexo2Status.className = 'sync-badge';
        dom.badgeAnexo2Status.innerHTML = `<i data-lucide="check-circle"></i><span>Anexo 2 Vinculado</span>`;
      } else {
        dom.badgeAnexo2Status.className = 'sync-badge';
        dom.badgeAnexo2Status.style.background = '#fffbeb';
        dom.badgeAnexo2Status.style.borderColor = '#fde68a';
        dom.badgeAnexo2Status.style.color = '#92400e';
        dom.badgeAnexo2Status.innerHTML = `<i data-lucide="info"></i><span>Sin Anexo 2 previo</span>`;
      }
    }

    // Valores base por defecto
    const dName = state.activeDocente ? state.activeDocente.nombre : 'Vilca Ayllon Gerson';
    const esp = state.activeDocente ? state.activeDocente.especialidad : 'Computación e Informática';

    let defaults = {
      institucion: (master && master.institucion) || 'CETPRO "PEBAL La Inmaculada"',
      codigoModular: (master && master.codigoModular) || '643452',
      sectorEconomico: (master && master.sectorEconomico) || 'SERVICIOS',
      familiaProductiva: (master && master.familiaProductiva) || esp,
      actividadEconomica: (master && master.actividadEconomica) || 'SERVICIOS',
      denominacionPrograma: (master && master.denominacionPrograma) || course.name || 'MICROSOFT EXCEL',
      codigoCnof: (master && master.codigoCnof) || '',
      tipoPrograma: (master && master.tipoPrograma) || 'PROGRAMA DE CAPACITACIÓN',
      horasTotales: (master && master.horasTotales) || 210,
      creditosTotales: (master && master.creditosTotales) || 9,
      modalidad: (master && master.modalidad) || 'PRESENCIAL',

      denominacionModulo: course.name || 'Módulo Oficial',
      unidadCompetencia: (master && master.uc1) || '',
      empleabilidadDesc: (master && master.uc2) || '(Describir la o las competencias para la empleabilidad)',

      capacidadesTecnicas: [],
      capacidadesEmpleabilidad: [],
      efsrtCetpro: {
        ambiente: 'Aula de cómputo',
        creditos: 1,
        horas: 32,
        estrategia: 'Se aplicará el Aprendizaje Basado en Proyectos (ABP)...'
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
      defaults.denominacionModulo = t.denominacionModulo;
      if (!defaults.unidadCompetencia) defaults.unidadCompetencia = t.unidadCompetencia;
      if (!defaults.empleabilidadDesc || defaults.empleabilidadDesc.startsWith('(')) defaults.empleabilidadDesc = t.empleabilidadDesc;
      defaults.capacidadesTecnicas = JSON.parse(JSON.stringify(t.capacidadesTecnicas));
      defaults.capacidadesEmpleabilidad = JSON.parse(JSON.stringify(t.capacidadesEmpleabilidad));
      defaults.efsrtCetpro = Object.assign({}, t.efsrtCetpro);
      defaults.efsrtLaboral = Object.assign({}, t.efsrtLaboral);
    } else {
      // Generación dinámica basada en UDs del curso
      defaults = generateDynamicCourseStructure(course, defaults);
    }

    // Si ya existía un anexo3 guardado por el usuario, fusionar priorizando los datos guardados
    if (master && master.anexo3) {
      const a3 = master.anexo3;
      defaults.denominacionModulo = a3.denominacionModulo || defaults.denominacionModulo;
      if (a3.unidadCompetencia) defaults.unidadCompetencia = a3.unidadCompetencia;
      if (a3.empleabilidadDesc) defaults.empleabilidadDesc = a3.empleabilidadDesc;
      if (Array.isArray(a3.capacidadesTecnicas) && a3.capacidadesTecnicas.length > 0) {
        defaults.capacidadesTecnicas = a3.capacidadesTecnicas;
      }
      if (Array.isArray(a3.capacidadesEmpleabilidad) && a3.capacidadesEmpleabilidad.length > 0) {
        defaults.capacidadesEmpleabilidad = a3.capacidadesEmpleabilidad;
      }
      if (a3.efsrtCetpro) defaults.efsrtCetpro = Object.assign({}, defaults.efsrtCetpro, a3.efsrtCetpro);
      if (a3.efsrtLaboral) defaults.efsrtLaboral = Object.assign({}, defaults.efsrtLaboral, a3.efsrtLaboral);
      if (a3.codigoCnof) defaults.codigoCnof = a3.codigoCnof;
    }

    state.currentFormData = defaults;

    // Rellenar campos del formulario
    dom.inpInstitucion.value = defaults.institucion;
    dom.inpCodModular.value = defaults.codigoModular;
    dom.inpSectorEconomico.value = defaults.sectorEconomico;
    dom.inpFamiliaProductiva.value = defaults.familiaProductiva;
    dom.inpActividadEconomica.value = defaults.actividadEconomica;
    dom.inpDenominacionProg.value = defaults.denominacionPrograma;
    dom.inpTipoPrograma.value = defaults.tipoPrograma;
    dom.inpCodigoCnof.value = defaults.codigoCnof || '';
    dom.inpHorasTotales.value = defaults.horasTotales;
    dom.inpCreditosTotales.value = defaults.creditosTotales;
    dom.inpModalidad.value = defaults.modalidad;

    dom.inpDenominacionModulo.value = defaults.denominacionModulo;
    dom.inpUnidadCompetencia.value = defaults.unidadCompetencia;
    dom.inpEmpleabilidadDesc.value = defaults.empleabilidadDesc;

    dom.inpEfsrtCetproAmbiente.value = defaults.efsrtCetpro.ambiente || '';
    dom.inpEfsrtCetproCred.value = defaults.efsrtCetpro.creditos || 0;
    dom.inpEfsrtCetproHoras.value = defaults.efsrtCetpro.horas || 0;
    dom.inpEfsrtCetproEstrategia.value = defaults.efsrtCetpro.estrategia || '';

    dom.inpEfsrtLabAmbiente.value = defaults.efsrtLaboral.ambiente || '';
    dom.inpEfsrtLabCred.value = defaults.efsrtLaboral.creditos || 0;
    dom.inpEfsrtLabHoras.value = defaults.efsrtLaboral.horas || 0;
    dom.inpEfsrtLabEstrategia.value = defaults.efsrtLaboral.estrategia || '';
  }

  /**
   * SINCRONIZACIÓN EN SEGUNDO PLANO DESDE GOOGLE SHEETS (NUBE)
   */
  async function syncFromCloudInBackground(course) {
    if (!navigator.onLine || !window.PEBAL_CONECTOR || typeof window.PEBAL_CONECTOR.getCurriculaAnexos !== 'function') {
      return;
    }

    try {
      const res = await window.PEBAL_CONECTOR.getCurriculaAnexos(state.activeDocenteKey, course.id);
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

      // Validar si trae información del Anexo 3 o datos curriculares válidos
      const cloudAnexo3 = cloudData.anexo3 || (cloudData.capacidadesTecnicas ? cloudData : null);
      if (!cloudAnexo3) return;

      const storageKey = getStorageKey(course.id);
      let localMaster = getMasterData(course.id) || {};

      // Fusionar los datos de la nube con los datos locales
      if (cloudData.anexo3) {
        localMaster = Object.assign({}, cloudData, localMaster, { anexo3: cloudData.anexo3 });
      } else {
        localMaster.anexo3 = cloudAnexo3;
      }

      if (cloudData.uc1 && !localMaster.uc1) localMaster.uc1 = cloudData.uc1;
      if (cloudData.institucion && !localMaster.institucion) localMaster.institucion = cloudData.institucion;

      // Guardar en localStorage para persistencia offline
      localStorage.setItem(storageKey, JSON.stringify(localMaster));

      // Si el curso sigue activo en pantalla dentro del editor, refrescar UI
      if (state.currentCourse && state.currentCourse.id === course.id && !dom.viewEditor.classList.contains('hidden')) {
        loadCourseData(course);
        renderCapacidadesForm('tecnicas');
        renderCapacidadesForm('empleabilidad');
        updateLivePreview();
        showToast('Nube Sincronizada', '☁️ Datos de Anexo 3 sincronizados desde Google Sheets');
      }

      // Refrescar tarjetas del hub
      renderCoursesHub();
    } catch (err) {
      console.warn('Aviso: error consultando datos de nube en segundo plano:', err);
    }
  }

  /**
   * GENERA ESTRUCTURA SUGERIDA PARA CUALQUIER CURSO DEL CATÁLOGO
   */
  function generateDynamicCourseStructure(course, baseDefaults) {
    const perfil = `Especialista en ${state.activeDocente ? state.activeDocente.especialidad : 'la Especialidad'}.`;
    const uds = Array.isArray(course.uds) ? course.uds : [];

    const capTecnica = {
      capacidad: `Capacidad N° 1: Aplicar las técnicas y procedimientos operacionales de ${course.name || 'la especialidad'}.`,
      perfilDocente: perfil,
      indicadores: []
    };

    uds.forEach((ud, idx) => {
      const credTot = Number(ud.creditos || 1);
      const horasTot = Number(ud.horas || credTot * 32);
      // Calcular split teórico/práctico
      const credTeor = Math.floor(credTot / 2);
      const credPrac = credTot - credTeor;
      const hTeor = credTeor * 16;
      const hPrac = credPrac * 32;

      capTecnica.indicadores.push({
        indicador: `Indicador ${idx + 1}: Ejecuta las competencias formativas correspondientes a ${ud.nombre} cumpliendo los requerimientos técnicos.`,
        contenidos: `Fundamentos, técnicas aplicadas y procedimientos de ${ud.nombre}.`,
        unidadDidactica: ud.nombre,
        periodo: 'Según calendarización institucional',
        creditoTeorico: credTeor,
        creditoPractica: credPrac,
        creditoTotal: credTot,
        horasTeorico: hTeor,
        horasPractica: hPrac,
        horasTotal: horasTot
      });
    });

    if (capTecnica.indicadores.length === 0) {
      capTecnica.indicadores.push({
        indicador: 'Indicador 1: Realiza las operaciones y tareas técnicas conforme a los estándares de calidad.',
        contenidos: 'Contenidos analíticos de la especialidad.',
        unidadDidactica: course.name || 'Unidad Didáctica 1',
        periodo: '2026-II',
        creditoTeorico: 1,
        creditoPractica: 1,
        creditoTotal: 2,
        horasTeorico: 16,
        horasPractica: 32,
        horasTotal: 48
      });
    }

    baseDefaults.capacidadesTecnicas = [capTecnica];

    // Capacidad de empleabilidad por defecto
    baseDefaults.capacidadesEmpleabilidad = [
      {
        capacidad: 'Capacidad N° 1: Comunicación asertiva, ética laboral y resolución de problemas técnicos.',
        perfilDocente: perfil,
        indicadores: [
          {
            indicador: 'Indicador 1: Se comunica de manera efectiva en el entorno laboral y colabora en la resolución de incidencias operativas.',
            contenidos: 'Comunicación profesional, trabajo colaborativo y ética aplicada.',
            unidadDidactica: 'Ética y Comunicación Laboral',
            periodo: 'Según cronograma',
            creditoTeorico: 1,
            creditoPractica: 0,
            creditoTotal: 1,
            horasTeorico: 16,
            horasPractica: 0,
            horasTotal: 16
          }
        ]
      }
    ];

    return baseDefaults;
  }

  /**
   * RENDERIZA EL FORMULARIO DINÁMICO DE CAPACIDADES (TÉCNICAS O EMPLEABILIDAD)
   */
  function renderCapacidadesForm(type) {
    const isTec = (type === 'tecnicas');
    const container = isTec ? dom.containerCapacidadesTecnicas : dom.containerCapacidadesEmpleabilidad;
    if (!container) return;

    container.innerHTML = '';
    const items = isTec ? state.currentFormData.capacidadesTecnicas : state.currentFormData.capacidadesEmpleabilidad;

    if (!items || items.length === 0) {
      container.innerHTML = `<p style="font-size: 0.8rem; color: #94a3b8; font-style: italic;">No hay capacidades registradas. Haga clic en "+ Nueva Capacidad".</p>`;
      return;
    }

    items.forEach((capItem, capIndex) => {
      const box = document.createElement('div');
      box.className = `capacidad-item-box ${isTec ? 'tecnica' : 'empleabilidad'}`;
      box.dataset.capIndex = capIndex;

      box.innerHTML = `
        <div class="capacidad-box-header">
          <span class="cap-badge-num">${isTec ? 'Capacidad Técnica' : 'Capacidad de Empleabilidad'} N° ${capIndex + 1}</span>
          ${items.length > 1 ? `
            <button type="button" class="btn-del-cap" data-type="${type}" data-cap-index="${capIndex}" title="Eliminar capacidad">
              <i data-lucide="trash-2"></i>
              <span>Eliminar</span>
            </button>
          ` : ''}
        </div>

        <div class="form-field">
          <label>Denominación de la Capacidad:</label>
          <input type="text" class="inp-cap-desc" data-type="${type}" data-cap-index="${capIndex}" value="${escapeHtml(capItem.capacidad || '')}" placeholder="Ej. Capacidad N° ${capIndex + 1}: Describir...">
        </div>

        <div class="form-field">
          <label>Perfil Docente Requerido:</label>
          <input type="text" class="inp-cap-perfil" data-type="${type}" data-cap-index="${capIndex}" value="${escapeHtml(capItem.perfilDocente || '')}" placeholder="Ej. Especialista en Computación e Informática.">
        </div>

        <!-- Lista de Indicadores -->
        <div class="card-section-header-row" style="margin-top: 0.5rem;">
          <strong style="font-size: 0.82rem; color: #475569;">Indicadores de Logro de esta Capacidad:</strong>
          <button type="button" class="btn-action-sm btn-add-ind" data-type="${type}" data-cap-index="${capIndex}">
            <i data-lucide="plus"></i>
            <span>+ Agregar Indicador</span>
          </button>
        </div>

        <div class="indicadores-sublist" id="sublist-${type}-${capIndex}">
          <!-- Filas de indicadores -->
        </div>
      `;

      container.appendChild(box);

      // Renderizar sub-filas de indicadores
      const sublistContainer = box.querySelector(`#sublist-${type}-${capIndex}`);
      renderIndicadoresSublist(sublistContainer, type, capIndex, capItem.indicadores);
    });

    // Delegación de eventos para eliminar capacidad
    container.querySelectorAll('.btn-del-cap').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const capIdx = parseInt(btn.dataset.capIndex, 10);
        items.splice(capIdx, 1);
        renderCapacidadesForm(type);
        updateLivePreview();
      });
    });

    // Delegación de eventos para agregar indicador
    container.querySelectorAll('.btn-add-ind').forEach(btn => {
      btn.addEventListener('click', () => {
        const capIdx = parseInt(btn.dataset.capIndex, 10);
        addNewIndicador(type, capIdx);
      });
    });

    // Listeners de cambio en textos de capacidad y perfil
    container.querySelectorAll('.inp-cap-desc').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const capIdx = parseInt(inp.dataset.capIndex, 10);
        items[capIdx].capacidad = e.target.value;
        updateLivePreview();
      });
    });

    container.querySelectorAll('.inp-cap-perfil').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const capIdx = parseInt(inp.dataset.capIndex, 10);
        items[capIdx].perfilDocente = e.target.value;
        updateLivePreview();
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * RENDERIZA LA LISTA DE INDICADORES DE UNA CAPACIDAD
   */
  function renderIndicadoresSublist(container, type, capIndex, indicadores) {
    if (!container) return;
    container.innerHTML = '';

    if (!indicadores || indicadores.length === 0) {
      container.innerHTML = `<p style="font-size: 0.75rem; color: #94a3b8; font-style: italic;">Sin indicadores. Agregue al menos uno.</p>`;
      return;
    }

    indicadores.forEach((ind, indIndex) => {
      const row = document.createElement('div');
      row.className = 'indicador-row-card';

      // Calcular horas reactivas
      const cTeor = Number(ind.creditoTeorico || 0);
      const cPrac = Number(ind.creditoPractica || 0);
      const cTot = cTeor + cPrac;
      const hTeor = cTeor * 16;
      const hPrac = cPrac * 32;
      const hTot = hTeor + hPrac;

      ind.creditoTotal = cTot;
      ind.horasTeorico = hTeor;
      ind.horasPractica = hPrac;
      ind.horasTotal = hTot;

      row.innerHTML = `
        <div class="indicador-card-header">
          <span class="ind-badge-num">Indicador #${indIndex + 1}</span>
          ${indicadores.length > 1 ? `
            <button type="button" class="btn-del-ind" data-type="${type}" data-cap-index="${capIndex}" data-ind-index="${indIndex}" title="Eliminar indicador">
              <i data-lucide="x"></i>
            </button>
          ` : ''}
        </div>

        <div class="form-field">
          <label>Indicador de Logro:</label>
          <textarea class="inp-ind-text" rows="2" data-type="${type}" data-cap-index="${capIndex}" data-ind-index="${indIndex}" placeholder="Indicador de logro observable...">${escapeHtml(ind.indicador || '')}</textarea>
        </div>

        <div class="form-field">
          <label>Contenidos Analíticos:</label>
          <textarea class="inp-ind-cont" rows="2" data-type="${type}" data-cap-index="${capIndex}" data-ind-index="${indIndex}" placeholder="Temas, operaciones y contenidos...">${escapeHtml(ind.contenidos || '')}</textarea>
        </div>

        <div class="form-grid-2">
          <div class="form-field">
            <label>Unidad Didáctica (UD):</label>
            <input type="text" class="inp-ind-ud" data-type="${type}" data-cap-index="${capIndex}" data-ind-index="${indIndex}" value="${escapeHtml(ind.unidadDidactica || '')}" placeholder="Nombre de la UD">
          </div>
          <div class="form-field">
            <label>Periodo (Inicio - Fin):</label>
            <input type="text" class="inp-ind-per" data-type="${type}" data-cap-index="${capIndex}" data-ind-index="${indIndex}" value="${escapeHtml(ind.periodo || '')}" placeholder="Ej. 11/08/2026 - 03/09/2026">
          </div>
        </div>

        <!-- Bloque de Créditos y Cómputo de Horas -->
        <div class="cred-horas-calc-row">
          <div class="form-field" style="margin-bottom: 0;">
            <label style="font-size: 0.72rem;">Créd. Teórico:</label>
            <input type="number" class="inp-ind-cred-teor" data-type="${type}" data-cap-index="${capIndex}" data-ind-index="${indIndex}" min="0" max="10" step="1" value="${cTeor}">
          </div>
          <div class="form-field" style="margin-bottom: 0;">
            <label style="font-size: 0.72rem;">Créd. Práctica:</label>
            <input type="number" class="inp-ind-cred-prac" data-type="${type}" data-cap-index="${capIndex}" data-ind-index="${indIndex}" min="0" max="10" step="1" value="${cPrac}">
          </div>
          <div class="calc-stat-pill">
            <span>Total Créd:</span>
            <strong class="stat-lbl-credtot">${cTot}</strong>
          </div>
          <div class="calc-stat-pill">
            <span>Total Horas:</span>
            <strong class="stat-lbl-horastot">${hTot}h (${hTeor}T / ${hPrac}P)</strong>
          </div>
        </div>
      `;

      container.appendChild(row);
    });

    // Delegación para eliminar indicador
    container.querySelectorAll('.btn-del-ind').forEach(btn => {
      btn.addEventListener('click', () => {
        const indIdx = parseInt(btn.dataset.indIndex, 10);
        indicadores.splice(indIdx, 1);
        renderIndicadoresSublist(container, type, capIndex, indicadores);
        updateLivePreview();
      });
    });

    // Eventos de inputs de texto
    container.querySelectorAll('.inp-ind-text').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const indIdx = parseInt(inp.dataset.indIndex, 10);
        indicadores[indIdx].indicador = e.target.value;
        updateLivePreview();
      });
    });

    container.querySelectorAll('.inp-ind-cont').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const indIdx = parseInt(inp.dataset.indIndex, 10);
        indicadores[indIdx].contenidos = e.target.value;
        updateLivePreview();
      });
    });

    container.querySelectorAll('.inp-ind-ud').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const indIdx = parseInt(inp.dataset.indIndex, 10);
        indicadores[indIdx].unidadDidactica = e.target.value;
        updateLivePreview();
      });
    });

    container.querySelectorAll('.inp-ind-per').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const indIdx = parseInt(inp.dataset.indIndex, 10);
        indicadores[indIdx].periodo = e.target.value;
        updateLivePreview();
      });
    });

    // Eventos de créditos y horas
    container.querySelectorAll('.inp-ind-cred-teor, .inp-ind-cred-prac').forEach(inp => {
      inp.addEventListener('input', () => {
        const indIdx = parseInt(inp.dataset.indIndex, 10);
        const cardParent = inp.closest('.indicador-row-card');
        const ct = Number(cardParent.querySelector('.inp-ind-cred-teor').value || 0);
        const cp = Number(cardParent.querySelector('.inp-ind-cred-prac').value || 0);

        indicadores[indIdx].creditoTeorico = ct;
        indicadores[indIdx].creditoPractica = cp;
        indicadores[indIdx].creditoTotal = ct + cp;
        indicadores[indIdx].horasTeorico = ct * 16;
        indicadores[indIdx].horasPractica = cp * 32;
        indicadores[indIdx].horasTotal = (ct * 16) + (cp * 32);

        // Actualizar visualización en la tarjeta
        cardParent.querySelector('.stat-lbl-credtot').textContent = (ct + cp).toString();
        cardParent.querySelector('.stat-lbl-horastot').textContent = `${(ct * 16) + (cp * 32)}h (${ct * 16}T / ${cp * 32}P)`;

        updateLivePreview();
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * AGREGAR NUEVA CAPACIDAD
   */
  function addNewCapacidad(type) {
    const isTec = (type === 'tecnicas');
    const items = isTec ? state.currentFormData.capacidadesTecnicas : state.currentFormData.capacidadesEmpleabilidad;
    const num = items.length + 1;
    const perfil = `Especialista en ${state.activeDocente ? state.activeDocente.especialidad : 'la Especialidad'}.`;

    items.push({
      capacidad: `Capacidad N° ${num}: Desarrollar las competencias correspondientes a la unidad modular.`,
      perfilDocente: perfil,
      indicadores: [
        {
          indicador: `Indicador 1: Realiza las actividades formativas con precisión y conforme a la norma técnica.`,
          contenidos: 'Contenidos analíticos de aprendizaje.',
          unidadDidactica: `Unidad Didáctica ${num}`,
          periodo: 'Periodo 2026-II',
          creditoTeorico: 1,
          creditoPractica: 1,
          creditoTotal: 2,
          horasTeorico: 16,
          horasPractica: 32,
          horasTotal: 48
        }
      ]
    });

    renderCapacidadesForm(type);
    updateLivePreview();
  }

  /**
   * AGREGAR NUEVO INDICADOR A UNA CAPACIDAD EXISTENTE
   */
  function addNewIndicador(type, capIndex) {
    const isTec = (type === 'tecnicas');
    const items = isTec ? state.currentFormData.capacidadesTecnicas : state.currentFormData.capacidadesEmpleabilidad;
    if (!items[capIndex]) return;

    const indNum = (items[capIndex].indicadores ? items[capIndex].indicadores.length : 0) + 1;

    items[capIndex].indicadores.push({
      indicador: `Indicador ${indNum}: Aplica los procedimientos técnicos requeridos en la ejecución de tareas.`,
      contenidos: 'Temario y operaciones procedimentales.',
      unidadDidactica: `Unidad Didáctica`,
      periodo: 'Fecha de inicio - término',
      creditoTeorico: 1,
      creditoPractica: 0,
      creditoTotal: 1,
      horasTeorico: 16,
      horasPractica: 0,
      horasTotal: 16
    });

    renderCapacidadesForm(type);
    updateLivePreview();
  }

  /**
   * ACTUALIZACIÓN REACTIVA EN TIEMPO REAL DE LA VISTA PREVIA A4 LANDSCAPE
   */
  function updateLivePreview() {
    const f = state.currentFormData;

    // 1. Datos Generales
    if (dom.pvInstitucion) dom.pvInstitucion.textContent = f.institucion || 'CETPRO "PEBAL La Inmaculada"';
    if (dom.pvCodModular) dom.pvCodModular.textContent = f.codigoModular || '643452';
    if (dom.pvSectorEconomico) dom.pvSectorEconomico.textContent = f.sectorEconomico || 'SERVICIOS';
    if (dom.pvFamiliaProductiva) dom.pvFamiliaProductiva.textContent = f.familiaProductiva || 'COMPUTACIÓN E INFORMÁTICA';
    if (dom.pvActividadEconomica) dom.pvActividadEconomica.textContent = f.actividadEconomica || 'SERVICIOS';
    if (dom.pvDenominacionProg) dom.pvDenominacionProg.textContent = f.denominacionPrograma || 'MICROSOFT EXCEL';
    if (dom.pvCodigoCnof) dom.pvCodigoCnof.textContent = f.codigoCnof || '-';
    if (dom.pvTipoPrograma) dom.pvTipoPrograma.textContent = f.tipoPrograma || 'PROGRAMA DE CAPACITACIÓN';
    if (dom.pvHorasTotales) dom.pvHorasTotales.textContent = f.horasTotales || 210;
    if (dom.pvCreditosTotales) dom.pvCreditosTotales.textContent = f.creditosTotales || 9;
    if (dom.pvModalidad) dom.pvModalidad.textContent = f.modalidad || 'PRESENCIAL';

    // 2. Unidad de Competencia y Denominación del Módulo
    if (dom.pvUnidadCompetencia) dom.pvUnidadCompetencia.textContent = f.unidadCompetencia || 'Sin unidad de competencia definida';
    if (dom.pvDenominacionModulo) dom.pvDenominacionModulo.textContent = f.denominacionModulo || 'Módulo Oficial';

    // 3. Tabla de Capacidades Técnicas (Rows combinadas con rowspan)
    renderPreviewTableRows(dom.tbodyPvTecnicas, f.capacidadesTecnicas);

    // 4. Competencias para la Empleabilidad
    if (dom.pvEmpleabilidadDesc) dom.pvEmpleabilidadDesc.textContent = f.empleabilidadDesc || '(Describir la o las competencias para la empleabilidad)';
    renderPreviewTableRows(dom.tbodyPvEmpleabilidad, f.capacidadesEmpleabilidad);

    // 5. Tabla EFSRT
    if (dom.pvEfsrtCetproAmbiente) dom.pvEfsrtCetproAmbiente.textContent = f.efsrtCetpro.ambiente || '';
    if (dom.pvEfsrtCetproCred) dom.pvEfsrtCetproCred.textContent = f.efsrtCetpro.creditos || '';
    if (dom.pvEfsrtCetproHoras) dom.pvEfsrtCetproHoras.textContent = f.efsrtCetpro.horas || '';
    if (dom.pvEfsrtCetproEstrategia) dom.pvEfsrtCetproEstrategia.textContent = f.efsrtCetpro.estrategia || '';

    if (dom.pvEfsrtLabAmbiente) dom.pvEfsrtLabAmbiente.textContent = f.efsrtLaboral.ambiente || '';
    if (dom.pvEfsrtLabCred) dom.pvEfsrtLabCred.textContent = f.efsrtLaboral.creditos > 0 ? f.efsrtLaboral.creditos : '';
    if (dom.pvEfsrtLabHoras) dom.pvEfsrtLabHoras.textContent = f.efsrtLaboral.horas > 0 ? f.efsrtLaboral.horas : '';
    if (dom.pvEfsrtLabEstrategia) dom.pvEfsrtLabEstrategia.textContent = f.efsrtLaboral.estrategia || '';
  }

  /**
   * RENDERIZA LAS FILAS EN LA TABLA A4 APLICANDO ROWSPAN EXACTO COMO EN EXCEL
   */
  function renderPreviewTableRows(tbody, capacidadesList) {
    if (!tbody) return;
    tbody.innerHTML = '';

    if (!capacidadesList || capacidadesList.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="12" style="text-align: center; padding: 12px; color: #64748b; font-style: italic;">
            No hay capacidades registradas. Complete el formulario en el panel izquierdo.
          </td>
        </tr>
      `;
      return;
    }

    capacidadesList.forEach(capItem => {
      const indicadores = Array.isArray(capItem.indicadores) && capItem.indicadores.length > 0
        ? capItem.indicadores
        : [{
            indicador: 'Indicador reglamentario',
            contenidos: 'Contenidos temáticos',
            unidadDidactica: 'UD',
            periodo: '-',
            creditoTeorico: 1,
            creditoPractica: 0,
            creditoTotal: 1,
            horasTeorico: 16,
            horasPractica: 0,
            horasTotal: 16
          }];

      const rowSpan = indicadores.length;

      indicadores.forEach((ind, idx) => {
        const tr = document.createElement('tr');

        const cTeor = Number(ind.creditoTeorico || 0);
        const cPrac = Number(ind.creditoPractica || 0);
        const cTot = Number(ind.creditoTotal || cTeor + cPrac);
        const hTeor = Number(ind.horasTeorico || cTeor * 16);
        const hPrac = Number(ind.horasPractica || cPrac * 32);
        const hTot = Number(ind.horasTotal || hTeor + hPrac);

        let rowHtml = '';

        // Si es la primera fila del grupo de indicadores, incluir celda de Capacidad combinada
        if (idx === 0) {
          rowHtml += `
            <td rowspan="${rowSpan}" class="td-cap-cell cell-bold">
              ${escapeHtml(capItem.capacidad || '')}
            </td>
          `;
        }

        // Celdas del indicador específico
        rowHtml += `
          <td class="td-ind-cell">${escapeHtml(ind.indicador || '')}</td>
          <td class="td-cont-cell">${escapeHtml(ind.contenidos || '')}</td>
          <td class="td-ud-cell">${escapeHtml(ind.unidadDidactica || '')}</td>
          <td class="td-per-cell">${escapeHtml(ind.periodo || '')}</td>
          <td class="td-cred-cell">${cTeor}</td>
          <td class="td-cred-cell">${cPrac}</td>
          <td class="td-cred-cell cell-bold">${cTot}</td>
          <td class="td-horas-cell">${hTeor}</td>
          <td class="td-horas-cell">${hPrac}</td>
          <td class="td-horas-cell cell-bold">${hTot}</td>
        `;

        // Si es la primera fila, incluir celda de Perfil Docente combinada
        if (idx === 0) {
          rowHtml += `
            <td rowspan="${rowSpan}" class="td-perfil-cell">
              ${escapeHtml(capItem.perfilDocente || 'Especialista en la materia.')}
            </td>
          `;
        }

        tr.innerHTML = rowHtml;
        tbody.appendChild(tr);
      });
    });
  }

  /**
   * GUARDADO MAESTRO EN LOCALSTORAGE BAJO EL NODO `anexo3`
   */
  function saveCurrentCourseMaster() {
    if (!state.currentCourse) return;

    // Sincronizar inputs finales
    state.currentFormData.denominacionModulo = dom.inpDenominacionModulo.value.trim();
    state.currentFormData.unidadCompetencia = dom.inpUnidadCompetencia.value.trim();
    state.currentFormData.empleabilidadDesc = dom.inpEmpleabilidadDesc.value.trim();
    state.currentFormData.codigoCnof = dom.inpCodigoCnof.value.trim();

    state.currentFormData.efsrtCetpro.ambiente = dom.inpEfsrtCetproAmbiente.value.trim();
    state.currentFormData.efsrtCetpro.creditos = Number(dom.inpEfsrtCetproCred.value || 0);
    state.currentFormData.efsrtCetpro.horas = Number(dom.inpEfsrtCetproHoras.value || 0);
    state.currentFormData.efsrtCetpro.estrategia = dom.inpEfsrtCetproEstrategia.value.trim();

    state.currentFormData.efsrtLaboral.ambiente = dom.inpEfsrtLabAmbiente.value.trim();
    state.currentFormData.efsrtLaboral.creditos = Number(dom.inpEfsrtLabCred.value || 0);
    state.currentFormData.efsrtLaboral.horas = Number(dom.inpEfsrtLabHoras.value || 0);
    state.currentFormData.efsrtLaboral.estrategia = dom.inpEfsrtLabEstrategia.value.trim();

    // Actualizar vista previa
    updateLivePreview();

    // Leer master actual para no pisar Anexo 2
    const storageKey = getStorageKey(state.currentCourse.id);
    let master = getMasterData(state.currentCourse.id) || {};

    // Inyectar o actualizar el nodo `anexo3`
    master.anexo3 = {
      denominacionModulo: state.currentFormData.denominacionModulo,
      unidadCompetencia: state.currentFormData.unidadCompetencia,
      empleabilidadDesc: state.currentFormData.empleabilidadDesc,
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
      showToast('Guardado Exitoso', `Organización del Módulo (Anexo 3) de "${state.currentCourse.name || state.currentCourse.label}" guardada correctamente.`);
      renderCoursesHub();

      // Sincronización en la nube con Google Sheets
      if (window.PEBAL_CONECTOR && typeof window.PEBAL_CONECTOR.guardarCurriculaAnexos === 'function') {
        window.PEBAL_CONECTOR.guardarCurriculaAnexos(state.activeDocenteKey, state.currentCourse.id, master)
          .then(res => {
            console.log('☁️ Sincronización en la nube exitosa:', res);
            showToast('Nube Sincronizada', '☁️ Programación modular sincronizada con la nube');
          })
          .catch(err => {
            console.warn('Aviso: guardado local completado, pendiente sincronizar en la nube:', err);
          });
      }
    } catch (e) {
      console.error('Error al guardar en localStorage:', e);
      alert('Ocurrió un problema al guardar la información en el navegador.');
    }
  }

  /**
   * RESTABLECE A LA PLANTILLA OFICIAL SUGERIDA
   */
  function resetToDefaults() {
    if (!state.currentCourse) return;
    const confirmReset = confirm('¿Desea restablecer todos los datos del Anexo 3 de este curso a la plantilla reglamentaria sugerida?');
    if (!confirmReset) return;

    delete state.currentCourse._cachedAnexo3;
    const storageKey = getStorageKey(state.currentCourse.id);
    let master = getMasterData(state.currentCourse.id);
    if (master && master.anexo3) {
      delete master.anexo3;
      localStorage.setItem(storageKey, JSON.stringify(master));
    }

    loadCourseData(state.currentCourse);
    renderCapacidadesForm('tecnicas');
    renderCapacidadesForm('empleabilidad');
    updateLivePreview();

    showToast('Valores Restablecidos', 'Se ha recargado la plantilla oficial reglamentaria.');
  }

  /**
   * DESCARGA DIRECTA DE ARCHIVO PDF OFICIAL A4 LANDSCAPE (UNA SOLA PÁGINA EXACTA)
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

    showToast('Generando PDF', 'Preparando documento oficial A4 Landscape de 1 sola página...');

    const docKey = state.activeDocente ? (state.activeDocente.key || 'DOCENTE') : 'DOCENTE';
    const rawName = state.currentFormData.denominacionModulo || state.currentFormData.denominacionPrograma || (state.currentCourse ? state.currentCourse.name : 'ANEXO_3');
    const safeProgName = rawName.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 30);

    // Salvar estado visual previo de zoom y sombra
    const wrapper = dom.a4Wrapper;
    const prevTransform = wrapper ? wrapper.style.transform : '';
    const prevShadow = sheet.style.boxShadow;

    try {
      // 1. Quitar transformaciones visuales y sombras temporales para captura nítida
      if (wrapper) wrapper.style.transform = 'none';
      sheet.style.boxShadow = 'none';

      // 2. Comprobar disponibilidad de librerías (html2canvas y jsPDF)
      const hasHtml2canvas = typeof html2canvas !== 'undefined';
      const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) ? window.jspdf.jsPDF : window.jsPDF;

      if (!hasHtml2canvas || !jsPDFClass) {
        console.warn('Librerías html2canvas o jsPDF no disponibles, recurriendo a impresión nativa.');
        printOfficialFormat();
        return;
      }

      // Sincronizar reflow del DOM
      await new Promise(resolve => setTimeout(resolve, 80));

      // 3. Renderizar el elemento en canvas de alta resolución
      const canvas = await html2canvas(sheet, {
        scale: 2.5,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        scrollY: 0
      });

      // 4. Crear documento PDF en orientación horizontal (landscape) A4 reglamentaria
      const pdf = new jsPDFClass({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

      // Dimensiones exactas de hoja A4 Landscape: 297mm ancho x 210mm alto
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210, undefined, 'FAST');

      // 5. Descargar archivo
      pdf.save(`ANEXO_03_${safeProgName}_${docKey}.pdf`);
      showToast('Descarga Completa', 'El PDF oficial A4 Landscape se descargó correctamente.');
    } catch (err) {
      console.error('Error generando PDF directo:', err);
      showToast('Aviso', 'Abriendo ventana de impresión oficial...');
      printOfficialFormat();
    } finally {
      // Restaurar estado visual previo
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
   * IMPRESIÓN LIMPIA EN FORMATO A4 LANDSCAPE
   */
  function printOfficialFormat() {
    setZoom(1.0);
    window.print();
  }

  /**
   * GESTIÓN DE ZOOM DEL VISOR
   */
  function setZoom(level) {
    state.zoomLevel = Math.max(0.45, Math.min(1.5, level));
    if (dom.a4Wrapper) {
      dom.a4Wrapper.style.transform = `scale(${state.zoomLevel})`;
    }
    if (dom.lblZoomLevel) {
      dom.lblZoomLevel.textContent = `${Math.round(state.zoomLevel * 100)}%`;
    }
  }

  /**
   * NOTIFICACIÓN TOAST
   */
  let toastTimer = null;
  function showToast(title, msg) {
    if (!dom.toast) return;
    if (dom.toastTitle) dom.toastTitle.textContent = title;
    if (dom.toastMsg) dom.toastMsg.textContent = msg;

    dom.toast.classList.remove('hidden');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.add('hidden');
    }, 3800);
  }

  /**
   * ESCAPAR HTML
   */
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * ALTERNAR VISTA PREVIA EN VIVO (EXPANSIÓN DE FORMULARIO)
   */
  function togglePreview() {
    if (!dom.splitContainer) {
      dom.splitContainer = document.querySelector('.split-container');
    }
    if (!dom.splitContainer) return;

    const isCollapsed = dom.splitContainer.classList.toggle('preview-collapsed');
    if (dom.btnTogglePreview) {
      if (isCollapsed) {
        dom.btnTogglePreview.classList.remove('active');
        dom.btnTogglePreview.innerHTML = '<i data-lucide="eye-off"></i><span>Vista Previa</span>';
        dom.btnTogglePreview.title = 'Mostrar vista previa en vivo';
      } else {
        dom.btnTogglePreview.classList.add('active');
        dom.btnTogglePreview.innerHTML = '<i data-lucide="eye"></i><span>Vista Previa</span>';
        dom.btnTogglePreview.title = 'Ocultar vista previa en vivo';
      }
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  }

  /**
   * CONFIGURACIÓN DE LISTENERS
   */
  function setupEventListeners() {
    // Selector de docente
    if (dom.selectDocenteHub) {
      dom.selectDocenteHub.addEventListener('change', (e) => {
        switchDocente(e.target.value);
      });
    }

    // Volver al Hub
    if (dom.btnBackHub) {
      dom.btnBackHub.addEventListener('click', returnToHub);
    }

    // Alternar Vista Previa en Vivo
    if (dom.btnTogglePreview) {
      dom.btnTogglePreview.addEventListener('click', togglePreview);
    }

    // Botones de guardado
    if (dom.btnSaveMaster) {
      dom.btnSaveMaster.addEventListener('click', saveCurrentCourseMaster);
    }
    if (dom.btnSaveMasterBottom) {
      dom.btnSaveMasterBottom.addEventListener('click', saveCurrentCourseMaster);
    }

    // Restablecer plantilla
    if (dom.btnResetDefaults) {
      dom.btnResetDefaults.addEventListener('click', resetToDefaults);
    }

    // Descarga directa a PDF oficial A4 Landscape
    if (dom.btnDownloadPdf) {
      dom.btnDownloadPdf.addEventListener('click', downloadPdfDirect);
    }

    // Impresión oficial A4
    if (dom.btnPrintOfficial) {
      dom.btnPrintOfficial.addEventListener('click', printOfficialFormat);
    }

    // Atajo de teclado Ctrl + S para guardar rápidamente
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        if (state.currentCourse && !dom.viewEditor.classList.contains('hidden')) {
          e.preventDefault();
          saveCurrentCourseMaster();
        }
      }
    });

    // Acordeón de datos heredados
    if (dom.accHeaderHerencia) {
      dom.accHeaderHerencia.addEventListener('click', () => {
        const parentCard = dom.accHeaderHerencia.closest('.form-accordion');
        if (parentCard) {
          parentCard.classList.toggle('collapsed');
        }
      });
    }

    // Agregar capacidad técnica
    if (dom.btnAddCapacidadTecnica) {
      dom.btnAddCapacidadTecnica.addEventListener('click', () => {
        addNewCapacidad('tecnicas');
      });
    }

    // Agregar capacidad de empleabilidad
    if (dom.btnAddCapacidadEmpleabilidad) {
      dom.btnAddCapacidadEmpleabilidad.addEventListener('click', () => {
        addNewCapacidad('empleabilidad');
      });
    }

    // Inputs estáticos de Módulo y Empleabilidad
    if (dom.inpDenominacionModulo) {
      dom.inpDenominacionModulo.addEventListener('input', (e) => {
        state.currentFormData.denominacionModulo = e.target.value;
        updateLivePreview();
      });
    }

    if (dom.inpUnidadCompetencia) {
      dom.inpUnidadCompetencia.addEventListener('input', (e) => {
        state.currentFormData.unidadCompetencia = e.target.value;
        updateLivePreview();
      });
    }

    if (dom.inpEmpleabilidadDesc) {
      dom.inpEmpleabilidadDesc.addEventListener('input', (e) => {
        state.currentFormData.empleabilidadDesc = e.target.value;
        updateLivePreview();
      });
    }

    if (dom.inpCodigoCnof) {
      dom.inpCodigoCnof.addEventListener('input', (e) => {
        state.currentFormData.codigoCnof = e.target.value;
        updateLivePreview();
      });
    }

    // EFSRT CETPRO
    if (dom.inpEfsrtCetproAmbiente) {
      dom.inpEfsrtCetproAmbiente.addEventListener('input', (e) => {
        state.currentFormData.efsrtCetpro.ambiente = e.target.value;
        updateLivePreview();
      });
    }
    if (dom.inpEfsrtCetproCred) {
      dom.inpEfsrtCetproCred.addEventListener('input', (e) => {
        const cred = Number(e.target.value || 0);
        const horas = cred * 32;
        state.currentFormData.efsrtCetpro.creditos = cred;
        state.currentFormData.efsrtCetpro.horas = horas;
        if (dom.inpEfsrtCetproHoras) dom.inpEfsrtCetproHoras.value = horas;
        updateLivePreview();
      });
    }
    if (dom.inpEfsrtCetproEstrategia) {
      dom.inpEfsrtCetproEstrategia.addEventListener('input', (e) => {
        state.currentFormData.efsrtCetpro.estrategia = e.target.value;
        updateLivePreview();
      });
    }

    // EFSRT Laboral
    if (dom.inpEfsrtLabAmbiente) {
      dom.inpEfsrtLabAmbiente.addEventListener('input', (e) => {
        state.currentFormData.efsrtLaboral.ambiente = e.target.value;
        updateLivePreview();
      });
    }
    if (dom.inpEfsrtLabCred) {
      dom.inpEfsrtLabCred.addEventListener('input', (e) => {
        const cred = Number(e.target.value || 0);
        const horas = cred * 32;
        state.currentFormData.efsrtLaboral.creditos = cred;
        state.currentFormData.efsrtLaboral.horas = horas;
        if (dom.inpEfsrtLabHoras) dom.inpEfsrtLabHoras.value = horas;
        updateLivePreview();
      });
    }
    if (dom.inpEfsrtLabEstrategia) {
      dom.inpEfsrtLabEstrategia.addEventListener('input', (e) => {
        state.currentFormData.efsrtLaboral.estrategia = e.target.value;
        updateLivePreview();
      });
    }

    // Controles de Zoom
    if (dom.btnZoomOut) {
      dom.btnZoomOut.addEventListener('click', () => setZoom(state.zoomLevel - 0.1));
    }
    if (dom.btnZoomIn) {
      dom.btnZoomIn.addEventListener('click', () => setZoom(state.zoomLevel + 0.1));
    }
    if (dom.btnZoomReset) {
      dom.btnZoomReset.addEventListener('click', () => setZoom(1.0));
    }
  }

  // Ejecución al cargar DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Exposición global de utilidad
  window.openEditorForCourse = openCourseEditor;

})();
