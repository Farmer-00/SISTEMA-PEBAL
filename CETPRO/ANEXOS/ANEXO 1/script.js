document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // ==========================================================================
    // 1. DATA INITIALIZATION & STATE
    // ==========================================================================
    const STORAGE_KEY = 'pebal_anexo1_courses_v5';
    const STORAGE_VER_KEY = 'pebal_anexo1_data_version_v5';

    // Catálogo Oficial de los 16 Docentes de CETPRO PEBAL La Inmaculada (2026-II)
    const DOCENTES_CATALOGO = [
        { key: 'GERSON', nombre: 'VILCA AYLLON GERSON', aliases: ['GERSON', 'VILCA'], especialidad: 'Computación e Informática' },
        { key: 'CECILIA', nombre: 'ALVARADO GARCIA CECILIA MILAGROS', aliases: ['CECILIA', 'ALVARADO'], especialidad: 'Panadería' },
        { key: 'MARIBEL', nombre: 'ANAMPA PILLACCA MARIBEL', aliases: ['MARIBEL', 'ANAMPA'], especialidad: 'Pastelería' },
        { key: 'JENNY', nombre: 'AYALA SANGINEZ JENNY MERCEDES', aliases: ['JENNY', 'AYALA'], especialidad: 'Peluquería y Barbería' },
        { key: 'AXELL', nombre: 'CELIZ PILCO AXELL ANGEL', aliases: ['AXELL', 'CELIZ'], especialidad: 'Cocina y Cuidado' },
        { key: 'OLGA', nombre: 'CORDOVA CASTRO OLGA LIDIA', aliases: ['OLGA', 'CORDOVA'], especialidad: 'Costura y Acabados' },
        { key: 'JAVIER', nombre: 'FERNANDEZ ANDRADE JAVIER MARTIN', aliases: ['JAVIER', 'FERNANDEZ'], especialidad: 'Mecánica Automotriz y Motos' },
        { key: 'ANA MARIA', nombre: 'HUACHUÑAHOUILLO MARQUINA ANA MARIA', aliases: ['ANA MARIA', 'HUACHUÑA', 'HUACHU'], especialidad: 'Confección y Eventos' },
        { key: 'IRINA', nombre: 'LAURENTE INGA IRINA RITA', aliases: ['IRINA', 'LAURENTE'], especialidad: 'Corte y Ensamblaje' },
        { key: 'MARLENE', nombre: 'LEVANO CAMPOS MARLENE DELIA', aliases: ['MARLENE', 'LEVANO'], especialidad: 'Estética y Barbería' },
        { key: 'RUDY', nombre: 'LUJAN URPI RUDY', aliases: ['RUDY', 'LUJAN'], especialidad: 'Ofimática y Computación' },
        { key: 'BENJAMIN', nombre: 'MERCADO HUANUCO BENJAMÍN JORDÁN', aliases: ['BENJAMIN', 'MERCADO'], especialidad: 'Producción Audiovisual' },
        { key: 'MICHAELA', nombre: 'MONTAÑEZ HUARI MICHAELA', aliases: ['MICHAELA', 'MONTAÑEZ', 'MONTANEZ'], especialidad: 'Cosmetología y Manicure' },
        { key: 'ANGELO', nombre: 'MONTES BERNAL ANGELO ANDRE', aliases: ['ANGELO', 'MONTES'], especialidad: 'Cajero y Administración' },
        { key: 'WALTER', nombre: 'SEGURA SANTISTEBAN WALTER SANTOS', aliases: ['WALTER', 'SEGURA'], especialidad: 'Electricidad' },
        { key: 'FLOR', nombre: 'ZUÑIGA SEGOVIA FLOR DE MARIA', aliases: ['FLOR', 'ZUÑIGA', 'ZUNIGA'], especialidad: 'Contabilidad' }
    ];

    const normalizarTexto = (str) => {
        return String(str || '').toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    };

    const findDocente = (str) => {
        if (!str) return null;
        const s = normalizarTexto(str);
        for (const d of DOCENTES_CATALOGO) {
            const docNorm = normalizarTexto(d.nombre);
            const keyNorm = normalizarTexto(d.key);
            if (s.includes(keyNorm) || s.includes(docNorm)) return d;
            for (const a of d.aliases) {
                if (s.includes(normalizarTexto(a))) return d;
            }
        }
        return null;
    };

    const detectarUsuarioActivo = () => {
        let user = null;
        try {
            if (window.PEBAL_AUTH && typeof window.PEBAL_AUTH.getUsuario === 'function') {
                user = window.PEBAL_AUTH.getUsuario();
            }
            if (!user) {
                const raw = sessionStorage.getItem('pebal_usuario') || localStorage.getItem('pebal_usuario');
                if (raw) user = JSON.parse(raw);
            }
        } catch (e) {
            console.warn('Error leyendo usuario:', e);
        }
        return user;
    };

    // Sincronización completa con el padrón institucional oficial (alumnos_data.js o Google Sheets)
    const syncFromInstitutionalPadron = (courses, customPadron = null) => {
        try {
            const padron = (customPadron && Array.isArray(customPadron))
                ? customPadron
                : ((window.ALUMNOS_CATALOGO && Array.isArray(window.ALUMNOS_CATALOGO))
                    ? window.ALUMNOS_CATALOGO
                    : ((window.PEBAL_ALUMNOS && typeof window.PEBAL_ALUMNOS.getAllAlumnos === 'function')
                        ? window.PEBAL_ALUMNOS.getAllAlumnos()
                        : ((typeof INITIAL_STUDENTS !== 'undefined' && Array.isArray(INITIAL_STUDENTS))
                            ? INITIAL_STUDENTS
                            : ((window.INITIAL_STUDENTS && Array.isArray(window.INITIAL_STUDENTS)) ? window.INITIAL_STUDENTS : null))));

            if (!padron || padron.length === 0) return courses;

            // 1. Sincronizar alumnos de GERSON respetando las correcciones oficiales
            const gersonStudents = padron.filter(s => {
                const doc = String(s.docente || s.DOCENTE || s.docenteKey || s.docenteNombre || '').toUpperCase();
                return doc.includes('GERSON') || doc.includes('VILCA');
            });

            if (gersonStudents.length > 0) {
                const excelAlumnos = [];
                const ofimMiviAlumnos = [];
                const ofimSabAlumnos = [];

                gersonStudents.forEach(st => {
                    const rawCurso = String(st.cursoId || st.cursoNombre || st.curso || st.CURSO_PROGRAMA || '').toUpperCase();
                    const fullName = String(st.apellidosNombres || st.APELLIDOS_NOMBRES || `${st.apellidos || ''} ${st.nombres || ''}`).trim();
                    let dni = String(st.dni || st.DNI_ESTUDIANTE || '').trim();
                    const tipoDoc = String(st.tipoDoc || (dni.length > 8 ? 'C.E.' : 'DNI')).trim();
                    if (!fullName) return;

                    // Regla especial oficial: Jenny Morocco cursa Ofimática Miércoles y Viernes
                    if (fullName.includes('MOROCCO') && fullName.includes('JENNY')) {
                        ofimMiviAlumnos.push({ name: fullName, dni: dni || '43500151', tipoDoc: tipoDoc, selected: true });
                        return;
                    }

                    if (rawCurso.includes('SAB') || rawCurso.includes('SÁB') || rawCurso.includes('OFI_SAB')) {
                        if (fullName.includes('CASTELLARES') && !dni) dni = '47812903';
                        ofimSabAlumnos.push({ name: fullName, dni: dni, tipoDoc: tipoDoc, selected: true });
                    } else if (rawCurso.includes('MI') || rawCurso.includes('VI') || rawCurso.includes('MIER') || rawCurso.includes('OFI_MIE_VIE')) {
                        ofimMiviAlumnos.push({ name: fullName, dni: dni, tipoDoc: tipoDoc, selected: true });
                    } else if (rawCurso.includes('EXCEL')) {
                        excelAlumnos.push({ name: fullName, dni: dni, tipoDoc: tipoDoc, selected: true });
                    }
                });

                courses.forEach(c => {
                    if (c.codigo === 'EXCEL' && excelAlumnos.length > 0) {
                        c.alumnos = excelAlumnos;
                    } else if (c.codigo === 'OFIMATICA-MI-VI' && ofimMiviAlumnos.length > 0) {
                        c.alumnos = ofimMiviAlumnos;
                    } else if (c.codigo === 'OFIMATICA-SAB' && ofimSabAlumnos.length > 0) {
                        c.alumnos = ofimSabAlumnos;
                    }
                });
            }

            // 2. Sincronizar cursos y alumnos para los demás 15 docentes del CETPRO
            const cursosMap = {};
            padron.forEach(st => {
                const docFound = findDocente(st.docenteKey || st.docenteNombre || st.docente || st.DOCENTE);
                if (!docFound || docFound.key === 'GERSON') return;

                const rawCurso = String(st.cursoNombre || st.curso || st.CURSO_PROGRAMA || 'CURSO GENERAL').trim().toUpperCase();
                const courseIdFromData = st.cursoId ? String(st.cursoId).trim() : null;
                const keyCurso = courseIdFromData || `${docFound.key}_${rawCurso}`;

                if (!cursosMap[keyCurso]) {
                    cursosMap[keyCurso] = {
                        docente: docFound,
                        curso: rawCurso,
                        cursoId: courseIdFromData,
                        alumnos: []
                    };
                }

                const fullName = String(st.apellidosNombres || st.APELLIDOS_NOMBRES || `${st.apellidos || ''} ${st.nombres || ''}`).trim();
                const dni = String(st.dni || st.DNI_ESTUDIANTE || '').trim();
                const tipoDoc = String(st.tipoDoc || (dni.length > 8 ? 'C.E.' : 'DNI')).trim();
                if (fullName) {
                    cursosMap[keyCurso].alumnos.push({ name: fullName, dni: dni, tipoDoc: tipoDoc, selected: true });
                }
            });

            // Catálogo oficial de cursos y UDs desde PEBAL_DOCENTES si está cargado
            const officialCourses = (window.PEBAL_DOCENTES && typeof window.PEBAL_DOCENTES.getAllCourses === 'function')
                ? window.PEBAL_DOCENTES.getAllCourses()
                : [];

            // Agregar o actualizar cursos de los demás profesores
            Object.keys(cursosMap).forEach(k => {
                const item = cursosMap[k];
                const courseId = item.cursoId || ('curso_' + item.docente.key.toLowerCase().replace(/\s+/g, '_') + '_' + item.curso.toLowerCase().replace(/[^a-z0-9]/g, '_'));

                let existing = courses.find(c => c.id === courseId || (c.docente === item.docente.key && c.codigo === item.curso));
                if (existing) {
                    existing.alumnos = item.alumnos;
                    if (!existing.id) existing.id = courseId;
                    if (!existing.docenteNombre) existing.docenteNombre = item.docente.nombre;
                } else {
                    const offMatch = officialCourses.find(oc => oc.id === courseId || oc.id === item.cursoId || oc.name === item.curso);
                    const defaultUds = (offMatch && Array.isArray(offMatch.uds) && offMatch.uds.length > 0)
                        ? JSON.parse(JSON.stringify(offMatch.uds))
                        : [
                            { nombre: `Técnicas y Operaciones en ${item.curso}`, creditos: 2, horas: 48, obs: "" },
                            { nombre: `Procesos Productivos de ${item.curso}`, creditos: 2, horas: 48, obs: "" },
                            { nombre: `Seguridad y Gestión Técnica`, creditos: 1, horas: 16, obs: "" }
                        ];

                    courses.push({
                        id: courseId,
                        codigo: item.curso,
                        nombre: (offMatch && offMatch.name) ? offMatch.name : item.curso,
                        modulo: (offMatch && offMatch.module) ? offMatch.module : item.curso,
                        docente: item.docente.key,
                        docenteNombre: item.docente.nombre,
                        periodo: '2026 - II',
                        fechas: '15/08/2026 - 12/12/2026',
                        status: 'ready',
                        uds: defaultUds,
                        alumnos: item.alumnos
                    });
                }
            });

        } catch (e) {
            console.warn('Advertencia al sincronizar con padrón institucional:', e);
        }
        return courses;
    };

    // Carga de estado con soporte para los 16 docentes, versionado y persistencia
    const loadCoursesState = () => {
        const secData = window.SECRETARY_DATA || {};
        const currentVersion = secData.version || '2026.5.0';
        const savedVersion = localStorage.getItem(STORAGE_VER_KEY);
        const saved = localStorage.getItem(STORAGE_KEY);

        let activeCourses = null;

        if (saved && savedVersion === currentVersion) {
            try {
                activeCourses = JSON.parse(saved);
            } catch (e) {
                console.error('Error parsing localStorage:', e);
            }
        }

        // Si no hay cursos en v5, intentar heredar cursos configurados de v4
        if (!activeCourses) {
            try {
                const oldV4 = localStorage.getItem('pebal_anexo1_courses_v4');
                if (oldV4) {
                    const parsed = JSON.parse(oldV4);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        activeCourses = parsed;
                    }
                }
            } catch (e) {
                // ignore parse errors
            }
        }

        if (!activeCourses && secData.cursos) {
            activeCourses = JSON.parse(JSON.stringify(secData.cursos));
        }

        if (!activeCourses) activeCourses = [];

        // Auto-sincronización con padrón institucional para todos los docentes
        activeCourses = syncFromInstitutionalPadron(activeCourses);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(activeCourses));
        localStorage.setItem(STORAGE_VER_KEY, currentVersion);

        return activeCourses;
    };

    // ── PUENTES 1 & 2: Sincronización completa de estado y alumnos desde Google Sheets ──
    const sincronizarDesdeNubeAnexo1 = async () => {
        if (!window.PEBAL_CONECTOR) return;
        const user = detectarUsuarioActivo();
        const docenteKey = user ? (user.nombre || user.programaCurso || user.dni || null) : null;

        // 1. Sincronizar Estado del Anexo 1 (si cursos están ready o en progreso)
        if (typeof window.PEBAL_CONECTOR.getEstadoAnexo1 === 'function') {
            try {
                const res = await window.PEBAL_CONECTOR.getEstadoAnexo1(docenteKey);
                if (res && res.status === 'success' && res.registros && res.registros.length > 0 && !res.modoOffline) {
                    const registro = res.registros[0];
                    if (registro.cursos && registro.cursos.length > 0) {
                        const cursosNube = registro.cursos;
                        cursosNube.forEach(cursoNube => {
                            const local = appState.courses.find(c => c.id === cursoNube.id);
                            if (local) {
                                local.status = cursoNube.status || local.status;
                                local.uds = cursoNube.uds || local.uds;
                            }
                        });
                    }
                }
            } catch (e) {
                console.warn('Advertencia al consultar estado Anexo 1 en la nube:', e.message);
            }
        }

        // 2. Sincronizar Nóminas de Estudiantes en vivo desde Secretaría (Google Sheets)
        if (typeof window.PEBAL_CONECTOR.getMatriculas === 'function') {
            try {
                const resMat = await window.PEBAL_CONECTOR.getMatriculas('2026-II');
                if (resMat && resMat.status === 'success' && Array.isArray(resMat.students) && resMat.students.length > 0 && !resMat.modoOffline) {
                    appState.courses = syncFromInstitutionalPadron(appState.courses, resMat.students);
                    console.log(`✅ Anexo 1: Nóminas de alumnos sincronizadas en vivo desde Secretaría (${resMat.students.length} matrículas).`);
                }
            } catch (e) {
                console.warn('Advertencia al sincronizar matrículas en Anexo 1:', e.message);
            }
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.courses));
        if (typeof renderHub === 'function') renderHub();
        if (appState.activeCourse) {
            const freshCourse = appState.courses.find(c => c.id === appState.activeCourse.id);
            if (freshCourse) {
                appState.activeCourse = freshCourse;
                appState.students = freshCourse.alumnos || [];
                if (typeof renderStudentSelector === 'function') renderStudentSelector();
                if (typeof renderPreview === 'function') renderPreview();
            }
        }
    };
    // ─────────────────────────────────────────────────────────────────────────────────

    const saveCoursesState = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.courses));
        const currentVersion = (window.SECRETARY_DATA && window.SECRETARY_DATA.version) || '2026.5.0';
        localStorage.setItem(STORAGE_VER_KEY, currentVersion);

        // ── PUENTE 2: Sincronizar estado a Google Sheets ────────────────────────────
        if (window.PEBAL_CONECTOR && typeof window.PEBAL_CONECTOR.guardarEstadoAnexo1 === 'function') {
            const user = detectarUsuarioActivo();
            const docenteKey = user ? (user.nombre || user.programaCurso || user.dni || 'DOCENTE') : appState.currentDocente;
            window.PEBAL_CONECTOR.guardarEstadoAnexo1(docenteKey, appState.courses).catch(e => {
                console.warn('Advertencia al sincronizar Anexo 1 con Google Sheets:', e.message);
            });
        }
        // ───────────────────────────────────────────────────────────────────────────
    };

    const appState = {
        courses: loadCoursesState(),
        currentDocente: 'GERSON',
        currentPeriodo: '2026 - II',
        activeCourse: null,
        activeStudentIndex: 0,
        students: [], // Current course students
        zoomFactor: 0.75
    };

    // Iniciar sincronización en background desde la nube (no bloquea la UI)
    setTimeout(() => sincronizarDesdeNubeAnexo1(), 1500);

    // ==========================================================================
    // 2. DOM ELEMENTS
    // ==========================================================================
    // Views
    const viewCourseHub = document.getElementById('view-course-hub');
    const viewGenerator = document.getElementById('view-generator');

    // Hub Elements
    const hubSelectDocente = document.getElementById('hub-select-docente');
    const hubSelectPeriodo = document.getElementById('hub-select-periodo');
    const btnSyncSecFile = document.getElementById('btn-sync-sec-file');
    const btnReloadOfficial = document.getElementById('btn-reload-official');
    const inputSyncSec = document.getElementById('input-sync-sec');
    const btnAddCustomCourse = document.getElementById('btn-add-custom-course');
    const hubPendingList = document.getElementById('hub-pending-list');
    const hubReadyList = document.getElementById('hub-ready-list');
    const readyCoursesCount = document.getElementById('ready-courses-count');

    // Course Editor Drawer
    const courseEditorPanel = document.getElementById('course-editor-panel');
    const editorBoxTitle = document.getElementById('editor-box-title');
    const btnCloseCourseEditor = document.getElementById('btn-close-course-editor');
    const btnCancelEditCourse = document.getElementById('btn-cancel-edit-course');
    const formCourseConfig = document.getElementById('form-course-config');
    const editCourseId = document.getElementById('edit-course-id');
    const editCourseName = document.getElementById('edit-course-name');
    const editCourseModulo = document.getElementById('edit-course-modulo');
    const editCoursePeriodo = document.getElementById('edit-course-periodo');
    const editCourseFechas = document.getElementById('edit-course-fechas');
    const udsEditorTbody = document.getElementById('uds-editor-tbody');
    const udsValidationMsg = document.getElementById('uds-validation-msg');

    // Generator Elements
    const btnBackToHub = document.getElementById('btn-back-to-hub');
    const btnTogglePreview = document.getElementById('btn-toggle-preview');
    const splitContainer = document.getElementById('split-container');
    const currentCourseBadge = document.getElementById('current-course-badge');
    const generatorCourseSubtitle = document.getElementById('generator-course-subtitle');

    const btnResetDefaults = document.getElementById('btn-reset-defaults');
    const btnSaveMaster = document.getElementById('btn-save-master');

    const inputActiveStudentName = document.getElementById('input-active-student-name');
    const inputActiveStudentTipoDoc = document.getElementById('input-active-student-tipodoc');
    const inputActiveStudentDni = document.getElementById('input-active-student-dni');
    const udsSummaryContainer = document.getElementById('uds-summary-container');

    const inputModulo = document.getElementById('input-modulo');
    const inputPeriodo = document.getElementById('input-periodo');
    const inputFechas = document.getElementById('input-fechas');

    const studentsListContainer = document.getElementById('students-list');
    const chkSelectAll = document.getElementById('chk-select-all');
    const searchStudentInput = document.getElementById('search-student');
    const studentsCounterBadge = document.getElementById('students-counter');
    const selectionSummaryBadge = document.getElementById('badge-selection-summary');
    const btnAddStudent = document.getElementById('btn-add-student');

    // Export Buttons
    const btnDownloadExcel = document.getElementById('btn-download-excel');
    const btnDownloadPdf = document.getElementById('btn-download-pdf');
    const btnPrint = document.getElementById('btn-print');
    const printContainer = document.getElementById('print-container');

    // Preview
    const sheet = document.getElementById('document-sheet');
    const viewport = document.getElementById('preview-viewport');
    const previewActiveName = document.getElementById('preview-active-name');
    const previewActiveDni = document.getElementById('preview-active-dni');
    const previewIndexLabel = document.getElementById('preview-index-label');
    const btnPrevStudent = document.getElementById('btn-prev-student');
    const btnNextStudent = document.getElementById('btn-next-student');

    // Zoom
    const btnZoomIn = document.getElementById('btn-zoom-in');
    const btnZoomOut = document.getElementById('btn-zoom-out');
    const btnZoomFit = document.getElementById('btn-zoom-fit');
    const btnZoomReset = document.getElementById('btn-zoom-reset');
    const zoomLabel = document.getElementById('zoom-label');

    // Modals
    const progressModal = document.getElementById('progress-modal');
    const progressTitle = document.getElementById('progress-title');
    const progressStatus = document.getElementById('progress-status');
    const progressBar = document.getElementById('progress-bar');
    const progressPercent = document.getElementById('progress-percent');

    const studentModal = document.getElementById('student-modal');
    const formStudentModal = document.getElementById('form-student-modal');
    const modalInputName = document.getElementById('modal-input-name');
    const modalInputTipoDoc = document.getElementById('modal-input-tipodoc');
    const modalInputDni = document.getElementById('modal-input-dni');
    const btnCloseStudentModal = document.getElementById('btn-close-student-modal');
    const btnCancelStudent = document.getElementById('btn-cancel-student');

    // Collapsibles & Accordions
    const setupCollapsibles = () => {
        const accHeaders = document.querySelectorAll('.form-accordion .accordion-header, .form-section .toggle-btn');
        accHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const parent = header.closest('.form-accordion') || header.closest('.form-section') || header.closest('.card');
                if (parent) parent.classList.toggle('collapsed');
            });
        });
    };
    setupCollapsibles();

    // ==========================================================================
    // 3. COURSE HUB RENDERING (PENDING VS READY)
    // ==========================================================================
    const renderCourseHub = () => {
        hubPendingList.innerHTML = '';
        hubReadyList.innerHTML = '';

        const filterDocente = hubSelectDocente.value;
        const filterPeriodo = hubSelectPeriodo.value;

        const filtered = appState.courses.filter(c => {
            const matchDocente = filterDocente === 'TODOS' || (c.docente && c.docente.toUpperCase() === filterDocente.toUpperCase());
            const matchPeriodo = !c.periodo || c.periodo === filterPeriodo;
            return matchDocente && matchPeriodo;
        });

        const pendingCourses = filtered.filter(c => c.status !== 'ready');
        const readyCourses = filtered.filter(c => c.status === 'ready');

        readyCoursesCount.textContent = `${readyCourses.length} listo${readyCourses.length === 1 ? '' : 's'}`;

        // Render Pending Courses
        if (pendingCourses.length === 0) {
            hubPendingList.innerHTML = `
                <div class="empty-list-placeholder">
                    <i data-lucide="check-circle" style="color: var(--success-color);"></i>
                    <p>No hay cursos pendientes de configuración.</p>
                    <small>Todos los cursos tienen sus datos completos y listos para generar.</small>
                </div>
            `;
        } else {
            pendingCourses.forEach(course => {
                const card = document.createElement('div');
                card.className = 'course-card course-card-pending';
                const totalStudents = course.alumnos ? course.alumnos.length : 0;
                const totalUds = course.uds ? course.uds.filter(u => u.nombre && u.nombre.trim() !== '').length : 0;

                card.innerHTML = `
                    <div class="course-card-top">
                        <div class="course-icon-badge">
                            <i data-lucide="file-text"></i>
                        </div>
                        <span class="badge" style="background: rgba(245, 158, 11, 0.15); color: #d97706; border: 1px solid rgba(245, 158, 11, 0.3); font-weight: 700; font-size: 0.72rem; padding: 0.25rem 0.65rem; border-radius: 9999px;">
                            Por Configurar UDs
                        </span>
                    </div>
                    <div>
                        <div class="course-card-title">${escapeHtml(course.nombre)}</div>
                        <div class="course-card-sub">Módulo: ${escapeHtml(course.modulo || '-')} · Periodo: ${escapeHtml(course.periodo || '2026 - II')}</div>
                    </div>
                    <div class="course-card-stats">
                        <span class="stat-pill"><i data-lucide="users"></i> ${totalStudents} alumnos de secretaría</span>
                        <span class="stat-pill"><i data-lucide="book-open"></i> ${totalUds} UDs ingresadas</span>
                        <span class="stat-pill"><i data-lucide="calendar"></i> ${escapeHtml(course.fechas || '-')}</span>
                    </div>
                    <div class="course-card-actions">
                        <button type="button" class="btn btn-primary btn-sm btn-edit-course" data-id="${course.id}">
                            <i data-lucide="edit-3"></i> Configurar UDs y Datos
                        </button>
                    </div>
                `;
                hubPendingList.appendChild(card);
            });
        }

        // Render Ready Courses
        if (readyCourses.length === 0) {
            hubReadyList.innerHTML = `
                <div class="empty-list-placeholder">
                    <i data-lucide="clock" style="color: var(--warning-color);"></i>
                    <p>Aún no hay cursos listos para generación.</p>
                    <small>Completa las Unidades Didácticas en el panel izquierdo para habilitarlos.</small>
                </div>
            `;
        } else {
            readyCourses.forEach(course => {
                const card = document.createElement('div');
                card.className = 'course-card course-card-ready';
                const totalStudents = course.alumnos ? course.alumnos.length : 0;
                const validUds = course.uds ? course.uds.filter(u => u.nombre && u.nombre.trim() !== '') : [];

                let totCred = 0;
                let totHoras = 0;
                validUds.forEach(u => {
                    totCred += parseFloat(u.creditos) || 0;
                    totHoras += parseInt(u.horas) || 0;
                });

                card.innerHTML = `
                    <div class="course-card-top">
                        <div class="course-icon-badge">
                            <i data-lucide="file-text"></i>
                        </div>
                        <span class="badge" style="background: rgba(16, 185, 129, 0.15); color: #059669; border: 1px solid rgba(16, 185, 129, 0.3); font-weight: 700; font-size: 0.72rem; padding: 0.25rem 0.65rem; border-radius: 9999px;">
                            ✓ Listo para Generar
                        </span>
                    </div>
                    <div>
                        <div class="course-card-title">${escapeHtml(course.nombre)}</div>
                        <div class="course-card-sub">Módulo: ${escapeHtml(course.modulo || '-')} · ${escapeHtml(course.fechas || '-')}</div>
                    </div>
                    <div class="course-card-stats">
                        <span class="stat-pill stat-pill-success"><i data-lucide="users"></i> ${totalStudents} alumnos sincronizados</span>
                        <span class="stat-pill"><i data-lucide="book-open"></i> ${validUds.length} UDs (${totCred} Créd. / ${totHoras} Hrs.)</span>
                    </div>
                    <div class="course-card-actions">
                        <button type="button" class="btn btn-success btn-sm btn-open-generator" data-id="${course.id}" style="flex: 1;">
                            <i data-lucide="file-check-2"></i> Abrir Generador de Fichas (Anexo 1) →
                        </button>
                        <button type="button" class="btn btn-secondary btn-sm btn-edit-course" data-id="${course.id}" title="Modificar UDs o fechas">
                            <i data-lucide="settings"></i>
                        </button>
                    </div>
                `;
                hubReadyList.appendChild(card);
            });
        }

        lucide.createIcons();
    };

    hubSelectDocente.addEventListener('change', () => {
        appState.currentDocente = hubSelectDocente.value;
        renderCourseHub();
    });

    hubSelectPeriodo.addEventListener('change', () => {
        appState.currentPeriodo = hubSelectPeriodo.value;
        renderCourseHub();
    });

    if (btnReloadOfficial) {
        btnReloadOfficial.addEventListener('click', () => {
            if (confirm('¿Desea restablecer todos los cursos y nóminas de alumnos con los datos oficiales actualizados del padrón?')) {
                localStorage.removeItem(STORAGE_KEY);
                localStorage.removeItem(STORAGE_VER_KEY);
                appState.courses = loadCoursesState();
                renderCourseHub();
                showNotification('Datos oficiales de cursos y alumnos recargados correctamente.', 'success');
            }
        });
    }

    // ==========================================================================
    // 4. COURSE CONFIGURATION & CONDITIONAL UDs VALIDATION
    // ==========================================================================
    const openCourseEditor = (courseId) => {
        let course = appState.courses.find(c => c.id === courseId);
        if (!course) {
            // New custom course
            course = {
                id: 'custom_' + Date.now(),
                nombre: 'Nuevo Curso CETPRO',
                modulo: 'Módulo General',
                docente: appState.currentDocente === 'TODOS' ? 'GERSON' : appState.currentDocente,
                periodo: appState.currentPeriodo,
                fechas: '15/08/2026 - 12/12/2026',
                status: 'pending',
                uds: [],
                alumnos: []
            };
            appState.courses.push(course);
        }

        editCourseId.value = course.id;
        editCourseName.value = course.nombre || '';
        editCourseModulo.value = course.modulo || '';
        editCoursePeriodo.value = course.periodo || '2026 - II';
        editCourseFechas.value = course.fechas || '15/08/2026 - 12/12/2026';
        editorBoxTitle.textContent = `Configurar: ${course.nombre}`;

        // Populate UDs Editor table (Rows 1 to 9)
        udsEditorTbody.innerHTML = '';
        udsValidationMsg.style.display = 'none';

        for (let i = 1; i <= 9; i++) {
            const existingUd = course.uds ? course.uds[i - 1] : null;
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${i}</td>
                <td>
                    <input type="text" class="ud-edit-name" data-row="${i}" value="${existingUd ? escapeHtml(existingUd.nombre || '') : ''}" placeholder="Nombre de la Unidad ${i}">
                </td>
                <td>
                    <input type="number" step="0.5" class="ud-edit-cred" data-row="${i}" value="${existingUd && existingUd.creditos !== undefined ? existingUd.creditos : ''}" placeholder="Créditos">
                </td>
                <td>
                    <input type="number" class="ud-edit-horas" data-row="${i}" value="${existingUd && existingUd.horas !== undefined ? existingUd.horas : ''}" placeholder="Horas">
                </td>
                <td>
                    <input type="text" class="ud-edit-obs" data-row="${i}" value="${existingUd ? escapeHtml(existingUd.obs || '') : ''}" placeholder="Opcional">
                </td>
            `;
            udsEditorTbody.appendChild(tr);
        }

        // Add real-time highlight validation feedback
        attachUdInputListeners();

        courseEditorPanel.style.display = 'block';
        courseEditorPanel.scrollIntoView({ behavior: 'smooth' });
    };

    const closeCourseEditor = () => {
        courseEditorPanel.style.display = 'none';
        editCourseId.value = '';
    };

    btnCloseCourseEditor.addEventListener('click', closeCourseEditor);
    btnCancelEditCourse.addEventListener('click', closeCourseEditor);
    btnAddCustomCourse.addEventListener('click', () => openCourseEditor(null));

    // Dynamic input validation styling as the user types
    const attachUdInputListeners = () => {
        const rows = udsEditorTbody.querySelectorAll('tr');
        rows.forEach(tr => {
            const nameInput = tr.querySelector('.ud-edit-name');
            const credInput = tr.querySelector('.ud-edit-cred');
            const horasInput = tr.querySelector('.ud-edit-horas');

            const checkRow = () => {
                const hasName = nameInput.value.trim() !== '';
                if (hasName) {
                    // Highlight empty credits or hours
                    if (!credInput.value.trim()) credInput.classList.add('input-required-error');
                    else credInput.classList.remove('input-required-error');

                    if (!horasInput.value.trim()) horasInput.classList.add('input-required-error');
                    else horasInput.classList.remove('input-required-error');
                } else {
                    credInput.classList.remove('input-required-error');
                    horasInput.classList.remove('input-required-error');
                }
            };

            nameInput.addEventListener('input', checkRow);
            credInput.addEventListener('input', checkRow);
            horasInput.addEventListener('input', checkRow);
        });
    };

    // Form submission with strict conditional validation:
    // "si se coloca la unidad didactica, los 2 siguientes deben ser obligatorios. sino se coloca la unidad didáctica ya no debe ser necesario colocar el resto."
    formCourseConfig.addEventListener('submit', (e) => {
        e.preventDefault();
        const courseId = editCourseId.value;
        const course = appState.courses.find(c => c.id === courseId);
        if (!course) return;

        const rows = udsEditorTbody.querySelectorAll('tr');
        const validUds = [];
        const errorRows = [];

        rows.forEach(tr => {
            const rowNum = tr.querySelector('td').textContent.trim();
            const nameInput = tr.querySelector('.ud-edit-name');
            const credInput = tr.querySelector('.ud-edit-cred');
            const horasInput = tr.querySelector('.ud-edit-horas');
            const obsInput = tr.querySelector('.ud-edit-obs');

            const name = nameInput.value.trim();
            const credStr = credInput.value.trim();
            const horasStr = horasInput.value.trim();
            const obs = obsInput.value.trim();

            if (name !== '') {
                // Name is filled -> Créditos and Horas are STRICTLY MANDATORY
                let rowError = false;
                if (!credStr || isNaN(parseFloat(credStr)) || parseFloat(credStr) <= 0) {
                    credInput.classList.add('input-required-error');
                    rowError = true;
                } else {
                    credInput.classList.remove('input-required-error');
                }

                if (!horasStr || isNaN(parseInt(horasStr)) || parseInt(horasStr) <= 0) {
                    horasInput.classList.add('input-required-error');
                    rowError = true;
                } else {
                    horasInput.classList.remove('input-required-error');
                }

                if (rowError) {
                    errorRows.push(rowNum);
                } else {
                    validUds.push({
                        nombre: name,
                        creditos: parseFloat(credStr),
                        horas: parseInt(horasStr),
                        obs: obs
                    });
                }
            } else {
                // Name is empty -> credits and hours are ignored
                credInput.classList.remove('input-required-error');
                horasInput.classList.remove('input-required-error');
            }
        });

        if (errorRows.length > 0) {
            udsValidationMsg.innerHTML = `<i data-lucide="alert-triangle"></i> Fila(s) ${errorRows.join(', ')}: Al ingresar el nombre de la Unidad Didáctica, <b>Créditos</b> y <b>Horas</b> son obligatorios.`;
            udsValidationMsg.style.display = 'block';
            lucide.createIcons();
            showNotification('Completa los créditos y horas obligatorios en las unidades indicadas', 'danger');
            return;
        }

        if (validUds.length === 0) {
            udsValidationMsg.innerHTML = '<i data-lucide="alert-triangle"></i> Debes ingresar al menos una Unidad Didáctica con sus Créditos y Horas.';
            udsValidationMsg.style.display = 'block';
            lucide.createIcons();
            showNotification('Ingresa al menos 1 Unidad Didáctica válida', 'danger');
            return;
        }

        // Save Course Data
        course.nombre = editCourseName.value.trim();
        course.modulo = editCourseModulo.value.trim();
        course.periodo = editCoursePeriodo.value.trim();
        course.fechas = editCourseFechas.value.trim();
        course.uds = validUds;
        course.status = 'ready'; // Marked ready!

        saveCoursesState();
        closeCourseEditor();
        renderCourseHub();
        showNotification(`¡Excelente! Curso "${course.nombre}" guardado y listo para generar fichas`, 'success');
    });

    // Event delegation on Hub lists
    document.addEventListener('click', (e) => {
        const btnEdit = e.target.closest('.btn-edit-course');
        if (btnEdit) {
            const id = btnEdit.dataset.id;
            openCourseEditor(id);
            return;
        }

        const btnOpen = e.target.closest('.btn-open-generator');
        if (btnOpen) {
            const id = btnOpen.dataset.id;
            openGenerator(id);
        }
    });

    // ==========================================================================
    // 5. OPEN GENERATOR FOR A READY COURSE
    // ==========================================================================
    const openGenerator = (courseId) => {
        const course = appState.courses.find(c => c.id === courseId);
        if (!course) return;

        appState.activeCourse = course;
        appState.activeStudentIndex = 0;

        // Ensure students have selected flag and tipoDoc
        appState.students = (course.alumnos || []).map((a, idx) => ({
            id: a.id || 's_' + idx,
            num: String(idx + 1),
            name: a.name || a.nombre || '',
            tipoDoc: a.tipoDoc || (a.dni && String(a.dni).length > 8 ? 'C.E.' : 'DNI'),
            dni: a.dni || '',
            selected: a.selected !== undefined ? a.selected : true
        }));

        // Set course header values in generator
        if (currentCourseBadge) currentCourseBadge.textContent = course.nombre;
        if (generatorCourseSubtitle) generatorCourseSubtitle.textContent = `Ficha Oficial · ${course.modulo || ''} (${course.periodo || ''})`;

        const txtActiveDocente = document.getElementById('txt-active-docente-name');
        if (txtActiveDocente) {
            const dObj = DOCENTES_CATALOGO.find(d => d.key === course.docente);
            let dName = dObj ? dObj.nombre : (course.docenteNombre || course.docente || 'Gerson Vilca');
            dName = String(dName).replace(/^Docente:\s*/i, '');
            txtActiveDocente.textContent = `Docente: ${dName}`;
        }

        inputModulo.value = course.modulo || '';
        inputPeriodo.value = course.periodo || '';
        inputFechas.value = course.fechas || '';

        // Bind course data to live preview sheet
        document.getElementById('val-modulo').textContent = course.modulo || '-';
        document.getElementById('val-periodo').textContent = course.periodo || '-';
        document.getElementById('val-fechas').textContent = course.fechas || '-';

        // Render UDs in preview sheet
        renderPreviewUnits(course.uds || []);

        // Render UDs summary table in left pane Card 4
        renderUdsSummaryTable(course.uds || []);

        // Render Students in generator checklist
        renderGeneratorStudentsList();

        // Switch View and ensure preview is active
        if (splitContainer) splitContainer.classList.remove('preview-collapsed');
        if (btnTogglePreview) {
            btnTogglePreview.classList.add('active');
            btnTogglePreview.innerHTML = '<i data-lucide="eye"></i><span>Vista Previa</span>';
            btnTogglePreview.title = 'Ocultar vista previa en vivo';
        }

        viewCourseHub.style.display = 'none';
        viewGenerator.style.display = 'flex';
        if (window.lucide) window.lucide.createIcons();

        setTimeout(fitZoom, 150);
        showNotification(`Cargando alumnos de secretaría para "${course.nombre}"`, 'info');
    };

    const togglePreview = () => {
        if (!splitContainer) return;
        const isCollapsed = splitContainer.classList.toggle('preview-collapsed');
        if (btnTogglePreview) {
            if (isCollapsed) {
                btnTogglePreview.classList.remove('active');
                btnTogglePreview.innerHTML = '<i data-lucide="eye-off"></i><span>Vista Previa</span>';
                btnTogglePreview.title = 'Mostrar vista previa en vivo';
            } else {
                btnTogglePreview.classList.add('active');
                btnTogglePreview.innerHTML = '<i data-lucide="eye"></i><span>Vista Previa</span>';
                btnTogglePreview.title = 'Ocultar vista previa en vivo';
                setTimeout(fitZoom, 100);
            }
            if (window.lucide) window.lucide.createIcons();
        }
    };
    if (btnTogglePreview) btnTogglePreview.addEventListener('click', togglePreview);

    // Restablecer valores iniciales del curso
    if (btnResetDefaults) {
        btnResetDefaults.addEventListener('click', () => {
            if (!appState.activeCourse) return;
            if (confirm(`¿Restablecer los valores iniciales y nómina del curso "${appState.activeCourse.nombre}"?`)) {
                const initialCourses = (window.SECRETARY_DATA && window.SECRETARY_DATA.cursos) ? window.SECRETARY_DATA.cursos : [];
                const orig = initialCourses.find(c => c.id === appState.activeCourse.id);
                if (orig) {
                    appState.activeCourse.modulo = orig.modulo || appState.activeCourse.modulo;
                    appState.activeCourse.periodo = orig.periodo || appState.activeCourse.periodo;
                    appState.activeCourse.fechas = orig.fechas || appState.activeCourse.fechas;
                    appState.activeCourse.uds = JSON.parse(JSON.stringify(orig.uds || []));
                }
                openGenerator(appState.activeCourse.id);
                showNotification('Valores del curso restablecidos a su estado inicial.', 'info');
            }
        });
    }

    // Guardar cambios del curso y nómina (Ctrl + S)
    const saveMasterCourseChanges = () => {
        if (!appState.activeCourse) return;
        appState.activeCourse.alumnos = appState.students.map(s => ({
            id: s.id,
            name: s.name,
            nombre: s.name,
            tipoDoc: s.tipoDoc,
            dni: s.dni,
            selected: s.selected
        }));
        appState.activeCourse.modulo = inputModulo.value.trim() || appState.activeCourse.modulo;
        appState.activeCourse.periodo = inputPeriodo.value.trim() || appState.activeCourse.periodo;
        appState.activeCourse.fechas = inputFechas.value.trim() || appState.activeCourse.fechas;

        saveCoursesState();
        showNotification('¡Cambios guardados con éxito en el sistema!', 'success');
    };
    if (btnSaveMaster) btnSaveMaster.addEventListener('click', saveMasterCourseChanges);

    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
            if (viewGenerator && viewGenerator.style.display !== 'none') {
                e.preventDefault();
                saveMasterCourseChanges();
            }
        }
    });

    btnBackToHub.addEventListener('click', () => {
        viewGenerator.style.display = 'none';
        viewCourseHub.style.display = 'flex';
        renderCourseHub();
    });

    // Render summary table for UDs in Card 4
    const renderUdsSummaryTable = (uds) => {
        if (!udsSummaryContainer) return;
        const validUds = (uds || []).filter(u => u && u.nombre && String(u.nombre).trim() !== '');
        if (validUds.length === 0) {
            udsSummaryContainer.innerHTML = '<p style="padding: 10px; color: #64748b; font-size: 11.5px; margin: 0;">No se han registrado Unidades Didácticas específicas para este curso.</p>';
            return;
        }

        let html = `
            <table class="uds-summary-table">
                <thead>
                    <tr>
                        <th style="width: 36px; text-align: center;">N°</th>
                        <th>Unidad Didáctica</th>
                        <th style="width: 55px; text-align: center;">Créd.</th>
                        <th style="width: 55px; text-align: center;">Horas</th>
                    </tr>
                </thead>
                <tbody>
        `;
        validUds.forEach((u, idx) => {
            html += `
                <tr>
                    <td style="text-align: center; font-weight: 700; color: #64748b;">${idx + 1}</td>
                    <td><strong style="color: #0b3b60;">${escapeHtml(u.nombre)}</strong>${u.obs ? `<br><small style="color: #64748b;">${escapeHtml(u.obs)}</small>` : ''}</td>
                    <td style="text-align: center; font-weight: 600;">${u.creditos !== undefined ? u.creditos : '-'}</td>
                    <td style="text-align: center; font-weight: 600;">${u.horas !== undefined ? u.horas : '-'}</td>
                </tr>
            `;
        });
        html += '</tbody></table>';
        udsSummaryContainer.innerHTML = html;
    };

    // Render units inside the live preview A4 sheet
    const renderPreviewUnits = (uds) => {
        const tbody = document.getElementById('preview-units-tbody');
        if (!tbody) return;
        tbody.innerHTML = '';

        for (let i = 1; i <= 9; i++) {
            const ud = uds[i - 1];
            const tr = document.createElement('tr');
            tr.id = `preview-row-${i}`;

            if (ud) {
                tr.innerHTML = `
                    <td class="center font-bold">${i}</td>
                    <td class="left val-ud-name font-bold">${escapeHtml(ud.nombre || '')}</td>
                    <td class="center val-ud-cred">${ud.creditos !== undefined ? ud.creditos : ''}</td>
                    <td class="center val-ud-horas">${ud.horas !== undefined ? ud.horas : ''}</td>
                    <td class="left val-ud-obs">${escapeHtml(ud.obs || '')}</td>
                `;
            } else {
                tr.innerHTML = `
                    <td class="center font-bold">${i}</td>
                    <td class="left val-ud-name"></td>
                    <td class="center val-ud-cred"></td>
                    <td class="center val-ud-horas"></td>
                    <td class="left val-ud-obs"></td>
                `;
            }
            tbody.appendChild(tr);
        }
    };

    // ==========================================================================
    // 6. GENERATOR STUDENTS CHECKLIST & PREVIEW
    // ==========================================================================
    const updateSelectionCounters = () => {
        const total = appState.students.length;
        const selected = appState.students.filter(s => s.selected).length;

        studentsCounterBadge.textContent = `${total} alumno${total === 1 ? '' : 's'}`;
        selectionSummaryBadge.textContent = `${selected} seleccionado${selected === 1 ? '' : 's'}`;

        if (chkSelectAll) {
            chkSelectAll.checked = total > 0 && selected === total;
            chkSelectAll.indeterminate = selected > 0 && selected < total;
        }

        const hasSelected = selected > 0;
        btnDownloadExcel.disabled = !hasSelected;
        btnDownloadPdf.disabled = !hasSelected;
        btnPrint.disabled = !hasSelected;
        btnDownloadExcel.style.opacity = hasSelected ? '1' : '0.5';
        btnDownloadPdf.style.opacity = hasSelected ? '1' : '0.5';
        btnPrint.style.opacity = hasSelected ? '1' : '0.5';
    };

    const renderGeneratorStudentsList = () => {
        studentsListContainer.innerHTML = '';
        const filter = searchStudentInput.value.toLowerCase().trim();

        const filtered = appState.students.filter(s => 
            s.name.toLowerCase().includes(filter) || s.dni.toLowerCase().includes(filter)
        );

        if (appState.students.length === 0) {
            studentsListContainer.innerHTML = `
                <div class="empty-list-placeholder">
                    <i data-lucide="user-x"></i>
                    <p>No hay alumnos matriculados en este curso.</p>
                </div>
            `;
            lucide.createIcons();
            updateSelectionCounters();
            updateLiveStudentPreview();
            return;
        }

        filtered.forEach((student) => {
            const originalIndex = appState.students.indexOf(student);
            const isCurrent = originalIndex === appState.activeStudentIndex;
            const tDoc = student.tipoDoc || 'DNI';
            let badgeClass = '';
            if (tDoc === 'C.E.') badgeClass = 'badge-ce';
            else if (tDoc === 'Pasaporte') badgeClass = 'badge-pas';
            else if (tDoc !== 'DNI') badgeClass = 'badge-otro';

            const item = document.createElement('div');
            item.className = `student-item ${isCurrent ? 'active' : ''}`;
            item.dataset.index = originalIndex;

            item.innerHTML = `
                <div class="student-item-left">
                    <label class="student-chk-wrap" onclick="event.stopPropagation()">
                        <input type="checkbox" ${student.selected ? 'checked' : ''} data-index="${originalIndex}">
                        <span class="custom-chk"></span>
                    </label>
                    <span class="student-num">${student.num || (originalIndex + 1)}</span>
                    <div class="student-info-col">
                        <span class="student-name-text" title="${student.name}">${escapeHtml(student.name)}</span>
                        <span class="student-dni-text">
                            <span class="student-doc-badge ${badgeClass}">${escapeHtml(tDoc)}</span>
                            ${escapeHtml(student.dni || '-')}
                        </span>
                    </div>
                </div>
                <div class="student-actions" onclick="event.stopPropagation()">
                    <button type="button" class="btn-view-student" data-index="${originalIndex}" title="Ver ficha en vivo">
                        <i data-lucide="eye"></i>
                    </button>
                    <button type="button" class="btn-delete-student" data-index="${originalIndex}" title="Quitar de este reporte">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;

            item.addEventListener('click', () => setActiveStudent(originalIndex));
            studentsListContainer.appendChild(item);
        });

        lucide.createIcons();
        updateSelectionCounters();
        updateLiveStudentPreview();
    };

    studentsListContainer.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
            const idx = parseInt(e.target.dataset.index);
            if (!isNaN(idx) && appState.students[idx]) {
                appState.students[idx].selected = e.target.checked;
                updateSelectionCounters();
            }
        }
    });

    studentsListContainer.addEventListener('click', (e) => {
        const btnView = e.target.closest('.btn-view-student');
        if (btnView) {
            const idx = parseInt(btnView.dataset.index);
            setActiveStudent(idx);
            return;
        }

        const btnDelete = e.target.closest('.btn-delete-student');
        if (btnDelete) {
            const idx = parseInt(btnDelete.dataset.index);
            appState.students.splice(idx, 1);
            if (appState.activeStudentIndex >= appState.students.length) {
                appState.activeStudentIndex = Math.max(0, appState.students.length - 1);
            }
            renderGeneratorStudentsList();
            showNotification('Alumno excluido del reporte', 'info');
        }
    });

    chkSelectAll.addEventListener('change', () => {
        const isChecked = chkSelectAll.checked;
        appState.students.forEach(s => s.selected = isChecked);
        renderGeneratorStudentsList();
    });

    searchStudentInput.addEventListener('input', () => {
        renderGeneratorStudentsList();
    });

    const setActiveStudent = (index) => {
        if (appState.students.length === 0) return;
        appState.activeStudentIndex = Math.max(0, Math.min(appState.students.length - 1, index));

        const items = studentsListContainer.querySelectorAll('.student-item');
        items.forEach(item => {
            item.classList.toggle('active', parseInt(item.dataset.index) === appState.activeStudentIndex);
        });

        updateLiveStudentPreview();
    };

    btnPrevStudent.addEventListener('click', () => {
        if (appState.students.length > 0) {
            setActiveStudent((appState.activeStudentIndex - 1 + appState.students.length) % appState.students.length);
        }
    });

    btnNextStudent.addEventListener('click', () => {
        if (appState.students.length > 0) {
            setActiveStudent((appState.activeStudentIndex + 1) % appState.students.length);
        }
    });

    const updateLiveStudentPreview = (updateInputs = true) => {
        const student = appState.students[appState.activeStudentIndex];
        const valEstudiante = document.getElementById('val-estudiante');
        const valDni = document.getElementById('val-dni');

        if (student) {
            valEstudiante.textContent = student.name;
            valEstudiante.classList.remove('highlight-empty');

            const tDoc = student.tipoDoc || 'DNI';
            const formattedDoc = tDoc !== 'DNI' ? `${tDoc} ${student.dni || ''}`.trim() : (student.dni || '-');
            valDni.textContent = formattedDoc;
            valDni.classList.remove('highlight-empty');

            previewActiveName.textContent = student.name;
            previewActiveDni.textContent = formattedDoc;
            previewIndexLabel.textContent = `${appState.activeStudentIndex + 1} / ${appState.students.length}`;

            if (updateInputs) {
                if (inputActiveStudentName) inputActiveStudentName.value = student.name || '';
                if (inputActiveStudentTipoDoc) inputActiveStudentTipoDoc.value = student.tipoDoc || 'DNI';
                if (inputActiveStudentDni) inputActiveStudentDni.value = student.dni || '';
            }
        } else {
            valEstudiante.textContent = '-';
            valEstudiante.classList.add('highlight-empty');

            valDni.textContent = '-';
            valDni.classList.add('highlight-empty');

            previewActiveName.textContent = '-';
            previewActiveDni.textContent = '-';
            previewIndexLabel.textContent = '0 / 0';

            if (updateInputs) {
                if (inputActiveStudentName) inputActiveStudentName.value = '';
                if (inputActiveStudentTipoDoc) inputActiveStudentTipoDoc.value = 'DNI';
                if (inputActiveStudentDni) inputActiveStudentDni.value = '';
            }
        }
    };

    // Reactividad bidireccional en vivo para los datos del estudiante (Tarjeta 2)
    const syncActiveStudentFromInputs = () => {
        const student = appState.students[appState.activeStudentIndex];
        if (!student) return;
        if (inputActiveStudentName) student.name = inputActiveStudentName.value;
        if (inputActiveStudentTipoDoc) student.tipoDoc = inputActiveStudentTipoDoc.value;
        if (inputActiveStudentDni) student.dni = inputActiveStudentDni.value.trim();

        // Actualizar tarjeta en la nómina
        const item = studentsListContainer.querySelector(`.student-item[data-index="${appState.activeStudentIndex}"]`);
        if (item) {
            const nameEl = item.querySelector('.student-name-text');
            const dniEl = item.querySelector('.student-dni-text');
            if (nameEl) nameEl.textContent = student.name;
            if (dniEl) {
                const tDoc = student.tipoDoc || 'DNI';
                let badgeClass = '';
                if (tDoc === 'C.E.') badgeClass = 'badge-ce';
                else if (tDoc === 'Pasaporte') badgeClass = 'badge-pas';
                else if (tDoc !== 'DNI') badgeClass = 'badge-otro';
                dniEl.innerHTML = `<span class="student-doc-badge ${badgeClass}">${escapeHtml(tDoc)}</span> ${escapeHtml(student.dni || '-')}`;
            }
        }

        updateLiveStudentPreview(false);
    };

    if (inputActiveStudentName) inputActiveStudentName.addEventListener('input', syncActiveStudentFromInputs);
    if (inputActiveStudentTipoDoc) inputActiveStudentTipoDoc.addEventListener('change', syncActiveStudentFromInputs);
    if (inputActiveStudentDni) inputActiveStudentDni.addEventListener('input', syncActiveStudentFromInputs);

    // Reactividad en vivo de parámetros de curso y datos institucionales
    if (inputModulo) {
        inputModulo.addEventListener('input', () => {
            const val = inputModulo.value.trim();
            const el = document.getElementById('val-modulo');
            if (el) el.textContent = val || '-';
            if (appState.activeCourse) appState.activeCourse.modulo = val;
        });
    }
    if (inputPeriodo) {
        inputPeriodo.addEventListener('input', () => {
            const val = inputPeriodo.value.trim();
            const el = document.getElementById('val-periodo');
            if (el) el.textContent = val || '-';
            if (appState.activeCourse) appState.activeCourse.periodo = val;
        });
    }
    if (inputFechas) {
        inputFechas.addEventListener('input', () => {
            const val = inputFechas.value.trim();
            const el = document.getElementById('val-fechas');
            if (el) el.textContent = val || '-';
            if (appState.activeCourse) appState.activeCourse.fechas = val;
        });
    }

    const bindLiveInput = (inputId, targetId) => {
        const el = document.getElementById(inputId);
        const tgt = document.getElementById(targetId);
        if (el && tgt) {
            el.addEventListener('input', () => {
                tgt.textContent = el.value.trim() || '-';
            });
        }
    };

    bindLiveInput('input-cetpro-nombre', 'val-cetpro-nombre');
    bindLiveInput('input-cetpro-codigo', 'val-cetpro-codigo');
    bindLiveInput('input-cetpro-resolucion', 'val-cetpro-resolucion');
    bindLiveInput('input-dre', 'val-dre');
    bindLiveInput('input-ugel', 'val-ugel');
    bindLiveInput('input-gestion', 'val-gestion');
    bindLiveInput('input-programa', 'val-programa');
    bindLiveInput('input-dpto', 'val-dpto');
    bindLiveInput('input-prov', 'val-prov');
    bindLiveInput('input-dist', 'val-dist');
    bindLiveInput('input-modalidad', 'val-modalidad');

    // Add extra student manually
    btnAddStudent.addEventListener('click', () => {
        modalInputName.value = '';
        if (modalInputTipoDoc) modalInputTipoDoc.value = 'DNI';
        modalInputDni.value = '';
        studentModal.style.display = 'flex';
        modalInputName.focus();
    });

    const closeStudentModal = () => { studentModal.style.display = 'none'; };
    btnCloseStudentModal.addEventListener('click', closeStudentModal);
    btnCancelStudent.addEventListener('click', closeStudentModal);

    formStudentModal.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = modalInputName.value.trim();
        const tipoDoc = modalInputTipoDoc ? modalInputTipoDoc.value : 'DNI';
        const dni = modalInputDni.value.trim();
        if (!name || !dni) return;

        appState.students.push({
            id: 'extra_' + Date.now(),
            num: String(appState.students.length + 1),
            name: name,
            tipoDoc: tipoDoc,
            dni: dni,
            selected: true
        });

        closeStudentModal();
        appState.activeStudentIndex = appState.students.length - 1;
        renderGeneratorStudentsList();
        showNotification('Estudiante añadido a la nómina del curso', 'success');
    });

    // ==========================================================================
    // 7. SYNC SECRETARY FILE (UPLOAD / REFRESH)
    // ==========================================================================
    btnSyncSecFile.addEventListener('click', () => inputSyncSec.click());

    if (btnReloadOfficial) {
        btnReloadOfficial.addEventListener('click', () => {
            if (confirm('¿Deseas restablecer y sincronizar todos los cursos con los datos oficiales más recientes de Secretaría?')) {
                localStorage.removeItem(STORAGE_KEY);
                localStorage.removeItem(STORAGE_VER_KEY);
                appState.courses = loadCoursesState();
                saveCoursesState();
                renderCourseHub();
                showNotification('¡Datos oficiales sincronizados con éxito!', 'success');
            }
        });
    }

    inputSyncSec.addEventListener('change', (e) => {
        if (!e.target.files || !e.target.files[0]) return;
        const file = e.target.files[0];

        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                const data = new Uint8Array(evt.target.result);
                const workbook = XLSX.read(data, { type: 'array' });

                // Find GERSON or teacher sheet
                let targetSheet = workbook.Sheets['GERSON'] || workbook.Sheets[workbook.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(targetSheet, { header: 1, defval: '' });

                // Categorize students by course column (Col C)
                let headerRow = -1;
                for (let r = 0; r < Math.min(10, rows.length); r++) {
                    if (rows[r].some(cell => String(cell).toLowerCase().includes('apellidos'))) {
                        headerRow = r;
                        break;
                    }
                }

                if (headerRow === -1) headerRow = 2; // Default row 3 in secretary template

                const coursesMap = {};
                for (let r = headerRow + 1; r < rows.length; r++) {
                    const row = rows[r];
                    if (!row || !Array.isArray(row)) continue;

                    const name = String(row[1] || '').trim();
                    const cursoRaw = String(row[2] || '').trim().toUpperCase();
                    let dni = String(row[6] || '').trim();
                    if (dni.includes('.')) dni = dni.split('.')[0];
                    dni = dni.replace(/\s+/g, '');

                    if (!name || !cursoRaw) continue;

                    if (!coursesMap[cursoRaw]) coursesMap[cursoRaw] = [];
                    coursesMap[cursoRaw].push({ name, dni, selected: true });
                }

                // Update courses in appState
                let updatedCount = 0;
                Object.keys(coursesMap).forEach(key => {
                    let matchedCourse = appState.courses.find(c => 
                        (c.codigo && c.codigo.toUpperCase() === key) || 
                        (c.nombre && c.nombre.toUpperCase().includes(key))
                    );

                    if (matchedCourse) {
                        matchedCourse.alumnos = coursesMap[key];
                        updatedCount += coursesMap[key].length;
                    } else {
                        // Create new course for this group
                        appState.courses.push({
                            id: 'sec_' + key.toLowerCase().replace(/[^a-z0-9]/g, '_'),
                            codigo: key,
                            nombre: key,
                            modulo: key,
                            docente: 'GERSON',
                            periodo: '2026 - II',
                            fechas: '15/08/2026 - 12/12/2026',
                            status: 'pending',
                            uds: [],
                            alumnos: coursesMap[key]
                        });
                        updatedCount += coursesMap[key].length;
                    }
                });

                saveCoursesState();
                renderCourseHub();
                showNotification(`¡Sincronización exitosa! Se actualizaron ${updatedCount} alumnos desde Secretaría.`, 'success');

            } catch (err) {
                console.error(err);
                showNotification('Error al leer el archivo de secretaría: ' + err.message, 'danger');
            }
        };
        reader.readAsArrayBuffer(file);
        inputSyncSec.value = '';
    });

    // ==========================================================================
    // 8. OPENXML EXCEL GENERATOR (CLONING TEMPLATE WITH JSZIP)
    // ==========================================================================
    const getTemplateZip = async () => {
        if (!window.DEFAULT_TEMPLATE_BASE64) {
            throw new Error('No se encontró la plantilla base oficial (template_base.js).');
        }
        const zip = new JSZip();
        return await zip.loadAsync(window.DEFAULT_TEMPLATE_BASE64, { base64: true });
    };

    const sanitizeSheetName = (name, index) => {
        let clean = name.replace(/[\\/*?[\]:]/g, ' ').replace(/\s+/g, ' ').trim();
        clean = clean.replace(/^[,.'"]+/, '').trim();
        if (clean.length > 28) clean = clean.substring(0, 28);
        if (!clean) clean = `Alumno ${index + 1}`;
        return clean;
    };

    const NS_MAIN = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    const NS_REL = 'http://schemas.openxmlformats.org/package/2006/relationships';
    const NS_CONTENT_TYPES = 'http://schemas.openxmlformats.org/package/2006/content-types';
    const NS_OFFICE_REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';

    const setXmlCell = (xmlDoc, rowElem, colLetter, rowNum, val, isNumeric = false, styleId = '20') => {
        const cellRef = colLetter + rowNum;
        let cell = rowElem.querySelector(`c[r="${cellRef}"]`);
        if (!cell) {
            cell = xmlDoc.createElementNS(NS_MAIN, 'c');
            cell.setAttribute('r', cellRef);
            cell.setAttribute('s', styleId);
            rowElem.appendChild(cell);
        }

        while (cell.firstChild) cell.removeChild(cell.firstChild);

        if (val !== undefined && val !== null && String(val).trim() !== '') {
            if (isNumeric) {
                cell.removeAttribute('t');
                const v = xmlDoc.createElementNS(NS_MAIN, 'v');
                v.textContent = String(val);
                cell.appendChild(v);
            } else {
                cell.setAttribute('t', 'inlineStr');
                const is = xmlDoc.createElementNS(NS_MAIN, 'is');
                const t = xmlDoc.createElementNS(NS_MAIN, 't');
                t.textContent = String(val);
                is.appendChild(t);
                cell.appendChild(is);
            }
        } else {
            cell.removeAttribute('t');
        }
    };

    btnDownloadExcel.addEventListener('click', async () => {
        const selectedStudents = appState.students.filter(s => s.selected);
        if (selectedStudents.length === 0) {
            showNotification('Selecciona al menos un alumno para generar el Excel', 'danger');
            return;
        }

        const course = appState.activeCourse || {};
        const uds = course.uds || [];

        showProgressModal('Generando Excel del Curso...', `Clonando plantilla oficial para ${selectedStudents.length} alumnos...`, 10);

        try {
            const zip = await getTemplateZip();

            const sheet1Entry = zip.file('xl/worksheets/sheet1.xml');
            const sheet1RelsEntry = zip.file('xl/worksheets/_rels/sheet1.xml.rels');
            if (!sheet1Entry) throw new Error('No se encontró sheet1.xml en la plantilla oficial.');

            const sheet1XmlStr = await sheet1Entry.async('text');
            const sheet1RelsXmlStr = sheet1RelsEntry ? await sheet1RelsEntry.async('text') : '';

            const wbEntry = zip.file('xl/workbook.xml');
            const wbRelsEntry = zip.file('xl/_rels/workbook.xml.rels');
            const ctEntry = zip.file('[Content_Types].xml');

            const domParser = new DOMParser();
            const xmlSerializer = new XMLSerializer();

            const wbDoc = domParser.parseFromString(await wbEntry.async('text'), 'application/xml');
            const wbRelsDoc = domParser.parseFromString(await wbRelsEntry.async('text'), 'application/xml');
            const ctDoc = domParser.parseFromString(await ctEntry.async('text'), 'application/xml');

            // Clear existing sheets in workbook.xml
            const sheetsElem = wbDoc.getElementsByTagName('sheets')[0] || wbDoc.querySelector('sheets');
            while (sheetsElem.firstChild) sheetsElem.removeChild(sheetsElem.firstChild);

            // Clean old relationships
            const wbRels = wbRelsDoc.getElementsByTagName('Relationships')[0] || wbRelsDoc.querySelector('Relationships');
            const oldSheetRels = Array.from(wbRels.getElementsByTagName('Relationship')).filter(r => {
                const type = r.getAttribute('Type') || '';
                return type.includes('worksheet');
            });
            oldSheetRels.forEach(r => wbRels.removeChild(r));

            const typesElem = ctDoc.getElementsByTagName('Types')[0] || ctDoc.querySelector('Types');
            const oldOverrides = Array.from(typesElem.getElementsByTagName('Override')).filter(o => {
                const part = o.getAttribute('PartName') || '';
                return part.includes('/xl/worksheets/sheet');
            });
            oldOverrides.forEach(o => typesElem.removeChild(o));

            zip.remove('xl/worksheets/sheet1.xml');
            zip.remove('xl/worksheets/sheet2.xml');
            zip.remove('xl/worksheets/_rels/sheet1.xml.rels');
            zip.remove('xl/worksheets/_rels/sheet2.xml.rels');

            const usedSheetNames = new Set();

            let maxRelId = 100;
            Array.from(wbRels.getElementsByTagName('Relationship')).forEach(r => {
                const idStr = r.getAttribute('Id') || '';
                const match = idStr.match(/^rId(\d+)$/);
                if (match) {
                    const num = parseInt(match[1], 10);
                    if (num >= maxRelId) maxRelId = num + 10;
                }
            });

            const cModulo = inputModulo.value.trim() || course.modulo || 'Ofimática';
            const cPeriodo = inputPeriodo.value.trim() || course.periodo || '2026 - II';
            const cFechas = inputFechas.value.trim() || course.fechas || '15/08/2026 - 12/12/2026';

            const cCetpro = document.getElementById('input-cetpro-nombre').value.trim();
            const cCodigo = document.getElementById('input-cetpro-codigo').value.trim();
            const cResolucion = document.getElementById('input-cetpro-resolucion').value.trim();
            const cDre = document.getElementById('input-dre').value.trim();
            const cUgel = document.getElementById('input-ugel').value.trim();
            const cGestion = document.getElementById('input-gestion').value.trim();
            const cPrograma = document.getElementById('input-programa').value.trim();
            const cDpto = document.getElementById('input-dpto').value.trim();
            const cProv = document.getElementById('input-prov').value.trim();
            const cDist = document.getElementById('input-dist').value.trim();
            const cModalidad = document.getElementById('input-modalidad').value.trim();

            for (let i = 0; i < selectedStudents.length; i++) {
                const student = selectedStudents[i];
                const sheetId = i + 1;
                const rId = `rId${maxRelId + sheetId}`;

                const percent = Math.round(15 + ((i + 1) / selectedStudents.length) * 65);
                updateProgressModal(`Generando pestaña (${i + 1}/${selectedStudents.length}): ${student.name}`, percent);

                const sheetDoc = domParser.parseFromString(sheet1XmlStr, 'application/xml');

                // Metadata Rows
                const r6 = sheetDoc.querySelector('row[r="6"]');
                if (r6) { setXmlCell(sheetDoc, r6, 'E', 6, cCetpro, false, '30'); setXmlCell(sheetDoc, r6, 'M', 6, cDre, false, '20'); }
                const r7 = sheetDoc.querySelector('row[r="7"]');
                if (r7) { setXmlCell(sheetDoc, r7, 'E', 7, cCodigo, false, '30'); setXmlCell(sheetDoc, r7, 'M', 7, cUgel, false, '20'); }
                const r8 = sheetDoc.querySelector('row[r="8"]');
                if (r8) { setXmlCell(sheetDoc, r8, 'E', 8, cResolucion, false, '30'); setXmlCell(sheetDoc, r8, 'M', 8, cGestion, false, '20'); }
                const r9 = sheetDoc.querySelector('row[r="9"]');
                if (r9) { setXmlCell(sheetDoc, r9, 'E', 9, cDpto, false, '30'); setXmlCell(sheetDoc, r9, 'M', 9, cPrograma, false, '20'); }
                const r10 = sheetDoc.querySelector('row[r="10"]');
                if (r10) { setXmlCell(sheetDoc, r10, 'E', 10, cProv, false, '30'); setXmlCell(sheetDoc, r10, 'M', 10, cModalidad, false, '20'); }
                const r11 = sheetDoc.querySelector('row[r="11"]');
                if (r11) { setXmlCell(sheetDoc, r11, 'E', 11, cDist, false, '30'); setXmlCell(sheetDoc, r11, 'M', 11, cModulo, false, '20'); }

                // Student Details (E12 & E13)
                const r12 = sheetDoc.querySelector('row[r="12"]');
                if (r12) { setXmlCell(sheetDoc, r12, 'E', 12, student.name, false, '30'); setXmlCell(sheetDoc, r12, 'M', 12, cPeriodo, false, '20'); }
                const r13 = sheetDoc.querySelector('row[r="13"]');
                const tDoc = student.tipoDoc || 'DNI';
                const docVal = tDoc !== 'DNI' ? `${tDoc} ${student.dni || ''}`.trim() : (student.dni || '');
                if (r13) { setXmlCell(sheetDoc, r13, 'E', 13, docVal, false, '30'); setXmlCell(sheetDoc, r13, 'M', 13, cFechas, false, '20'); }

                // Unidades Didácticas (Rows 19 to 27)
                for (let u = 0; u < 9; u++) {
                    const rowNum = 19 + u;
                    const rElem = sheetDoc.querySelector(`row[r="${rowNum}"]`);
                    if (!rElem) continue;

                    const ud = uds[u];
                    if (ud && ud.nombre && ud.nombre.trim() !== '') {
                        setXmlCell(sheetDoc, rElem, 'A', rowNum, u + 1, true, '2');
                        setXmlCell(sheetDoc, rElem, 'B', rowNum, ud.nombre, false, '20');
                        setXmlCell(sheetDoc, rElem, 'L', rowNum, ud.creditos, true, '10');
                        setXmlCell(sheetDoc, rElem, 'M', rowNum, ud.horas, true, '10');
                        setXmlCell(sheetDoc, rElem, 'N', rowNum, ud.obs, false, '20');
                    } else {
                        setXmlCell(sheetDoc, rElem, 'A', rowNum, u + 1, true, '2');
                        setXmlCell(sheetDoc, rElem, 'B', rowNum, '', false, '20');
                        setXmlCell(sheetDoc, rElem, 'L', rowNum, '', false, '3');
                        setXmlCell(sheetDoc, rElem, 'M', rowNum, '', false, '3');
                        setXmlCell(sheetDoc, rElem, 'N', rowNum, '', false, '20');
                    }
                }

                zip.file(`xl/worksheets/sheet${sheetId}.xml`, xmlSerializer.serializeToString(sheetDoc));
                if (sheet1RelsXmlStr) {
                    zip.file(`xl/worksheets/_rels/sheet${sheetId}.xml.rels`, sheet1RelsXmlStr);
                }

                let sheetName = sanitizeSheetName(student.name, i);
                if (usedSheetNames.has(sheetName.toUpperCase())) {
                    const dniSuffix = student.dni ? `_${student.dni.substring(0, 8)}` : `_${i + 1}`;
                    const maxLen = 31 - dniSuffix.length;
                    sheetName = sheetName.substring(0, maxLen) + dniSuffix;
                    if (usedSheetNames.has(sheetName.toUpperCase())) {
                        sheetName = `Alumno_${i + 1}`;
                    }
                }
                usedSheetNames.add(sheetName.toUpperCase());

                const sheetElem = wbDoc.createElementNS(NS_MAIN, 'sheet');
                sheetElem.setAttribute('name', sheetName);
                sheetElem.setAttribute('sheetId', String(sheetId));
                sheetElem.setAttributeNS(NS_OFFICE_REL, 'r:id', rId);
                sheetsElem.appendChild(sheetElem);

                const relElem = wbRelsDoc.createElementNS(NS_REL, 'Relationship');
                relElem.setAttribute('Id', rId);
                relElem.setAttribute('Type', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet');
                relElem.setAttribute('Target', `worksheets/sheet${sheetId}.xml`);
                wbRels.appendChild(relElem);

                const ovElem = ctDoc.createElementNS(NS_CONTENT_TYPES, 'Override');
                ovElem.setAttribute('PartName', `/xl/worksheets/sheet${sheetId}.xml`);
                ovElem.setAttribute('ContentType', 'application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml');
                typesElem.appendChild(ovElem);
            }

            zip.file('xl/workbook.xml', xmlSerializer.serializeToString(wbDoc));
            zip.file('xl/_rels/workbook.xml.rels', xmlSerializer.serializeToString(wbRelsDoc));
            zip.file('[Content_Types].xml', xmlSerializer.serializeToString(ctDoc));

            updateProgressModal('Comprimiendo libro Excel final...', 90);

            const finalBlob = await zip.generateAsync({
                type: 'blob',
                compression: 'DEFLATE',
                compressionOptions: { level: 6 }
            });

            updateProgressModal('¡Completado!', 100);

            const cleanCourseName = (course.nombre || 'Curso').replace(/[^a-zA-Z0-9]/g, '_');
            const cleanPeriodo = cPeriodo.replace(/[^a-zA-Z0-9]/g, '_');
            const fileName = `ANEXO_01_${cleanCourseName}_${cleanPeriodo}.xlsx`;

            const downloadUrl = URL.createObjectURL(finalBlob);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(downloadUrl);

            setTimeout(hideProgressModal, 600);
            showNotification(`¡Excel generado con éxito! (${selectedStudents.length} pestañas creadas)`, 'success');

        } catch (err) {
            console.error(err);
            hideProgressModal();
            showNotification('Error al generar el Excel: ' + err.message, 'danger');
        }
    });

    // ==========================================================================
    // 9. CONSOLIDATED PDF & PRINT HANDLERS
    // ==========================================================================
    btnDownloadPdf.addEventListener('click', async () => {
        const selectedStudents = appState.students.filter(s => s.selected);
        if (selectedStudents.length === 0) {
            showNotification('Selecciona al menos un alumno para generar el PDF', 'danger');
            return;
        }

        showProgressModal('Generando PDF Consolidado...', `Iniciando compilador de fichas (${selectedStudents.length} alumnos)...`, 5);

        try {
            const course = appState.activeCourse || {};
            const cleanCourseName = (course.nombre || 'Curso').replace(/[^a-zA-Z0-9]/g, '_');
            const cleanPeriodo = (inputPeriodo.value.trim() || '2026').replace(/[^a-zA-Z0-9]/g, '_');
            const pdfFileName = `ANEXO_01_Fichas_${cleanCourseName}_${cleanPeriodo}.pdf`;

            // Initialize jsPDF
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                unit: 'mm',
                format: 'a4',
                orientation: 'landscape'
            });

            // Save original zoom and active student
            const origTransform = sheet.style.transform;
            const origMarginBottom = sheet.style.marginBottom;
            const origMarginRight = sheet.style.marginRight;
            const origIndex = appState.activeStudentIndex;

            // Remove preview zoom transform for clean 1:1 render
            sheet.style.transform = 'none';
            sheet.style.marginBottom = '0';
            sheet.style.marginRight = '0';

            // Ensure images use Base64
            const mImg = sheet.querySelector('#doc-logo-minedu') || sheet.querySelector('.doc-logo-img');
            if (mImg && window.LOGO_MINEDU_BASE64) mImg.src = window.LOGO_MINEDU_BASE64;
            const cImg = sheet.querySelector('#doc-logo-cetpro') || sheet.querySelector('.doc-cetpro-logo-img');
            if (cImg && window.LOGO_PEBAL_BANNER_BASE64) cImg.src = window.LOGO_PEBAL_BANNER_BASE64;

            const valEstudiante = sheet.querySelector('#val-estudiante');
            const valDni = sheet.querySelector('#val-dni');
            const highlights = sheet.querySelectorAll('.highlight-empty');
            highlights.forEach(h => h.classList.remove('highlight-empty'));

            // Fixed A4 dimensions
            const a4PixelWidth = 1123;
            const a4PixelHeight = 794;

            for (let i = 0; i < selectedStudents.length; i++) {
                const student = selectedStudents[i];
                const percent = Math.round(10 + ((i + 1) / selectedStudents.length) * 82);
                updateProgressModal(`Renderizando ficha (${i + 1}/${selectedStudents.length}): ${student.name}`, percent);

                if (valEstudiante) valEstudiante.textContent = student.name;
                const tDoc = student.tipoDoc || 'DNI';
                const formattedDoc = tDoc !== 'DNI' ? `${tDoc} ${student.dni || ''}`.trim() : (student.dni || '-');
                if (valDni) valDni.textContent = formattedDoc;

                const canvas = await html2canvas(sheet, {
                    scale: 2,
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: '#ffffff',
                    width: a4PixelWidth,
                    height: a4PixelHeight,
                    logging: false
                });

                const imgData = canvas.toDataURL('image/jpeg', 0.95);

                if (i > 0) {
                    pdf.addPage('a4', 'landscape');
                }
                pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210);
            }

            // Restore preview state
            sheet.style.transform = origTransform;
            sheet.style.marginBottom = origMarginBottom;
            sheet.style.marginRight = origMarginRight;
            appState.activeStudentIndex = origIndex;
            updateLiveStudentPreview();

            updateProgressModal('Guardando archivo PDF consolidado...', 95);
            pdf.save(pdfFileName);

            updateProgressModal('¡Descarga completada!', 100);
            setTimeout(hideProgressModal, 600);
            showNotification(`¡PDF descargado con éxito! (${selectedStudents.length} páginas generadas)`, 'success');

        } catch (err) {
            console.error(err);
            if (sheet) fitZoom();
            updateLiveStudentPreview();
            hideProgressModal();
            showNotification('Error al generar el PDF: ' + err.message, 'danger');
        }
    });

    btnPrint.addEventListener('click', () => {
        const selectedStudents = appState.students.filter(s => s.selected);
        if (selectedStudents.length === 0) {
            showNotification('Selecciona al menos un alumno para imprimir', 'danger');
            return;
        }

        printContainer.innerHTML = '';

        selectedStudents.forEach((student) => {
            const pageClone = sheet.cloneNode(true);
            pageClone.style.transform = 'none';
            pageClone.style.margin = '0';
            pageClone.style.boxShadow = 'none';
            pageClone.classList.add('print-page');

            const highlights = pageClone.querySelectorAll('.highlight-empty');
            highlights.forEach(h => h.classList.remove('highlight-empty'));

            const sName = pageClone.querySelector('#val-estudiante');
            const sDni = pageClone.querySelector('#val-dni');
            const tDoc = student.tipoDoc || 'DNI';
            const formattedDoc = tDoc !== 'DNI' ? `${tDoc} ${student.dni || ''}`.trim() : (student.dni || '-');
            if (sName) sName.textContent = student.name;
            if (sDni) sDni.textContent = formattedDoc;

            const mImg = pageClone.querySelector('#doc-logo-minedu') || pageClone.querySelector('.doc-logo-img');
            if (mImg && window.LOGO_MINEDU_BASE64) mImg.src = window.LOGO_MINEDU_BASE64;
            const cImg = pageClone.querySelector('#doc-logo-cetpro') || pageClone.querySelector('.doc-cetpro-logo-img');
            if (cImg && window.LOGO_PEBAL_BANNER_BASE64) cImg.src = window.LOGO_PEBAL_BANNER_BASE64;

            printContainer.appendChild(pageClone);
        });

        window.print();
    });

    // ==========================================================================
    // 10. ZOOM CONTROLS
    // ==========================================================================
    const applyZoom = () => {
        sheet.style.transform = `scale(${appState.zoomFactor})`;
        zoomLabel.textContent = `${Math.round(appState.zoomFactor * 100)}%`;
        sheet.style.marginBottom = `${Math.max(20, 794 * (appState.zoomFactor - 1) + 40)}px`;
        sheet.style.marginRight = `${Math.max(0, 1123 * (appState.zoomFactor - 1))}px`;
    };

    const fitZoom = () => {
        if (!viewport || viewport.clientWidth === 0) return;
        const viewportWidth = viewport.clientWidth - 40;
        const viewportHeight = viewport.clientHeight - 40;
        const a4Width = 1123;
        const a4Height = 794;

        const scaleX = viewportWidth / a4Width;
        const scaleY = viewportHeight / a4Height;
        appState.zoomFactor = Math.min(scaleX, scaleY);
        appState.zoomFactor = Math.max(0.4, Math.min(1.4, appState.zoomFactor));
        applyZoom();
    };

    btnZoomIn.addEventListener('click', () => {
        appState.zoomFactor = Math.min(1.5, appState.zoomFactor + 0.05);
        applyZoom();
    });
    btnZoomOut.addEventListener('click', () => {
        appState.zoomFactor = Math.max(0.4, appState.zoomFactor - 0.05);
        applyZoom();
    });
    if (btnZoomFit) btnZoomFit.addEventListener('click', fitZoom);
    if (btnZoomReset) btnZoomReset.addEventListener('click', fitZoom);
    window.addEventListener('resize', fitZoom);

    // ==========================================================================
    // 11. HELPERS & NOTIFICATIONS
    // ==========================================================================
    const showProgressModal = (title, status, percent) => {
        progressTitle.textContent = title;
        progressStatus.textContent = status;
        progressBar.style.width = `${percent}%`;
        progressPercent.textContent = `${percent}%`;
        progressModal.style.display = 'flex';
    };

    const updateProgressModal = (status, percent) => {
        progressStatus.textContent = status;
        progressBar.style.width = `${percent}%`;
        progressPercent.textContent = `${percent}%`;
    };

    const hideProgressModal = () => {
        progressModal.style.display = 'none';
    };

    const showNotification = (message, type = 'info') => {
        const existing = document.querySelector('.floating-alert');
        if (existing) existing.remove();

        const alert = document.createElement('div');
        alert.className = `floating-alert floating-${type} no-print`;

        let icon = 'info';
        if (type === 'success') icon = 'check-circle';
        if (type === 'danger') icon = 'alert-triangle';

        alert.innerHTML = `
            <i data-lucide="${icon}"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(alert);
        lucide.createIcons();

        setTimeout(() => alert.classList.add('show'), 10);
        setTimeout(() => {
            alert.classList.remove('show');
            setTimeout(() => alert.remove(), 300);
        }, 3500);
    };

    const escapeHtml = (text) => {
        if (!text) return '';
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    // ==========================================================================
    // 12. INITIAL BOOTSTRAP & SESIÓN INSTITUCIONAL
    // ==========================================================================
    if (window.LOGO_MINEDU_BASE64) {
        const mImg = document.getElementById('doc-logo-minedu');
        if (mImg) mImg.src = window.LOGO_MINEDU_BASE64;
    }
    if (window.LOGO_PEBAL_BANNER_BASE64) {
        const cImg = document.getElementById('doc-logo-cetpro');
        if (cImg) cImg.src = window.LOGO_PEBAL_BANNER_BASE64;
    }

    // Detección automática del Docente según el inicio de sesión institucional
    const usuarioActivo = detectarUsuarioActivo();
    const sessionBar = document.getElementById('user-session-bar');
    const sessionName = document.getElementById('user-session-name');

    if (usuarioActivo) {
        const rawName = String(usuarioActivo.nombre || usuarioActivo.nombre_completo || '').toUpperCase();
        const rawDni = String(usuarioActivo.dni || '').trim().toLowerCase();
        const rol = String(usuarioActivo.rol || '').toUpperCase();

        let docenteEncontrado = findDocente(rawName);
        if (!docenteEncontrado && rawDni) {
            docenteEncontrado = DOCENTES_CATALOGO.find(d => d.key.toLowerCase() === rawDni);
        }

        if (docenteEncontrado && rol === 'DOCENTE_CETPRO') {
            appState.currentDocente = docenteEncontrado.key;
            if (hubSelectDocente) {
                hubSelectDocente.value = docenteEncontrado.key;
                hubSelectDocente.disabled = true; // Bloquear a sus propios cursos
            }
            if (sessionBar && sessionName) {
                sessionBar.style.display = 'inline-flex';
                sessionName.textContent = `Prof. ${docenteEncontrado.nombre} (DNI: ${usuarioActivo.dni || '-'})`;
            }
            const txtActiveDoc = document.getElementById('txt-active-docente-name');
            if (txtActiveDoc) {
                txtActiveDoc.textContent = `Docente: ${docenteEncontrado.nombre}`;
            }
        } else {
            // Perfil Administrador, Secretaría o Dirección General
            if (sessionBar && sessionName) {
                sessionBar.style.display = 'inline-flex';
                sessionName.textContent = `${usuarioActivo.nombre || 'Administración'} (${rol || 'ACTIVO'})`;
            }
            const txtActiveDoc = document.getElementById('txt-active-docente-name');
            if (txtActiveDoc) {
                let uName = usuarioActivo.nombre || 'Administración';
                uName = String(uName).replace(/^Docente:\s*/i, '');
                txtActiveDoc.textContent = `Docente: ${uName}`;
            }
            if (hubSelectDocente) {
                hubSelectDocente.disabled = false; // Libre selección de cualquier docente
            }
        }
    } else {
        if (hubSelectDocente) hubSelectDocente.disabled = false;
    }

    // Control Oficial de Cerrar Sesión (Estilo e integración Dirección General)
    const btnCerrarSesion = document.getElementById('btnCerrarSesion');
    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener('click', () => {
            if (confirm('¿Está seguro de que desea cerrar la sesión de docente?')) {
                if (window.PEBAL_AUTH && typeof window.PEBAL_AUTH.cerrarSesion === 'function') {
                    window.PEBAL_AUTH.cerrarSesion('../../../index.html');
                } else {
                    sessionStorage.removeItem('pebal_usuario');
                    localStorage.removeItem('pebal_usuario');
                    window.location.href = '../../../index.html';
                }
            }
        });
    }

    renderCourseHub();
});
