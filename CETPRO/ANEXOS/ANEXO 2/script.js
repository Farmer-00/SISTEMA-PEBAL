/**
 * =========================================================================================
 * SISTEMA PEBAL 2026 - MÓDULO OFICIAL ANEXO N° 02: PROGRAMA DE FORMACIÓN CONTINUA
 * Archivo: script.js
 * Ubicación: CETPRO/ANEXOS/ANEXO 2/script.js
 * =========================================================================================
 * Lógica del Selector de Cursos, Editor Split-Screen reactivo y Generador de Vista Previa A4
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
      institucion: 'PEBAL LA INMACULADA',
      codigoModular: '643452',
      modalidad: 'Presencial',
      periodo: '2026-II',
      docenteNombre: 'Vilca Ayllon Gerson',
      denominacionPrograma: 'OFIMÁTICA',
      sectorEconomico: 'Servicios',
      familiaProductiva: 'Computación e Informática',
      actividadEconomica: 'Actividades de servicios de información',
      tipoPrograma: 'Programa de capacitación',
      creditosTotales: 6,
      horasTotales: 140,
      codigoCnof: '',
      uc1: 'Unidad de Competencia Nº 01 (UC1): Gestionar, procesar y presentar información institucional y empresarial mediante el uso eficiente de procesadores de texto, hojas de cálculo, gestores de bases de datos y presentaciones visuales interactivas.',
      indicadoresUc1: [
        'Elabora documentos administrativos y comerciales con estructura profesional aplicando estilos, formatos y tablas en el procesador de textos.',
        'Diseña presentaciones gráficas dinámicas y persuasivas integrando recursos multimediales acordes al público objetivo.',
        'Modela y estructura hojas de cálculo contables y presupuestarias mediante fórmulas, funciones y filtros de datos.',
        'Administra bases de datos operativas asegurando la coherencia, clasificación y consulta rápida de información comercial.',
        'Aplica normas de seguridad digital, gestión de archivos en la nube y ética en el tratamiento de datos corporativos.'
      ],
      uc2: 'Unidad de Competencia Nº 2 (UC 2): Comunicarse de manera asertiva y cooperativa en equipos multidisciplinarios, actuando con probidad, compromiso ambiental y liderazgo orientado al logro de objetivos comunes.',
      indicadoresUc2: [
        'Aplica técnicas de comunicación verbal y escrita clara, formal y respetuosa en las relaciones laborales y de atención al usuario.',
        'Participa activamente en tareas grupales cumpliendo los plazos establecidos y proponiendo alternativas viables de mejora.',
        'Aplica prácticas de ergonomía, uso responsable de la energía eléctrica y conservación del mobiliario tecnológico institucional.'
      ]
    }
  };

  // --- PLANTILLAS OFICIALES Y PREDETERMINADAS ---
  const DEFAULT_TEMPLATES = {
    // 1. Curso Microsoft Excel (Martes y Jueves) - Copia exacta del Excel oficial Anexo 2
    excel_mar_jue: {
      sectorEconomico: 'Servicios',
      familiaProductiva: 'Computación e Informática',
      actividadEconomica: 'Actividades de servicios de información',
      denominacionPrograma: 'Microsoft Excel',
      tipoPrograma: 'Programa de capacitación',
      creditosTotales: 9,
      horasTotales: 210,
      codigoCnof: '',
      uc1: 'Unidad de Competencia Nº 01 (UC1): Organizar y gestionar información empresarial mediante hojas de cálculo, aplicando funciones avanzadas, tablas dinámicas y herramientas de análisis de datos para optimizar la toma de decisiones en emprendimientos o negocios.',
      indicadoresUc1: [
        'Organiza el entorno de trabajo en Excel configurando hojas, celdas y formatos según las necesidades de registro de información del negocio.',
        'Aplica fórmulas y funciones matemáticas, estadísticas y lógicas para automatizar cálculos de costos, ventas y presupuestos.',
        'Gestiona bases de datos de clientes y productos utilizando herramientas de ordenamiento y filtrado de información.',
        'Elabora reportes dinámicos mediante el uso de tablas y gráficos dinámicos que permitan visualizar el estado financiero del emprendimiento.',
        'Utiliza herramientas de validación de datos para asegurar la integridad y precisión de la información ingresada en las plantillas.',
        'Automatiza tareas repetitivas mediante el uso de herramientas de productividad y funciones de búsqueda avanzada (BUSCARV).',
        'Verifica la calidad y seguridad de los archivos de Excel aplicando protección de hojas y libros para el resguardo de información sensible.'
      ],
      uc2: 'Unidad de Competencia Nº 2 (UC 2): Actuar de manera ética, responsable y proactiva en el entorno laboral y comercial, aplicando habilidades de comunicación efectiva y trabajo colaborativo para fortalecer la gestión del emprendimiento.',
      indicadoresUc2: [
        'Identifica principios éticos y normas de convivencia orientados a la responsabilidad en el manejo de información y honestidad en los negocios.',
        'Mantiene el orden y cuidado de los equipos tecnológicos del aula taller, cumpliendo con las normas de seguridad y salud en el trabajo durante el desarrollo de las actividades prácticas.',
        'Demuestra capacidad de resolución de problemas y adaptabilidad frente a nuevos retos tecnológicos en la gestión de su negocio.'
      ]
    },

    // 2. Curso OFIMÁTICA (Miércoles y Viernes)
    ofi_mie_vie: {
      sectorEconomico: 'Servicios',
      familiaProductiva: 'Computación e Informática',
      actividadEconomica: 'Actividades de servicios de información',
      denominacionPrograma: 'OFIMÁTICA',
      tipoPrograma: 'Programa de capacitación',
      creditosTotales: 7,
      horasTotales: 160,
      codigoCnof: '',
      uc1: 'Unidad de Competencia Nº 01 (UC1): Gestionar, procesar y presentar información institucional y empresarial mediante el uso eficiente de procesadores de texto, hojas de cálculo, gestores de bases de datos y presentaciones visuales interactivas.',
      indicadoresUc1: [
        'Elabora documentos administrativos y comerciales con estructura profesional aplicando estilos, formatos y tablas en el procesador de textos.',
        'Diseña presentaciones gráficas dinámicas y persuasivas integrando recursos multimediales acordes al público objetivo.',
        'Modela y estructura hojas de cálculo contables y presupuestarias mediante fórmulas, funciones y filtros de datos.',
        'Administra bases de datos operativas asegurando la coherencia, clasificación y consulta rápida de información comercial.',
        'Aplica normas de seguridad digital, gestión de archivos en la nube y ética en el tratamiento de datos corporativos.'
      ],
      uc2: 'Unidad de Competencia Nº 2 (UC 2): Comunicarse de manera asertiva y cooperativa en equipos multidisciplinarios, actuando con probidad, compromiso ambiental y liderazgo orientado al logro de objetivos comunes.',
      indicadoresUc2: [
        'Aplica técnicas de comunicación verbal y escrita clara, formal y respetuosa en las relaciones laborales y de atención al usuario.',
        'Participa activamente en tareas grupales cumpliendo los plazos establecidos y proponiendo alternativas viables de mejora.',
        'Aplica prácticas de ergonomía, uso responsable de la energía eléctrica y conservación del mobiliario tecnológico institucional.'
      ]
    },

    // 3. Curso OFIMÁTICA (Sábados)
    ofi_sab: {
      sectorEconomico: 'Servicios',
      familiaProductiva: 'Computación e Informática',
      actividadEconomica: 'Actividades de servicios de información',
      denominacionPrograma: 'OFIMÁTICA',
      tipoPrograma: 'Programa de capacitación',
      creditosTotales: 3,
      horasTotales: 64,
      codigoCnof: '',
      uc1: 'Unidad de Competencia Nº 01 (UC1): Aplicar herramientas informáticas y de productividad digital para la elaboración colaborativa de documentos técnicos y el procesamiento eficiente de información operativa.',
      indicadoresUc1: [
        'Produce informes y documentación comercial aplicando herramientas de productividad y corrección automatizada de textos.',
        'Organiza y depura registros de información utilizando funciones básicas y tablas tabulares en hojas electrónicas.',
        'Interactúa en entornos colaborativos digitales compartiendo recursos y carpetas en red con criterios de seguridad.'
      ],
      uc2: 'Unidad de Competencia Nº 2 (UC 2): Desenvolverse con ética, iniciativa y adaptabilidad ante los continuos cambios del mercado laboral y los requerimientos del sector de servicios.',
      indicadoresUc2: [
        'Demuestra compromiso y puntualidad en el cumplimiento de tareas técnicas y compromisos del equipo de trabajo.',
        'Aplica medidas preventivas de seguridad informática para proteger la confidencialidad de la información institucional.'
      ]
    }
  };

  // --- ELEMENTOS DEL DOM ---
  const dom = {
    // Vistas
    viewHub: document.getElementById('view-courses-hub'),
    viewEditor: document.getElementById('view-editor'),

    // Hub
    txtActiveDocenteName: document.getElementById('txt-active-docente-name'),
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
    splitContainer: document.getElementById('split-container'),
    accHeaderHerencia: document.getElementById('acc-header-herencia'),

    // Form Inputs
    inpInstitucion: document.getElementById('inp-institucion'),
    inpCodModular: document.getElementById('inp-cod-modular'),
    inpModalidad: document.getElementById('inp-modalidad'),
    inpPeriodo: document.getElementById('inp-periodo'),
    inpDocente: document.getElementById('inp-docente'),
    inpDenominacionProg: document.getElementById('inp-denominacion-prog'),
    inpSectorEconomico: document.getElementById('inp-sector-economico'),
    inpFamiliaProductiva: document.getElementById('inp-familia-productiva'),
    inpActividadEconomica: document.getElementById('inp-actividad-economica'),
    inpTipoPrograma: document.getElementById('inp-tipo-programa'),
    inpCreditosTotales: document.getElementById('inp-creditos-totales'),
    inpHorasTotales: document.getElementById('inp-horas-totales'),
    inpCodigoCnof: document.getElementById('inp-codigo-cnof'),
    inpUc1: document.getElementById('inp-uc1'),
    inpUc2: document.getElementById('inp-uc2'),
    listContainerUc1: document.getElementById('list-container-uc1'),
    listContainerUc2: document.getElementById('list-container-uc2'),
    btnAddIndicadorUc1: document.getElementById('btn-add-indicador-uc1'),
    btnAddIndicadorUc2: document.getElementById('btn-add-indicador-uc2'),

    // Vista Previa (Hoja A4)
    pvInstitucion: document.getElementById('pv-institucion'),
    pvCodModular: document.getElementById('pv-cod-modular'),
    pvModalidad: document.getElementById('pv-modalidad'),
    pvDenominacionProg: document.getElementById('pv-denominacion-prog'),
    pvSectorEconomico: document.getElementById('pv-sector-economico'),
    pvFamiliaProductiva: document.getElementById('pv-familia-productiva'),
    pvActividadEconomica: document.getElementById('pv-actividad-economica'),
    pvTipoPrograma: document.getElementById('pv-tipo-programa'),
    pvCreditosTotales: document.getElementById('pv-creditos-totales'),
    pvHorasTotales: document.getElementById('pv-horas-totales'),
    pvCodigoCnof: document.getElementById('pv-codigo-cnof'),
    tbodyPvUc1: document.getElementById('tbody-pv-uc1'),
    tbodyPvUc2: document.getElementById('tbody-pv-uc2'),

    // Zoom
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
   * INICIALIZACIÓN PRINCIPAL
   */
  function init() {
    initAuthAndDocente();
    setupEventListeners();
    renderCoursesHub();
    setZoom(0.85);
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Consulta en segundo plano para sincronizar cursos desde la nube si hay conexión
    if (window.PEBAL_CONECTOR && navigator.onLine) {
      setTimeout(syncAllCoursesFromCloud, 600);
    }
  }

  /**
   * IDENTIFICACIÓN DEL DOCENTE (PEBAL_AUTH o fallback al Profesor Gerson Vilca)
   */
  function initAuthAndDocente() {
    let authUser = null;
    if (window.PEBAL_CONECTOR && typeof window.PEBAL_CONECTOR.getSesionActiva === 'function') {
      authUser = window.PEBAL_CONECTOR.getSesionActiva();
    }
    if (!authUser && typeof window.PEBAL_AUTH !== 'undefined' && typeof window.PEBAL_AUTH.getUsuario === 'function') {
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
  }

  /**
   * Actualiza los textos con el docente activo
   */
  function updateDocenteDisplay() {
    const dName = state.activeDocente ? state.activeDocente.nombre : 'Vilca Ayllon Gerson';
    if (dom.txtActiveDocenteName) {
      dom.txtActiveDocenteName.textContent = `Docente: ${dName}`;
    }
    if (dom.hubWelcomeTitle) {
      dom.hubWelcomeTitle.textContent = `Cursos a Cargo: ${dName}`;
    }
    if (dom.inpDocente) {
      dom.inpDocente.value = dName;
    }
  }

  /**
   * Clave única de almacenamiento en LocalStorage para cada curso
   */
  function getStorageKey(cursoId) {
    return `pebal_anexo_master_${state.activeDocenteKey}_${cursoId}`;
  }

  /**
   * Lee el objeto maestro completo guardado de un curso en LocalStorage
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
   * Verifica si un curso ya tiene Anexo 2 completado y guardado
   */
  function getCourseSavedData(cursoId) {
    try {
      const data = getMasterData(cursoId);
      if (data && (data.uc1 || (data.indicadoresUc1 && data.indicadoresUc1.length > 0))) {
        return data;
      }
      return null;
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
          <p style="color: #64748b; font-size: 1rem; margin-bottom: 0.5rem;">No se encontraron cursos asignados para este docente en el catálogo oficial.</p>
          <small style="color: #94a3b8;">Seleccione otro docente en el menú superior o verifique el catálogo en docentes_data.js.</small>
        </div>
      `;
      if (dom.coursesCount) dom.coursesCount.textContent = '0';
      return;
    }

    if (dom.coursesCount) dom.coursesCount.textContent = courses.length.toString();

    courses.forEach(c => {
      const savedData = getCourseSavedData(c.id);
      const isCompleted = !!savedData;

      // Calcular créditos y horas a partir de UDs si existen
      let totalCreds = 0;
      let totalHoras = 0;
      if (Array.isArray(c.uds)) {
        c.uds.forEach(ud => {
          totalCreds += Number(ud.creditos || 0);
          totalHoras += Number(ud.horas || 0);
        });
      }

      // Si hay datos guardados o plantilla específica, usar los oficiales
      if (savedData) {
        totalCreds = savedData.creditosTotales || totalCreds;
        totalHoras = savedData.horasTotales || totalHoras;
      } else if (DEFAULT_TEMPLATES[c.id]) {
        totalCreds = DEFAULT_TEMPLATES[c.id].creditosTotales || totalCreds;
        totalHoras = DEFAULT_TEMPLATES[c.id].horasTotales || totalHoras;
      }

      const card = document.createElement('div');
      card.className = 'course-card';

      const statusBadgeHtml = isCompleted
        ? `<span class="status-badge completado"><i data-lucide="check-circle-2"></i> Completado</span>`
        : `<span class="status-badge pendiente"><i data-lucide="clock"></i> Pendiente</span>`;

      const lastSavedText = savedData && savedData.updatedAt
        ? `Guardado: ${new Date(savedData.updatedAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}`
        : 'Sin guardar aún';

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
              <span class="stat-label">Horas Totales</span>
            </div>
          </div>
        </div>

        <div class="card-bottom-actions">
          <span class="last-saved-hint">${lastSavedText}</span>
          <button type="button" class="btn-card-edit" data-course-id="${c.id}">
            <i data-lucide="edit-3"></i>
            <span>${isCompleted ? 'Editar Anexo 2' : 'Redactar Anexo 2'}</span>
          </button>
        </div>
      `;

      dom.coursesCardsContainer.appendChild(card);
    });

    // Delegación de eventos en botones de redactar/editar
    dom.coursesCardsContainer.querySelectorAll('.btn-card-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const courseId = btn.getAttribute('data-course-id');
        openCourseEditor(courseId);
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * ABRE EL EDITOR DIVIDIDO (SPLIT-SCREEN) PARA UN CURSO
   */
  function openCourseEditor(courseId) {
    let courses = [];
    if (typeof window.PEBAL_DOCENTES !== 'undefined') {
      courses = window.PEBAL_DOCENTES.getCoursesForDocente(state.activeDocenteKey);
    }
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    state.currentCourse = course;

    // Actualizar visualización del curso
    if (dom.lblActiveCourseName) {
      dom.lblActiveCourseName.textContent = `${course.name || course.label} (${course.schedule || 'Regular'})`;
    }

    // 1. Leer primero el localStorage para mostrar los datos de inmediato sin esperar la red (0 ms)
    loadCourseData(course);

    // Conmutar pantallas
    dom.viewHub.classList.add('hidden');
    dom.viewEditor.classList.remove('hidden');

    // Scroll arriba
    window.scrollTo(0, 0);

    // Forzar actualización de vista previa
    updateLivePreview();

    if (window.lucide) {
      window.lucide.createIcons();
    }

    // 2. En segundo plano (sin bloquear la pantalla), consultar Google Sheets
    checkAndSyncCourseFromCloud(course.id);
  }

  // Alias oficial para selector de cursos
  function selectCourse(courseId) {
    return openCourseEditor(courseId);
  }
  window.selectCourse = selectCourse;

  /**
   * RETORNA AL HUB DE CURSOS
   */
  function returnToHub() {
    dom.viewEditor.classList.add('hidden');
    dom.viewHub.classList.remove('hidden');
    renderCoursesHub();
    window.scrollTo(0, 0);
  }

  /**
   * CARGA DE DATOS PARA EL CURSO SELECCIONADO
   */
  function loadCourseData(course) {
    const saved = getCourseSavedData(course.id);
    const defaults = getCourseDefaults(course);

    const merged = saved ? Object.assign({}, defaults, saved) : defaults;

    state.currentFormData = merged;

    // Rellenar campos del formulario
    dom.inpInstitucion.value = merged.institucion || 'PEBAL LA INMACULADA';
    dom.inpCodModular.value = merged.codigoModular || '643452';
    dom.inpModalidad.value = merged.modalidad || 'Presencial';
    dom.inpPeriodo.value = merged.periodo || '2026-II';
    dom.inpDocente.value = state.activeDocente ? state.activeDocente.nombre : 'Vilca Ayllon Gerson';

    dom.inpDenominacionProg.value = merged.denominacionPrograma || course.name || 'Programa de Formación Continua';
    dom.inpSectorEconomico.value = merged.sectorEconomico || 'Servicios';
    dom.inpFamiliaProductiva.value = merged.familiaProductiva || (state.activeDocente ? state.activeDocente.especialidad : 'Computación e Informática');
    dom.inpActividadEconomica.value = merged.actividadEconomica || 'Actividades de servicios de información';
    dom.inpTipoPrograma.value = merged.tipoPrograma || 'Programa de capacitación';
    dom.inpCreditosTotales.value = merged.creditosTotales || 9;
    dom.inpHorasTotales.value = merged.horasTotales || 210;
    dom.inpCodigoCnof.value = merged.codigoCnof || '';

    dom.inpUc1.value = merged.uc1 || '';
    dom.inpUc2.value = merged.uc2 || '';

    renderDynamicIndicadoresList('uc1');
    renderDynamicIndicadoresList('uc2');
  }

  /**
   * GENERA VALORES PREDETERMINADOS PARA UN CURSO
   */
  function getCourseDefaults(course) {
    // Si tenemos una plantilla oficial fija (como Excel o las Ofimáticas de Gerson)
    if (DEFAULT_TEMPLATES[course.id]) {
      const t = DEFAULT_TEMPLATES[course.id];
      return {
        institucion: 'PEBAL LA INMACULADA',
        codigoModular: '643452',
        modalidad: 'Presencial',
        periodo: '2026-II',
        docenteNombre: state.activeDocente ? state.activeDocente.nombre : 'Vilca Ayllon Gerson',
        denominacionPrograma: t.denominacionPrograma || course.name,
        sectorEconomico: t.sectorEconomico,
        familiaProductiva: t.familiaProductiva,
        actividadEconomica: t.actividadEconomica,
        tipoPrograma: t.tipoPrograma,
        creditosTotales: t.creditosTotales,
        horasTotales: t.horasTotales,
        codigoCnof: t.codigoCnof || '',
        uc1: t.uc1,
        indicadoresUc1: [...t.indicadoresUc1],
        uc2: t.uc2,
        indicadoresUc2: [...t.indicadoresUc2]
      };
    }

    // Cálculo dinámico para otros docentes/cursos basado en sus UDs
    let creds = 0;
    let horas = 0;
    const dynamicIndicadores = [];

    if (Array.isArray(course.uds)) {
      course.uds.forEach((ud, idx) => {
        creds += Number(ud.creditos || 0);
        horas += Number(ud.horas || 0);
        dynamicIndicadores.push(`Aplica y domina las operaciones técnicas correspondientes a ${ud.nombre} respetando los estándares de calidad y seguridad industrial.`);
      });
    }

    if (dynamicIndicadores.length === 0) {
      dynamicIndicadores.push('Ejecuta las operaciones y procesos técnicos del programa de acuerdo a especificaciones del sector productivo.');
      dynamicIndicadores.push('Supervisa y verifica la calidad del servicio u obra realizada cumpliendo con normas técnicas vigentes.');
    }

    const especialidad = (state.activeDocente && state.activeDocente.especialidad) ? state.activeDocente.especialidad : 'Servicios Técnicos';

    return {
      institucion: 'PEBAL LA INMACULADA',
      codigoModular: '643452',
      modalidad: 'Presencial',
      periodo: '2026-II',
      docenteNombre: state.activeDocente ? state.activeDocente.nombre : 'Vilca Ayllon Gerson',
      denominacionPrograma: course.name || course.label,
      sectorEconomico: 'Servicios',
      familiaProductiva: especialidad,
      actividadEconomica: `Actividades formativas en ${especialidad.toLowerCase()}`,
      tipoPrograma: 'Programa de capacitación',
      creditosTotales: creds > 0 ? creds : 8,
      horasTotales: horas > 0 ? horas : 180,
      codigoCnof: '',
      uc1: `Unidad de Competencia Nº 01 (UC1): Ejecutar y supervisar los procesos productivos y de servicio propios del área de ${course.name || especialidad}, aplicando metodologías técnicas actualizadas y normas de seguridad en el trabajo.`,
      indicadoresUc1: dynamicIndicadores,
      uc2: 'Unidad de Competencia Nº 2 (UC 2): Actuar de manera ética, responsable y proactiva en el entorno laboral y comercial, aplicando habilidades de comunicación asertiva, resolución de problemas y trabajo colaborativo.',
      indicadoresUc2: [
        'Aplica principios éticos, honestidad y respeto en las relaciones interpersonales y comerciales.',
        'Mantiene el cuidado riguroso de los recursos, equipos y materiales garantizando condiciones óptimas y sostenibles.',
        'Demuestra iniciativa y resiliencia ante contingencias técnicas fortaleciendo la calidad de su labor.'
      ]
    };
  }

  /**
   * RENDERIZA LA LISTA DINÁMICA DE INDICADORES EN EL FORMULARIO
   */
  function renderDynamicIndicadoresList(type) {
    const isUc1 = type === 'uc1';
    const container = isUc1 ? dom.listContainerUc1 : dom.listContainerUc2;
    const items = isUc1 ? state.currentFormData.indicadoresUc1 : state.currentFormData.indicadoresUc2;

    if (!container) return;
    container.innerHTML = '';

    if (items.length === 0) {
      container.innerHTML = `
        <div style="padding: 0.75rem; text-align: center; color: #94a3b8; font-size: 0.78rem; font-style: italic;">
          No hay indicadores agregados. Haga clic en "+ Agregar Indicador".
        </div>
      `;
      return;
    }

    items.forEach((text, idx) => {
      const row = document.createElement('div');
      row.className = 'dynamic-item-row';
      row.innerHTML = `
        <div class="item-index-badge">${idx + 1}</div>
        <textarea class="item-textarea" rows="2" data-type="${type}" data-index="${idx}" placeholder="Describa el indicador de logro ${idx + 1}...">${escapeHtml(text)}</textarea>
        <button type="button" class="btn-del-item" data-type="${type}" data-index="${idx}" title="Eliminar indicador ${idx + 1}">
          <i data-lucide="trash-2"></i>
        </button>
      `;
      container.appendChild(row);
    });

    // Asignar eventos a los textareas dinámicos
    container.querySelectorAll('.item-textarea').forEach(textarea => {
      textarea.addEventListener('input', (e) => {
        const i = parseInt(textarea.getAttribute('data-index'), 10);
        if (isUc1) {
          state.currentFormData.indicadoresUc1[i] = textarea.value;
        } else {
          state.currentFormData.indicadoresUc2[i] = textarea.value;
        }
        updateLivePreview();
      });
    });

    // Asignar eventos a los botones de eliminar
    container.querySelectorAll('.btn-del-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const i = parseInt(btn.getAttribute('data-index'), 10);
        if (isUc1) {
          state.currentFormData.indicadoresUc1.splice(i, 1);
        } else {
          state.currentFormData.indicadoresUc2.splice(i, 1);
        }
        renderDynamicIndicadoresList(type);
        updateLivePreview();
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * AGREGA UN NUEVO INDICADOR A LA LISTA
   */
  function addNewIndicador(type) {
    const isUc1 = type === 'uc1';
    if (isUc1) {
      state.currentFormData.indicadoresUc1.push('');
    } else {
      state.currentFormData.indicadoresUc2.push('');
    }
    renderDynamicIndicadoresList(type);
    updateLivePreview();

    // Focalizar en el nuevo elemento
    const container = isUc1 ? dom.listContainerUc1 : dom.listContainerUc2;
    const textareas = container.querySelectorAll('.item-textarea');
    if (textareas.length > 0) {
      textareas[textareas.length - 1].focus();
    }
  }

  /**
   * ACTUALIZACIÓN REACTIVA DE LA VISTA PREVIA (HOJA A4 WYSIWYG)
   */
  function updateLivePreview() {
    // Sincronizar estado con los inputs del formulario
    state.currentFormData.institucion = dom.inpInstitucion.value || 'PEBAL LA INMACULADA';
    state.currentFormData.codigoModular = dom.inpCodModular.value || '643452';
    state.currentFormData.modalidad = dom.inpModalidad.value || 'Presencial';
    state.currentFormData.periodo = dom.inpPeriodo.value || '2026-II';
    state.currentFormData.denominacionPrograma = dom.inpDenominacionProg.value || '';
    state.currentFormData.sectorEconomico = dom.inpSectorEconomico.value || '';
    state.currentFormData.familiaProductiva = dom.inpFamiliaProductiva.value || '';
    state.currentFormData.actividadEconomica = dom.inpActividadEconomica.value || '';
    state.currentFormData.tipoPrograma = dom.inpTipoPrograma.value || '';
    state.currentFormData.creditosTotales = dom.inpCreditosTotales.value || '';
    state.currentFormData.horasTotales = dom.inpHorasTotales.value || '';
    state.currentFormData.codigoCnof = dom.inpCodigoCnof.value || '';
    state.currentFormData.uc1 = dom.inpUc1.value || '';
    state.currentFormData.uc2 = dom.inpUc2.value || '';

    // Actualizar celdas de la Tabla 1 (Datos Institucionales)
    dom.pvInstitucion.textContent = state.currentFormData.institucion;
    dom.pvCodModular.textContent = state.currentFormData.codigoModular;
    dom.pvModalidad.textContent = state.currentFormData.modalidad;
    dom.pvDenominacionProg.textContent = state.currentFormData.denominacionPrograma;
    dom.pvSectorEconomico.textContent = state.currentFormData.sectorEconomico;
    dom.pvFamiliaProductiva.textContent = state.currentFormData.familiaProductiva;
    dom.pvActividadEconomica.textContent = state.currentFormData.actividadEconomica;
    dom.pvTipoPrograma.textContent = state.currentFormData.tipoPrograma;
    dom.pvCreditosTotales.textContent = state.currentFormData.creditosTotales;
    dom.pvHorasTotales.textContent = state.currentFormData.horasTotales;
    dom.pvCodigoCnof.textContent = state.currentFormData.codigoCnof;

    // Actualizar Tabla 2: Competencias Específicas (UC1)
    renderTableCompetencia(dom.tbodyPvUc1, state.currentFormData.uc1, state.currentFormData.indicadoresUc1, 'UC1');

    // Actualizar Tabla 3: Competencias de Empleabilidad (UC2)
    renderTableCompetencia(dom.tbodyPvUc2, state.currentFormData.uc2, state.currentFormData.indicadoresUc2, 'UC2');
  }

  /**
   * Renderiza el cuerpo de una tabla de competencia con celdas combinadas (rowspan)
   */
  function renderTableCompetencia(tbody, ucText, indicadores, code) {
    if (!tbody) return;
    tbody.innerHTML = '';

    const validIndicadores = (indicadores && indicadores.length > 0)
      ? indicadores
      : ['(Sin indicadores definidos)'];

    const totalRows = validIndicadores.length;

    validIndicadores.forEach((indText, index) => {
      const tr = document.createElement('tr');

      // En la primera fila se inserta la celda combinada de la Unidad de Competencia
      if (index === 0) {
        const tdUc = document.createElement('td');
        tdUc.className = 'cell-competencia-content';
        tdUc.rowSpan = totalRows;
        tdUc.innerHTML = escapeHtml(ucText || `Unidad de Competencia N° 01 (${code}): (Pendiente de redacción)`).replace(/\n/g, '<br>');
        tr.appendChild(tdUc);
      }

      // Celda del indicador individual
      const tdInd = document.createElement('td');
      tdInd.className = 'cell-indicador-content';
      tdInd.textContent = indText || '(Indicador en blanco)';
      tr.appendChild(tdInd);

      tbody.appendChild(tr);
    });
  }

  /**
   * GUARDADO DE INFORMACIÓN EN LOCALSTORAGE Y GOOGLE SHEETS
   */
  async function saveCurrentCourseMaster() {
    if (!state.currentCourse) return;

    // Asegurar sincronización previa
    updateLivePreview();

    // Leer el objeto maestro existente para preservar anexo3, anexo4 y otros metadatos
    const storageKey = getStorageKey(state.currentCourse.id);
    let master = getMasterData(state.currentCourse.id) || {};

    // Combinar la información de Anexo 2 sobre el objeto maestro sin borrar anexo3 o anexo4
    const dataToSave = Object.assign(master, state.currentFormData, {
      docenteKey: state.activeDocenteKey,
      cursoId: state.currentCourse.id,
      updatedAt: new Date().toISOString()
    });

    // 1. Mantener guardado inmediato en localStorage (0 ms)
    try {
      localStorage.setItem(storageKey, JSON.stringify(dataToSave));

      // Actualizar tarjeta en memoria / Hub
      renderCoursesHub();
    } catch (e) {
      console.error('Error al guardar en localStorage:', e);
      alert('Ocurrió un error al guardar los datos en el navegador.');
      return;
    }

    // 2. Si hay internet y window.PEBAL_CONECTOR está activo, guardar en la nube
    const docenteKey = state.activeDocenteKey;
    const cursoId = state.currentCourse.id;

    if (window.PEBAL_CONECTOR && typeof window.PEBAL_CONECTOR.guardarCurriculaAnexos === 'function') {
      try {
        const res = await window.PEBAL_CONECTOR.guardarCurriculaAnexos(docenteKey, cursoId, dataToSave);
        if (res && res.status === 'offline') {
          showToast('Guardado Local', '☁️ Guardado localmente. Se sincronizará con Google Sheets al conectar.');
        } else {
          showToast('Guardado Exitoso', '☁️ Guardado en el equipo y sincronizado con Google Sheets.');
        }
      } catch (err) {
        console.warn('Aviso de guardado con Google Sheets:', err);
        showToast('Guardado Local', '☁️ Guardado en el equipo. Sincronización pendiente con la nube.');
      }
    } else {
      showToast('Guardado Exitoso', '☁️ Guardado en el equipo y sincronizado con Google Sheets.');
    }
  }

  // Alias oficial para la función de guardado
  const saveCurrentCourseData = saveCurrentCourseMaster;

  /**
   * VERIFICACIÓN Y SINCRONIZACIÓN EN SEGUNDO PLANO (NUBE GOOGLE SHEETS)
   */
  async function checkAndSyncCourseFromCloud(cursoId) {
    if (!window.PEBAL_CONECTOR || typeof window.PEBAL_CONECTOR.getCurriculaAnexos !== 'function' || !navigator.onLine) {
      return null;
    }

    try {
      const docenteKey = state.activeDocenteKey;
      const cloudData = await window.PEBAL_CONECTOR.getCurriculaAnexos(docenteKey, cursoId);
      if (!cloudData) return null;

      // Validar si contiene datos válidos del Anexo 2
      const hasContent = !!(
        cloudData.uc1 || 
        (Array.isArray(cloudData.indicadoresUc1) && cloudData.indicadoresUc1.length > 0) || 
        cloudData.denominacionPrograma ||
        cloudData.horasTotales
      );
      if (!hasContent) return null;

      const storageKey = getStorageKey(cursoId);
      const localData = getCourseSavedData(cursoId);
      let localMaster = getMasterData(cursoId) || {};

      const cloudTime = new Date(cloudData.updatedAt || cloudData.timestamp || 0).getTime();
      const localTime = localData ? new Date(localData.updatedAt || localData.timestamp || 0).getTime() : 0;

      // Si la máquina actual estaba vacía O la nube contiene datos más recientes
      const isLocalEmpty = !localData;
      const isCloudNewer = cloudTime > localTime;

      if (isLocalEmpty || isCloudNewer) {
        // Preservar ramas existentes como anexo3 o anexo4 si la nube solo trajo datos curriculares
        const mergedFromCloud = Object.assign({}, localMaster, cloudData);
        localStorage.setItem(storageKey, JSON.stringify(mergedFromCloud));
        console.log(`☁️ Anexo 2: Curso "${cursoId}" actualizado desde la nube.`);

        // Si el usuario tiene abierto este curso actualmente, recargar formulario y refrescar vista previa
        if (state.currentCourse && state.currentCourse.id === cursoId) {
          loadCourseData(state.currentCourse);
          updateLivePreview();
          showToast('Sincronización en la Nube', '☁️ Datos curriculares actualizados desde la nube.');
        }

        renderCoursesHub();
        return mergedFromCloud;
      }
    } catch (err) {
      console.warn('Aviso: Verificación en segundo plano omitida:', err.message);
    }
    return null;
  }

  /**
   * Sincroniza en segundo plano todos los cursos del docente al iniciar
   */
  async function syncAllCoursesFromCloud() {
    if (!window.PEBAL_CONECTOR || typeof window.PEBAL_CONECTOR.getCurriculaAnexos !== 'function' || !navigator.onLine) return;
    let courses = [];
    if (typeof window.PEBAL_DOCENTES !== 'undefined') {
      courses = window.PEBAL_DOCENTES.getCoursesForDocente(state.activeDocenteKey);
    }
    if (!Array.isArray(courses)) return;

    for (let i = 0; i < courses.length; i++) {
      const c = courses[i];
      setTimeout(() => {
        checkAndSyncCourseFromCloud(c.id);
      }, i * 350);
    }
  }

  /**
   * RESTABLECE A LOS VALORES SUGERIDOS / OFICIALES
   */
  function resetToDefaults() {
    if (!state.currentCourse) return;
    const confirmReset = confirm('¿Desea restablecer todos los campos de este curso a los valores curriculares predeterminados oficiales?');
    if (!confirmReset) return;

    const defaults = getCourseDefaults(state.currentCourse);
    state.currentFormData = defaults;

    dom.inpDenominacionProg.value = defaults.denominacionPrograma;
    dom.inpSectorEconomico.value = defaults.sectorEconomico;
    dom.inpFamiliaProductiva.value = defaults.familiaProductiva;
    dom.inpActividadEconomica.value = defaults.actividadEconomica;
    dom.inpTipoPrograma.value = defaults.tipoPrograma;
    dom.inpCreditosTotales.value = defaults.creditosTotales;
    dom.inpHorasTotales.value = defaults.horasTotales;
    dom.inpCodigoCnof.value = defaults.codigoCnof;
    dom.inpUc1.value = defaults.uc1;
    dom.inpUc2.value = defaults.uc2;

    renderDynamicIndicadoresList('uc1');
    renderDynamicIndicadoresList('uc2');
    updateLivePreview();

    showToast('Valores Restablecidos', 'Se han cargado los valores sugeridos oficiales.');
  }

  /**
   * DESCARGA DIRECTA DE ARCHIVO PDF OFICIAL A4 (UNA SOLA PÁGINA EXACTA)
   */
  async function downloadPdfDirect() {
    const sheet = document.getElementById('a4-sheet-content');
    if (!sheet) return;

    const btn = dom.btnDownloadPdf;
    let originalBtnHtml = '';
    if (btn) {
      originalBtnHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> <span>Generando PDF...</span>';
      if (window.lucide) window.lucide.createIcons();
    }

    showToast('Generando PDF', 'Preparando documento oficial A4 de una sola página...');

    const docKey = state.activeDocente ? (state.activeDocente.key || 'DOCENTE') : 'DOCENTE';
    const rawName = state.currentFormData.denominacionPrograma || (state.currentCourse ? state.currentCourse.name : 'ANEXO_2');
    const safeProgName = rawName.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 30);

    // Salvar estado visual previo de zoom y sombra
    const wrapper = dom.a4Wrapper;
    const prevTransform = wrapper ? wrapper.style.transform : '';
    const prevShadow = sheet.style.boxShadow;

    try {
      // 1. Quitar transformaciones visuales y sombras temporales
      if (wrapper) wrapper.style.transform = 'none';
      sheet.classList.add('exporting-pdf');
      sheet.style.boxShadow = 'none';

      // 2. Comprobar disponibilidad de librerías (html2canvas y jsPDF)
      const hasHtml2canvas = typeof html2canvas !== 'undefined';
      const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) ? window.jspdf.jsPDF : window.jsPDF;

      if (!hasHtml2canvas || !jsPDFClass) {
        console.warn('Librerías html2canvas o jsPDF no disponibles, recurriendo a impresión nativa.');
        printOfficialFormat();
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

      // 4. Crear documento PDF en orientación vertical A4
      const pdf = new jsPDFClass({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

      // Dimensiones exactas de hoja A4: 210mm ancho x 297mm alto
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      // Inserción directa en una única carátula A4 exacta (sin jamás llamar addPage())
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

      // 5. Descargar archivo
      pdf.save(`ANEXO_02_${safeProgName}_${docKey}.pdf`);
      showToast('Descarga Completa', 'El PDF oficial A4 (1 página) se descargó correctamente.');
    } catch (err) {
      console.error('Error generando PDF directo:', err);
      showToast('Aviso', 'Abriendo ventana de impresión oficial...');
      printOfficialFormat();
    } finally {
      // Restaurar estado visual previo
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
   * IMPRESIÓN Y EXPORTACIÓN A PDF OFICIAL
   */
  function printOfficialFormat() {
    // Asegurar que la vista previa esté al 100% para nitidez en impresión
    setZoom(1.0);
    window.print();
  }

  /**
   * GESTIÓN DE ZOOM DE VISTA PREVIA
   */
  function setZoom(level) {
    state.zoomLevel = Math.max(0.5, Math.min(1.6, level));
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
   * ESCAPAR HTML PARA SEGURIDAD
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
   * CONFIGURACIÓN DE LISTENERS DE EVENTOS
   */
  function setupEventListeners() {
    // Botón volver a cursos
    if (dom.btnBackHub) {
      dom.btnBackHub.addEventListener('click', returnToHub);
    }

    // Botón activar/desactivar vista previa (Modo redacción enfocado vs Pantalla dividida)
    if (dom.btnTogglePreview && dom.splitContainer) {
      dom.btnTogglePreview.addEventListener('click', () => {
        const isCollapsed = dom.splitContainer.classList.toggle('preview-collapsed');
        dom.btnTogglePreview.classList.toggle('active', !isCollapsed);

        const icon = dom.btnTogglePreview.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', isCollapsed ? 'eye-off' : 'eye');
          if (window.lucide) window.lucide.createIcons();
        }

        if (isCollapsed) {
          showToast('Modo Redacción', 'Vista previa oculta. Formulario ampliado al centro.');
        } else {
          showToast('Vista Previa', 'Vista previa oficial A4 activada.');
        }
      });
    }

    // Acordeón Bloque 1 (Datos Institucionales y Curriculares Heredados)
    if (dom.accHeaderHerencia) {
      dom.accHeaderHerencia.addEventListener('click', () => {
        const accCard = dom.accHeaderHerencia.closest('.form-accordion');
        if (accCard) {
          accCard.classList.toggle('collapsed');
        }
      });
    }

    // Botones de guardado
    if (dom.btnSaveMaster) {
      dom.btnSaveMaster.addEventListener('click', saveCurrentCourseMaster);
    }
    if (dom.btnSaveMasterBottom) {
      dom.btnSaveMasterBottom.addEventListener('click', saveCurrentCourseMaster);
    }

    // Botón de restablecimiento
    if (dom.btnResetDefaults) {
      dom.btnResetDefaults.addEventListener('click', resetToDefaults);
    }

    // Botón de descarga directa de PDF
    if (dom.btnDownloadPdf) {
      dom.btnDownloadPdf.addEventListener('click', downloadPdfDirect);
    }

    // Botón de impresión
    if (dom.btnPrintOfficial) {
      dom.btnPrintOfficial.addEventListener('click', printOfficialFormat);
    }

    // Botones para agregar indicadores
    if (dom.btnAddIndicadorUc1) {
      dom.btnAddIndicadorUc1.addEventListener('click', () => addNewIndicador('uc1'));
    }
    if (dom.btnAddIndicadorUc2) {
      dom.btnAddIndicadorUc2.addEventListener('click', () => addNewIndicador('uc2'));
    }

    // Reactividad en inputs estándar del formulario
    const liveInputs = [
      dom.inpInstitucion,
      dom.inpCodModular,
      dom.inpModalidad,
      dom.inpPeriodo,
      dom.inpDenominacionProg,
      dom.inpSectorEconomico,
      dom.inpFamiliaProductiva,
      dom.inpActividadEconomica,
      dom.inpTipoPrograma,
      dom.inpCreditosTotales,
      dom.inpHorasTotales,
      dom.inpCodigoCnof,
      dom.inpUc1,
      dom.inpUc2
    ];

    liveInputs.forEach(input => {
      if (input) {
        input.addEventListener('input', updateLivePreview);
        input.addEventListener('change', updateLivePreview);
      }
    });

    // Controles de zoom
    if (dom.btnZoomIn) {
      dom.btnZoomIn.addEventListener('click', () => setZoom(state.zoomLevel + 0.1));
    }
    if (dom.btnZoomOut) {
      dom.btnZoomOut.addEventListener('click', () => setZoom(state.zoomLevel - 0.1));
    }
    if (dom.btnZoomReset) {
      dom.btnZoomReset.addEventListener('click', () => setZoom(1.0));
    }

    // Atajo de teclado: Ctrl + S para guardar
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        if (!dom.viewEditor.classList.contains('hidden')) {
          e.preventDefault();
          saveCurrentCourseMaster();
        }
      }
    });
  }

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
