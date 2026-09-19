/**
 * Aplicativo de Registro y Control de Asistencia
 * CETPRO PEBAL La Inmaculada
 * Docente: Gerson Vilca Ayllon
 */

/**
 * Convierte un texto a Title Case (primera letra de cada palabra con mayúscula)
 */
function toTitleCase(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word.split('-').map(p => p ? p.charAt(0).toUpperCase() + p.slice(1) : '').join('-'))
    .join(' ');
}

// Claves de LocalStorage particionadas por Docente
let currentDocenteKey = 'GERSON';
let currentDocente = null;
let esSupervisor = false;

function getDocenteStorageKeys(docKey) {
  if (!docKey || docKey === 'GERSON') {
    return {
      coursesKey: 'pebal_courses_v1',
      attendanceKey: 'pebal_attendance_v1',
      activeCourseKey: 'pebal_active_course_v1'
    };
  }
  const cleanKey = String(docKey).trim().toUpperCase().replace(/\s+/g, '_');
  return {
    coursesKey: `pebal_courses_${cleanKey}`,
    attendanceKey: `pebal_attendance_${cleanKey}`,
    activeCourseKey: `pebal_active_course_${cleanKey}`
  };
}

// Estado de la Aplicación
let courses = [];
let activeCourseId = null;
let activeDate = '';
let currentSessionMarks = {}; // { studentId: boolean }
let currentSessionIsHoliday = false; // true si la sesión actual es feriado
let currentView = 'attendance'; // 'attendance' | 'history' | 'students'
let allAttendance = {}; // { [courseId]: { [dateStr]: { [studentId]: boolean } } }

// Elementos DOM
const elements = {
  courseTabs: document.getElementById('courseTabs'),
  inputDate: document.getElementById('inputDate'),
  btnToday: document.getElementById('btnToday'),
  sessionStatus: document.getElementById('sessionStatus'),
  studentsTableBody: document.getElementById('studentsTableBody'),
  statTotal: document.getElementById('statTotal'),
  statPresent: document.getElementById('statPresent'),
  statAbsent: document.getElementById('statAbsent'),
  btnSave: document.getElementById('btnSave'),
  btnMarkAll: document.getElementById('btnMarkAll'),
  btnUnmarkAll: document.getElementById('btnUnmarkAll'),
  btnInvert: document.getElementById('btnInvert'),
  btnToggleHoliday: document.getElementById('btnToggleHoliday'),
  holidayBanner: document.getElementById('holidayBanner'),
  btnExportExcel: document.getElementById('btnExportExcel'),
  btnExportPdf: document.getElementById('btnExportPdf'),
  btnExportAllExcel: document.getElementById('btnExportAllExcel'),
  btnExportAllPdf: document.getElementById('btnExportAllPdf'),
  btnBackup: document.getElementById('btnBackup'),
  inputRestore: document.getElementById('inputRestore'),
  activeCourseName: document.getElementById('activeCourseName'),
  activeCourseSchedule: document.getElementById('activeCourseSchedule'),
  toastContainer: document.getElementById('toastContainer'),
  // Vistas
  viewAttendance: document.getElementById('viewAttendance'),
  viewHistory: document.getElementById('viewHistory'),
  viewStudents: document.getElementById('viewStudents'),
  historyTableBody: document.getElementById('historyTableBody'),
  manageStudentsTableBody: document.getElementById('manageStudentsTableBody'),
  btnAddStudent: document.getElementById('btnAddStudent'),
  studentModal: document.getElementById('studentModal'),
  studentForm: document.getElementById('studentForm'),
  modalStudentName: document.getElementById('modalStudentName'),
  modalStudentId: document.getElementById('modalStudentId'),
  modalTitle: document.getElementById('modalTitle'),
  btnCancelStudentModal: document.getElementById('btnCancelStudentModal'),
  btnCloseModal: document.getElementById('btnCloseModal'),
  btnResetData: document.getElementById('btnResetData'),
  // Header e Identidad Docente
  supervisorBadge: document.getElementById('supervisorBadge'),
  normalDocenteBadge: document.getElementById('normalDocenteBadge'),
  selectDocenteSupervisor: document.getElementById('selectDocenteSupervisor'),
  headerDocenteName: document.getElementById('headerDocenteName')
};

/**
 * Obtener la fecha local actual en formato YYYY-MM-DD
 */
function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formatear fecha YYYY-MM-DD a DD/MM/YYYY
 */
function formatDateToDisplay(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

/**
 * Muestra notificación Toast en la pantalla
 */
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  elements.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/**
 * Guarda el curso activo actual en localStorage particionado por docente
 */
function saveActiveCourseId(courseId) {
  activeCourseId = courseId;
  const keys = getDocenteStorageKeys(currentDocenteKey);
  if (activeCourseId) {
    localStorage.setItem(keys.activeCourseKey, activeCourseId);
  }
}

/**
 * Carga cursos y asistencias desde LocalStorage o catálogo oficial del docente
 */
function loadData() {
  const docInfo = getDocenteSesion();
  currentDocenteKey = docInfo.key;
  currentDocente = docInfo.docObj;
  const keys = getDocenteStorageKeys(currentDocenteKey);

  const storedCourses = localStorage.getItem(keys.coursesKey);
  if (storedCourses) {
    try {
      courses = JSON.parse(storedCourses);
      // Asegurar compatibilidad de días de clase y depurar nombres con caracteres corruptos
      courses.forEach(c => {
        if (!c.days || c.days.length === 0) {
          c.days = getCourseDays(c);
        }
        if (Array.isArray(c.students)) {
          c.students.forEach(st => {
            if (st && st.name && (st.name.includes('\ufffd') || st.name.includes('\uFFFD') || st.name.includes(''))) {
              st.name = '';
            }
          });
        }
      });
    } catch (e) {
      console.error('Error parseando cursos de localStorage:', e);
      courses = JSON.parse(JSON.stringify((currentDocente && currentDocente.courses) || (typeof INITIAL_COURSES !== 'undefined' ? INITIAL_COURSES : [])));
    }
  } else {
    if (currentDocenteKey === 'GERSON' && typeof INITIAL_COURSES !== 'undefined') {
      courses = JSON.parse(JSON.stringify(INITIAL_COURSES));
    } else if (currentDocente && currentDocente.courses) {
      courses = JSON.parse(JSON.stringify(currentDocente.courses));
    } else if (typeof INITIAL_COURSES !== 'undefined') {
      courses = JSON.parse(JSON.stringify(INITIAL_COURSES));
    } else {
      courses = [];
    }
    saveCourses();
  }

  // Obtener y ordenar siempre los alumnos oficiales mediante window.PEBAL_ALUMNOS.getAlumnosPorCurso(course.id)
  courses.forEach(course => {
    cargarAlumnosDeCurso(course);
    if (currentDocente) {
      course.teacher = toTitleCase(course.teacher || currentDocente.nombre);
    }
  });
  saveCourses();

  const storedAttendance = localStorage.getItem(keys.attendanceKey);
  if (storedAttendance) {
    try {
      allAttendance = JSON.parse(storedAttendance);
    } catch (e) {
      console.error('Error parseando asistencia de localStorage:', e);
      allAttendance = {};
    }
  } else {
    allAttendance = {};
  }

  // Integrar el historial inicial solo para Gerson si no existían
  if (currentDocenteKey === 'GERSON' && typeof INITIAL_ATTENDANCE !== 'undefined') {
    let hasNewData = false;
    for (const cId in INITIAL_ATTENDANCE) {
      if (!allAttendance[cId]) {
        allAttendance[cId] = {};
        hasNewData = true;
      }
      for (const dStr in INITIAL_ATTENDANCE[cId]) {
        if (!allAttendance[cId][dStr]) {
          allAttendance[cId][dStr] = { ...INITIAL_ATTENDANCE[cId][dStr] };
          hasNewData = true;
        }
      }
    }
    if (hasNewData) {
      saveAllAttendance();
    }
  }

  // Sincronizar asistencia perfecta (100%) para Jenny Morocco (ALU-092) en OFIMÁTICA MIE-VIE
  if (currentDocenteKey === 'GERSON' && allAttendance && allAttendance['ofi_mie_vie']) {
    let changed = false;
    for (const dStr in allAttendance['ofi_mie_vie']) {
      const session = allAttendance['ofi_mie_vie'][dStr];
      if (session && typeof session === 'object' && session !== 'FERIADO') {
        if (session['ALU-092'] !== true) {
          session['ALU-092'] = true;
          changed = true;
        }
      }
    }
    // Remover marcas previas en Excel si las hubiere
    if (allAttendance['excel_mar_jue']) {
      for (const dStr in allAttendance['excel_mar_jue']) {
        const session = allAttendance['excel_mar_jue'][dStr];
        if (session && typeof session === 'object' && session['ALU-092'] !== undefined) {
          delete session['ALU-092'];
          changed = true;
        }
      }
    }
    if (changed) {
      saveAllAttendance();
    }
  }

  const storedActiveCourse = localStorage.getItem(keys.activeCourseKey);
  if (storedActiveCourse && courses.some(c => c.id === storedActiveCourse)) {
    activeCourseId = storedActiveCourse;
  } else {
    activeCourseId = courses[0] ? courses[0].id : null;
  }
}

function saveCourses() {
  const keys = getDocenteStorageKeys(currentDocenteKey);
  localStorage.setItem(keys.coursesKey, JSON.stringify(courses));
}

// ── PUENTE 1: Sincronización del Padrón de Alumnos desde Secretaría ─────────────────
/**
 * Consulta PEBAL_CONECTOR.getMatriculas() y actualiza window.PEBAL_ALUMNOS en memoria
 * con los alumnos más recientes registrados por Secretaría en Google Sheets.
 * Operación en background — no bloquea la UI.
 */
function sincronizarPadronDesdeSecretaria() {
  if (!window.PEBAL_CONECTOR || typeof window.PEBAL_CONECTOR.getMatriculas !== 'function') return;
  if (!window.PEBAL_ALUMNOS || typeof window.PEBAL_ALUMNOS.getAllAlumnos !== 'function') return;

  window.PEBAL_CONECTOR.getMatriculas('2026-II').then(res => {
    if (!res || res.status !== 'success' || !Array.isArray(res.students) || res.students.length === 0) return;
    if (res.modoOffline) return;

    const matriculas = res.students;
    if (!window.ALUMNOS_CATALOGO || !Array.isArray(window.ALUMNOS_CATALOGO)) return;

    // Helper inteligente para resolver el cursoId normalizado por nombre, días y turnos
    function resolverCursoId(cursoTxt, docenteTxt) {
      if (!cursoTxt) return '';
      const cNorm = String(cursoTxt || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const dNorm = String(docenteTxt || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

      if (window.PEBAL_DOCENTES && typeof window.PEBAL_DOCENTES.getAllCourses === 'function') {
        const allCourses = window.PEBAL_DOCENTES.getAllCourses();
        // 1. Coincidencia exacta de ID
        let mMatch = allCourses.find(c => c.id.toUpperCase() === cNorm);
        if (mMatch) return mMatch.id;

        // 2. Filtrar cursos candidatos del docente si se especificó
        let candidateCourses = allCourses;
        if (dNorm) {
          const docMatches = allCourses.filter(c => {
            const cTeacher = (c.teacher || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const cKey = (c.docenteKey || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return cTeacher.includes(dNorm) || dNorm.includes(cTeacher) || (cKey && dNorm.includes(cKey));
          });
          if (docMatches.length > 0) {
            candidateCourses = docMatches;
          }
        }

        // 3. Filtrar por coincidencia de nombre de curso o programa
        const cWords = cNorm.split(/[\s\-_,()]+/).filter(w => w.length > 2);
        const nameMatches = candidateCourses.filter(c => {
          const cName = (c.name || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          const cLabel = (c.label || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          const cProgram = (c.program || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          const cCombined = `${cName} ${cLabel} ${cProgram} ${c.id.toUpperCase()}`;

          if (cName.includes(cNorm) || cNorm.includes(cName)) return true;
          if (cProgram.includes(cNorm) || cNorm.includes(cProgram)) return true;
          return cWords.some(w => cCombined.includes(w));
        });

        const pool = (nameMatches.length > 0) ? nameMatches : candidateCourses;

        // 4. Detección por Horarios Específicos (ej: 8:30, 9:00, etc.)
        if (/(8:30|8\.30|830|8_30)/.test(cNorm)) {
          const match830 = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return /(8:30|8\.30|8_30)/.test(cText);
          });
          if (match830) return match830.id;
        }

        if (/(9:00|9AM|9\.00|9_00)/.test(cNorm)) {
          const match9 = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return /(9AM|9:00|9\.00|9_00)/.test(cText);
          });
          if (match9) return match9.id;
        }

        // 5. Detección por Nivel / Sección (ej: 2, II, BASICO)
        const esNivel2 = /\b(2|II|SEGUNDO)\b/.test(cNorm) || cNorm.includes('-2');
        const esBasico = /\b(BASICO|1|I|PRIMERO)\b/.test(cNorm);

        if (esNivel2) {
          const match2 = pool.find(c => {
            const cText = `${c.name || ''} ${c.id || ''} ${c.label || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return /(-2|\b2\b|\bII\b)/.test(cText);
          });
          if (match2) return match2.id;
        }

        if (esBasico) {
          const matchBas = pool.find(c => {
            const cText = `${c.name || ''} ${c.id || ''} ${c.label || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return /\b(BASICO|1|I)\b/.test(cText) && !/(-2|\b2\b|\bII\b)/.test(cText);
          });
          if (matchBas) return matchBas.id;
        }

        // 6. Detección Inteligente de Días de Semana
        const esSabado = /\b(SAB|SABADO|SABADOS|SATURDAY)\b/.test(cNorm);
        const esMierVier = /\b(MIE|MIER|MIERCOLES|VIE|VIER|VIERNES)\b/.test(cNorm);
        const esMarJue = /\b(MAR|MARTES|JUE|JUEV|JUEVES)\b/.test(cNorm);
        const esLun = /\b(LUN|LUNES)\b/.test(cNorm);

        if (esSabado) {
          const matchSab = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return (c.days && c.days.includes(6)) || /\b(SAB|SABADO|SABADOS)\b/.test(cText);
          });
          if (matchSab) return matchSab.id;
        }

        if (esMierVier) {
          const matchMV = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return (c.days && (c.days.includes(3) || c.days.includes(5))) || /\b(MIE|MIERCOLES|VIE|VIERNES)\b/.test(cText);
          });
          if (matchMV) return matchMV.id;
        }

        if (esMarJue) {
          const matchMJ = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return (c.days && (c.days.includes(2) || c.days.includes(4))) || /\b(MAR|MARTES|JUE|JUEVES)\b/.test(cText);
          });
          if (matchMJ) return matchMJ.id;
        }

        if (esLun) {
          const matchLun = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return (c.days && c.days.includes(1)) || /\b(LUN|LUNES)\b/.test(cText);
          });
          if (matchLun) return matchLun.id;
        }

        // 7. Detección por Turnos (Mañana, Noche)
        const esManana = /\b(MANANA|MATUTINO)\b/.test(cNorm);
        const esNoche = /\b(NOCHE|NOCTURNO)\b/.test(cNorm);

        if (esManana) {
          const matchManana = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return /\b(MANANA|MATUTINO|AM)\b/.test(cText);
          });
          if (matchManana) return matchManana.id;
        }

        if (esNoche) {
          const matchNoche = pool.find(c => {
            const cText = `${c.schedule || ''} ${c.label || ''} ${c.name || ''} ${c.id || ''}`.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return /\b(NOCHE|NOCTURNO|5:30|5\.30|PM)\b/.test(cText);
          });
          if (matchNoche) return matchNoche.id;
        }

        if (nameMatches.length > 0) return nameMatches[0].id;
        if (candidateCourses.length > 0) return candidateCourses[0].id;
      }
      return cursoTxt;
    }

    let cambiosDetectados = 0;
    const mapaAlumnosPorDni = new Map();
    const mapaAlumnosPorId = new Map();
    window.ALUMNOS_CATALOGO.forEach(a => {
      if (a.dni) mapaAlumnosPorDni.set(String(a.dni).trim(), a);
      if (a.id) mapaAlumnosPorId.set(String(a.id).trim(), a);
    });

    matriculas.forEach(m => {
      const dni = String(m.dni || m.DNI_ESTUDIANTE || '').trim();
      const id = String(m.id || m.ID_MATRICULA || '').trim();
      const nom = String(m.apellidosNombres || m.APELLIDOS_NOMBRES || `${m.apellidos || ''} ${m.nombres || ''}`).trim();
      const cNom = String(m.curso || m.CURSO_PROGRAMA || '').trim();
      const dNom = String(m.docente || m.DOCENTE || '').trim();
      const cId = resolverCursoId(cNom, dNom);

      // Buscar si el alumno ya existe por DNI o por ID
      let alumnoExistente = null;
      if (dni && mapaAlumnosPorDni.has(dni)) {
        alumnoExistente = mapaAlumnosPorDni.get(dni);
      } else if (id && mapaAlumnosPorId.has(id)) {
        alumnoExistente = mapaAlumnosPorId.get(id);
      }

      const esCorrupto = (str) => {
        if (!str || typeof str !== 'string') return false;
        return str.includes('\ufffd') || str.includes('\uFFFD') || str.includes('');
      };

      if (alumnoExistente) {
        // ACTUALIZACIÓN: si Secretaría editó datos del alumno, actualizarlos en memoria
        let huboCambio = false;
        if (nom && !esCorrupto(nom) && alumnoExistente.apellidosNombres !== nom) {
          alumnoExistente.apellidosNombres = nom;
          huboCambio = true;
        }

        // REGLA UNIVERSAL: Si el alumno ya pertenece legítimamente a un curso de este docente,
        // no sobrescribir su cursoId por una coincidencia genérica
        if (cId && alumnoExistente.cursoId !== cId) {
          const allCoursesList = (window.PEBAL_DOCENTES && typeof window.PEBAL_DOCENTES.getAllCourses === 'function')
            ? window.PEBAL_DOCENTES.getAllCourses()
            : [];
          const cursoActual = allCoursesList.find(c => c.id === alumnoExistente.cursoId);
          const cursoNuevo = allCoursesList.find(c => c.id === cId);

          if (cursoActual && cursoNuevo) {
            const docenteActual = (cursoActual.teacher || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const docenteNuevo = (cursoNuevo.teacher || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const mismoDocente = docenteActual === docenteNuevo || (dNom && docenteActual.includes(dNom));

            const nombreBaseActual = (cursoActual.name || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const nombreBaseNuevo = (cursoNuevo.name || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const mismoNombreBase = nombreBaseActual === nombreBaseNuevo;

            // Verificar si el texto de secretaría especifica explícitamente el día/horario o un curso distinto
            const cNomUpper = cNom.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const tieneDetalleHorario = /\b(SAB|SABADO|MIER|VIER|MAR|JUE|LUN|MANANA|TARDE|NOCHE)\b/.test(cNomUpper);

            if (mismoDocente && mismoNombreBase && !tieneDetalleHorario) {
              // Preservar el grupo/horario específico actual del estudiante (ej: no mover alumnos de Sábados a Miér-Vier por un simple "OFIMÁTICA")
            } else {
              alumnoExistente.cursoId = cId;
              huboCambio = true;
            }
          } else {
            alumnoExistente.cursoId = cId;
            huboCambio = true;
          }
        }
        if (cNom && !esCorrupto(cNom) && alumnoExistente.cursoNombre !== cNom) {
          alumnoExistente.cursoNombre = cNom;
          huboCambio = true;
        }
        if (dNom && !esCorrupto(dNom) && alumnoExistente.docenteNombre !== dNom) {
          alumnoExistente.docenteNombre = dNom;
          huboCambio = true;
        }
        if (m.celular && alumnoExistente.celular !== String(m.celular).trim()) {
          alumnoExistente.celular = String(m.celular).trim();
          huboCambio = true;
        }
        if (m.recibo && alumnoExistente.recibo !== String(m.recibo).trim()) {
          alumnoExistente.recibo = String(m.recibo).trim();
          huboCambio = true;
        }
        if (huboCambio) cambiosDetectados++;
      } else if (nom && !esCorrupto(nom)) {
        // ALUMNO NUEVO: agregar al catálogo oficial en memoria
        const nuevoAlumno = {
          id: id || ('SEC-' + (dni || Math.random().toString(36).substr(2, 6))),
          dni: dni,
          apellidosNombres: nom,
          cursoId: cId || cNom,
          cursoNombre: cNom,
          docenteKey: '',
          docenteNombre: dNom,
          recibo: String(m.recibo || m.NUM_RECIBO || '').trim(),
          monto: String(m.monto || m.MONTO || '100').trim(),
          celular: String(m.celular || m.CELULAR || '').trim()
        };

        window.ALUMNOS_CATALOGO.push(nuevoAlumno);
        if (dni) mapaAlumnosPorDni.set(dni, nuevoAlumno);
        if (nuevoAlumno.id) mapaAlumnosPorId.set(nuevoAlumno.id, nuevoAlumno);
        cambiosDetectados++;
      }
    });

    if (cambiosDetectados > 0) {
      console.log(`✅ Sincronización Total Asistencia: ${cambiosDetectados} cambios/actualizaciones aplicados desde Secretaría.`);
      // Recargar alumnos de todos los cursos para reflejar altas y modificaciones
      courses.forEach(course => cargarAlumnosDeCurso(course));
      saveCourses();
      renderCourseTabs();
      updateCourseHeader();
      loadSessionForDate(activeDate);
      if (typeof renderStudentsTable === 'function') renderStudentsTable();
      if (currentView === 'history' && typeof renderHistory === 'function') renderHistory();
      if (currentView === 'students' && typeof renderManageStudents === 'function') renderManageStudents();
    }
  }).catch(e => {
    console.warn('Advertencia al sincronizar padrón en Asistencia:', e.message);
  });
}
// ──────────────────────────────────────────────────────────────────────────────────────

function saveAllAttendance() {
  const keys = getDocenteStorageKeys(currentDocenteKey);
  localStorage.setItem(keys.attendanceKey, JSON.stringify(allAttendance));
}

// ── PUENTE 2: Sincronización bidireccional con Google Sheets (Descarga a LocalStorage) ─
/**
 * Descarga las asistencias registradas en Google Sheets y las fusiona en el localStorage
 * del equipo actual, logrando sincronización total entre múltiples computadoras.
 * @param {boolean} silencioso - true para ejecuciones automáticas en background
 */
async function sincronizarAsistenciasDesdeNube(silencioso = false) {
  if (!navigator.onLine) {
    if (!silencioso) {
      showToast('Modo sin conexión: trabajando con registros locales.', 'info');
    }
    return { status: 'offline' };
  }

  if (!window.PEBAL_CONECTOR || typeof window.PEBAL_CONECTOR.getAsistencias !== 'function') {
    if (!silencioso) {
      showToast('Conector a Google Sheets no disponible.', 'error');
    }
    return { status: 'error', message: 'Conector no disponible' };
  }

  try {
    const res = await window.PEBAL_CONECTOR.getAsistencias();
    if (!res || res.status === 'error' || !Array.isArray(res.asistencias)) {
      if (!silencioso) {
        showToast(res && res.error ? `Aviso de sincronización: ${res.error}` : 'No se recibieron datos de la nube.', 'error');
      }
      return res;
    }

    const asistenciasRemotas = res.asistencias;
    if (asistenciasRemotas.length === 0) {
      if (!silencioso) {
        showToast('No hay asistencias registradas en la nube aún.', 'info');
      }
      return { status: 'success', total: 0 };
    }

    // Identificar docente en sesión activa
    const docente = typeof getDocenteSesion === 'function' ? getDocenteSesion() : { nombre: 'GERSON VILCA AYLLON', dni: '46997151', key: 'GERSON' };
    const docDni = String(docente.dni || '').trim().replace(/\D/g, '');
    const docNombreNorm = String(docente.nombre || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const docKey = String(docente.key || '').toUpperCase().trim();

    // Asegurar que courses tiene alumnos cargados
    courses.forEach(c => cargarAlumnosDeCurso(c));

    let marcasAplicadas = 0;

    // Normalizar fechas a formato YYYY-MM-DD
    function normalizarFecha(f) {
      if (!f) return '';
      const str = String(f).trim();
      if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
        return str.substring(0, 10);
      }
      if (/^\d{1,2}\/\d{1,2}\/\d{4}/.test(str)) {
        const p = str.split('/');
        return `${p[2]}-${p[1].padStart(2, '0')}-${p[0].padStart(2, '0')}`;
      }
      try {
        const d = new Date(str);
        if (!isNaN(d.getTime())) {
          const y = d.getFullYear();
          const m = String(d.getMonth() + 1).padStart(2, '0');
          const day = String(d.getDate()).padStart(2, '0');
          return `${y}-${m}-${day}`;
        }
      } catch (e) {}
      return str;
    }

    // Buscar estudiante dentro de la lista de un curso
    function matchEstudiante(r, students) {
      const rDni = String(r.estudianteDni || '').trim().replace(/\D/g, '');
      const rId = String(r.estudianteId || '').trim();
      const rNom = String(r.estudianteNombre || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

      if (rDni) {
        const sDni = students.find(s => {
          const sd = String(s.dni || '').trim().replace(/\D/g, '');
          return sd && sd === rDni;
        });
        if (sDni) return sDni;
      }
      if (rId) {
        const sId = students.find(s => String(s.id).trim() === rId || (s.legacyId && String(s.legacyId).trim() === rId));
        if (sId) return sId;
      }
      if (rNom) {
        const sNom = students.find(s => {
          const sn = String(s.name || s.apellidosNombres || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
          return sn && (sn === rNom || sn.includes(rNom) || rNom.includes(sn));
        });
        if (sNom) return sNom;
      }
      return null;
    }

    asistenciasRemotas.forEach(r => {
      // 1. Filtrar si pertenece al docente activo (si el registro remoto tiene docente)
      const rDocDni = String(r.docenteDni || '').trim().replace(/\D/g, '');
      const rDocNom = String(r.docenteNombre || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

      if (rDocDni || rDocNom) {
        let coincideDoc = false;
        if (docDni && rDocDni && docDni === rDocDni) coincideDoc = true;
        else if (docNombreNorm && rDocNom && (docNombreNorm.includes(rDocNom) || rDocNom.includes(docNombreNorm))) coincideDoc = true;
        else if (docKey && rDocNom.includes(docKey)) coincideDoc = true;

        if (!coincideDoc) return; // Pertenece a otro docente
      }

      // 2. Normalizar fecha
      const dateStr = normalizarFecha(r.fecha);
      if (!dateStr || dateStr.length !== 10) return;

      // 3. Filtrar cursos candidatos de este docente
      const rCursoNom = String(r.curso || r.cursoNombre || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const rCursoId = String(r.cursoId || '').toLowerCase().trim();

      let candidateCourses = courses.filter(c => {
        if (rCursoId && c.id.toLowerCase() === rCursoId) return true;
        const cNom = String(c.name || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        if (rCursoNom && (cNom === rCursoNom || cNom.includes(rCursoNom) || rCursoNom.includes(cNom))) return true;
        return false;
      });

      if (candidateCourses.length === 0) {
        candidateCourses = courses;
      }

      const estado = String(r.estado || '').toUpperCase().trim();

      // 4. Si es FERIADO
      if (estado === 'FERIADO') {
        const cursosDelDia = candidateCourses.filter(c => isCourseScheduledForDate(c, dateStr));
        const cursosAfectados = cursosDelDia.length > 0 ? cursosDelDia : candidateCourses;
        cursosAfectados.forEach(c => {
          if (!allAttendance[c.id]) allAttendance[c.id] = {};
          allAttendance[c.id][dateStr] = 'FERIADO';
          marcasAplicadas++;
        });
        return;
      }

      // 5. Buscar estudiante en los cursos candidatos
      let targetCourse = null;
      let targetStudent = null;

      for (const c of candidateCourses) {
        const st = matchEstudiante(r, c.students || []);
        if (st) {
          targetCourse = c;
          targetStudent = st;
          if (isCourseScheduledForDate(c, dateStr)) break;
        }
      }

      if (targetCourse && targetStudent) {
        const cId = targetCourse.id;
        if (!allAttendance[cId]) allAttendance[cId] = {};
        if (!allAttendance[cId][dateStr] || allAttendance[cId][dateStr] === 'FERIADO') {
          allAttendance[cId][dateStr] = {};
        }

        const esPresente = (estado === 'PRESENTE' || estado === 'P' || estado === 'T' || estado === true);
        allAttendance[cId][dateStr][targetStudent.id] = esPresente;
        if (targetStudent.legacyId) {
          allAttendance[cId][dateStr][targetStudent.legacyId] = esPresente;
        }
        marcasAplicadas++;
      }
    });

    // Guardar inmediatamente en localStorage
    saveAllAttendance();

    // Refrescar vistas
    loadSessionForDate(activeDate);
    renderCourseTabs();
    if (currentView === 'history' && typeof renderHistory === 'function') renderHistory();
    if (currentView === 'students' && typeof renderManageStudents === 'function') renderManageStudents();

    if (!silencioso) {
      showToast('☁️ Asistencias sincronizadas con Google Sheets', 'success');
    } else {
      console.log(`☁️ Asistencias sincronizadas desde la nube: ${marcasAplicadas} marcas aplicadas.`);
    }

    return { status: 'success', marcasAplicadas };
  } catch (err) {
    console.warn('Error al sincronizar asistencias desde Google Sheets:', err);
    if (!silencioso) {
      showToast('Error de sincronización con la nube: ' + err.message, 'error');
    }
    return { status: 'error', error: err.message };
  }
}

/**
 * Obtiene los alumnos oficiales asignados a un curso desde el catálogo maestro (window.PEBAL_ALUMNOS)
 * @param {string} courseId - ID del curso (ej: 'excel_mar_jue', 'curso_cecilia_panader_a_2')
 * @returns {Array} Lista de alumnos con formato normalizado { id, name, dni, apellidosNombres, ... }
 */
function getAlumnosDeCurso(courseId) {
  if (!courseId) return [];
  if (window.PEBAL_ALUMNOS && typeof window.PEBAL_ALUMNOS.getAlumnosPorCurso === 'function') {
    const rawList = window.PEBAL_ALUMNOS.getAlumnosPorCurso(courseId);
    if (Array.isArray(rawList) && rawList.length > 0) {
      return rawList.map((a, idx) => {
        const studentObj = {
          id: a.id || (idx + 1),
          name: toTitleCase(a.apellidosNombres || a.name || ''),
          apellidosNombres: toTitleCase(a.apellidosNombres || a.name || ''),
          dni: a.dni || '',
          recibo: a.recibo || '',
          monto: a.monto || '',
          celular: a.celular || '',
          cursoId: a.cursoId || courseId,
          cursoNombre: a.cursoNombre || ''
        };
        // Compatibilidad hacia atrás con marcas numéricas de Gerson en initial_data si existieran
        if (typeof INITIAL_COURSES !== 'undefined') {
          const initCourse = INITIAL_COURSES.find(ic => ic.id === courseId);
          if (initCourse && Array.isArray(initCourse.students)) {
            const cleanName = studentObj.name.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const matchInit = initCourse.students.find(s => {
              const sClean = String(s.name || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
              return sClean === cleanName || sClean.includes(cleanName) || cleanName.includes(sClean);
            });
            if (matchInit) {
              studentObj.legacyId = matchInit.id;
            }
          }
        }
        return studentObj;
      }).sort((a, b) => a.name.localeCompare(b.name, 'es'));
    }
  }
  return [];
}

/**
 * Asegura que los alumnos del curso se obtengan llamando a window.PEBAL_ALUMNOS.getAlumnosPorCurso(curso.id)
 */
function cargarAlumnosDeCurso(course) {
  if (!course) return [];
  if (window.PEBAL_ALUMNOS && typeof window.PEBAL_ALUMNOS.getAlumnosPorCurso === 'function') {
    const alumnosOficiales = getAlumnosDeCurso(course.id);
    if (alumnosOficiales && alumnosOficiales.length > 0) {
      course.students = alumnosOficiales;
    }
  }
  if (!Array.isArray(course.students)) {
    course.students = [];
  }
  return course.students;
}

/**
 * Retorna el objeto del curso activo y asegura sus alumnos oficiales
 */
function getActiveCourse() {
  const course = courses.find(c => c.id === activeCourseId) || courses[0];
  if (course) {
    cargarAlumnosDeCurso(course);
  }
  return course;
}

/**
 * Obtener el día de la semana de una fecha YYYY-MM-DD sin desfase horario
 * 0 = Domingo, 1 = Lunes, 2 = Martes, 3 = Miércoles, 4 = Jueves, 5 = Viernes, 6 = Sábado
 */
function getDayOfWeekFromDateString(dateStr) {
  if (!dateStr) return new Date().getDay();
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3) return new Date().getDay();
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.getDay();
}

/**
 * Detecta los días de la semana (0=Dom, 1=Lun, ..., 6=Sáb) en que se dicta un curso.
 * Soporta configuración explícita (course.days) y análisis semántico de texto del horario/nombre.
 * Esto permite adaptarse automáticamente a cualquier horario y profesor futuro.
 */
function getCourseDays(course) {
  if (!course) return [];
  if (Array.isArray(course.days) && course.days.length > 0) {
    return course.days;
  }

  // Analizar el texto del horario, etiqueta y nombre eliminando tildes
  const text = `${course.schedule || ''} ${course.label || ''} ${course.name || ''}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // Rangos comunes continuos
  if (/lunes\s+a\s+viernes/.test(text)) return [1, 2, 3, 4, 5];
  if (/lunes\s+a\s+sabado/.test(text)) return [1, 2, 3, 4, 5, 6];

  const daysSet = new Set();
  if (/\blun(es)?\b/.test(text)) daysSet.add(1);
  if (/\bmar(tes)?\b/.test(text)) daysSet.add(2);
  if (/\bmie(rcoles)?\b/.test(text)) daysSet.add(3);
  if (/\bjue(ves)?\b/.test(text)) daysSet.add(4);
  if (/\bvie(rnes)?\b/.test(text)) daysSet.add(5);
  if (/\bsab(ado|ados)?\b/.test(text)) daysSet.add(6);
  if (/\bdom(ingo|ingos)?\b/.test(text)) daysSet.add(0);

  return Array.from(daysSet);
}

/**
 * Verifica si un curso tiene clase en la fecha especificada
 */
function isCourseScheduledForDate(course, dateStr) {
  if (!course || !dateStr) return false;
  const dayOfWeek = getDayOfWeekFromDateString(dateStr);
  const courseDays = getCourseDays(course);
  return courseDays.includes(dayOfWeek);
}

/**
 * Reordena los cursos para la fecha dada, colocando en PRIMER LUGAR ("anteponer")
 * aquel o aquellos cursos que tienen clase ese día de la semana.
 */
function prioritizeCoursesForDate(dateStr) {
  if (!dateStr || !Array.isArray(courses) || courses.length === 0) return;
  const dayOfWeek = getDayOfWeekFromDateString(dateStr);

  // Ordenamiento estable: los cursos que coinciden con el día van primero
  courses.sort((a, b) => {
    const aHasClass = getCourseDays(a).includes(dayOfWeek);
    const bHasClass = getCourseDays(b).includes(dayOfWeek);
    if (aHasClass && !bHasClass) return -1;
    if (!aHasClass && bHasClass) return 1;
    return 0;
  });
}

/**
 * Maneja el cambio de fecha: antepone el curso que corresponda a esa fecha
 * y lo selecciona automáticamente en la vista principal.
 */
function handleDateChange(newDateStr, shouldAutoSelectCourse = true) {
  if (!newDateStr) return;
  activeDate = newDateStr;

  // 1. Anteponer en las pestañas el curso que corresponda a esta fecha
  prioritizeCoursesForDate(newDateStr);

  // 2. Si hay un curso programado para este día, seleccionarlo automáticamente
  const matchingCourse = courses.find(c => isCourseScheduledForDate(c, newDateStr));
  if (matchingCourse && (shouldAutoSelectCourse || !isCourseScheduledForDate(getActiveCourse(), newDateStr))) {
    saveActiveCourseId(matchingCourse.id);
    cargarAlumnosDeCurso(matchingCourse);
  }

  // 3. Renderizar vista actualizada
  renderCourseTabs();
  updateCourseHeader();
  loadSessionForDate(newDateStr);
  if (currentView === 'history') renderHistory();
  if (currentView === 'students') renderManageStudents();
}

/**
 * Renderiza las pestañas de selección de curso con orden prioritario y distintivos visuales
 */
function renderCourseTabs() {
  elements.courseTabs.innerHTML = '';
  const today = getTodayDateString();
  const isToday = activeDate === today;

  courses.forEach(course => {
    const hasClassOnActiveDate = isCourseScheduledForDate(course, activeDate);
    const btn = document.createElement('button');
    btn.className = `course-tab-btn ${course.id === activeCourseId ? 'active' : ''}`;
    
    let badgeHtml = '';
    if (hasClassOnActiveDate) {
      const badgeText = isToday ? 'Toca hoy' : 'Tiene clase';
      badgeHtml = `<span class="course-tab-badge">${badgeText}</span>`;
    }

    btn.innerHTML = `
      <span class="course-tab-title">${course.name} ${badgeHtml}</span>
      <span class="course-tab-schedule">${course.schedule}</span>
    `;
    btn.addEventListener('click', () => {
      if (activeCourseId !== course.id) {
        saveActiveCourseId(course.id);
        cargarAlumnosDeCurso(course);
        renderCourseTabs();
        updateCourseHeader();
        loadSessionForDate(activeDate);
        if (currentView === 'history') renderHistory();
        if (currentView === 'students') renderManageStudents();
      }
    });
    elements.courseTabs.appendChild(btn);
  });
}

/**
 * Actualiza el encabezado con los datos del curso activo
 */
function updateCourseHeader() {
  const course = getActiveCourse();
  if (course) {
    elements.activeCourseName.textContent = course.name;
    elements.activeCourseSchedule.textContent = `${course.schedule} | Periodo: ${course.period} | Docente: ${toTitleCase(course.teacher)}`;
  } else {
    if (elements.activeCourseName) elements.activeCourseName.textContent = 'Sin cursos asignados';
    if (elements.activeCourseSchedule) elements.activeCourseSchedule.textContent = 'Consulte con Secretaría o Administración la asignación de talleres.';
  }
}

/**
 * Carga o inicializa la sesión para la fecha dada
 */
function loadSessionForDate(dateStr) {
  activeDate = dateStr;
  elements.inputDate.value = dateStr;

  const course = getActiveCourse();
  if (!course) return;

  const courseAttendance = allAttendance[course.id] || {};
  const existingSession = courseAttendance[dateStr];

  currentSessionMarks = {};
  const officialHolidayName = (typeof OFFICIAL_HOLIDAYS_2026 !== 'undefined' && OFFICIAL_HOLIDAYS_2026[dateStr]) 
    ? OFFICIAL_HOLIDAYS_2026[dateStr] 
    : null;

  if (existingSession === 'FERIADO') {
    // Sesión registrada como FERIADO
    currentSessionIsHoliday = true;
    elements.sessionStatus.className = 'session-status editing';
    elements.sessionStatus.innerHTML = `Modificando sesión (${formatDateToDisplay(dateStr)}) [FERIADO]`;
    if (elements.holidayBanner) {
      elements.holidayBanner.style.display = 'block';
      elements.holidayBanner.innerHTML = `Esta sesión está registrada como <strong>FERIADO</strong>${officialHolidayName ? ` (${officialHolidayName})` : ''}. En los reportes oficiales se generará la columna rotulada verticalmente como <strong>FERIADO</strong>.`;
    }
    if (elements.btnToggleHoliday) elements.btnToggleHoliday.textContent = 'Quitar Feriado (Clase Normal)';
  } else if (existingSession && typeof existingSession === 'object') {
    // Sesión existente con marcas normales
    currentSessionIsHoliday = false;
    elements.sessionStatus.className = 'session-status editing';
    elements.sessionStatus.innerHTML = `Modificando sesión registrada (${formatDateToDisplay(dateStr)})`;
    if (officialHolidayName && elements.holidayBanner) {
      elements.holidayBanner.style.display = 'block';
      elements.holidayBanner.innerHTML = `<strong>Calendarización Oficial:</strong> Esta fecha coincide con: <strong>${officialHolidayName}</strong>. Si deseas registrarla como día no laborable, presiona <strong>"Declarar Feriado"</strong>.`;
    } else if (elements.holidayBanner) {
      elements.holidayBanner.style.display = 'none';
    }
    if (elements.btnToggleHoliday) elements.btnToggleHoliday.textContent = 'Declarar Feriado';
    (course.students || []).forEach((student, sIdx) => {
      currentSessionMarks[student.id] = existingSession[student.id] === true ||
        (existingSession[student.id] === undefined && existingSession[sIdx + 1] === true) ||
        (existingSession[student.id] === undefined && student.legacyId !== undefined && existingSession[student.legacyId] === true);
    });
  } else {
    // Sesión nueva
    elements.sessionStatus.className = 'session-status new';
    elements.sessionStatus.innerHTML = `Nueva sesión (${formatDateToDisplay(dateStr)})`;
    if (officialHolidayName) {
      currentSessionIsHoliday = true; // Detectar y sugerir automáticamente feriado
      if (elements.holidayBanner) {
        elements.holidayBanner.style.display = 'block';
        elements.holidayBanner.innerHTML = `<strong>Fecha de Feriado Oficial:</strong> Según la calendarización del PEBAL, hoy es <strong>${officialHolidayName}</strong>. Esta sesión está preseleccionada como <strong>FERIADO</strong>. Presiona "Guardar Asistencia" para registrarla.`;
      }
      if (elements.btnToggleHoliday) elements.btnToggleHoliday.textContent = 'Cambiar a Clase Normal';
    } else {
      currentSessionIsHoliday = false;
      if (elements.holidayBanner) elements.holidayBanner.style.display = 'none';
      if (elements.btnToggleHoliday) elements.btnToggleHoliday.textContent = 'Declarar Feriado';
    }
    (course.students || []).forEach(student => {
      currentSessionMarks[student.id] = false;
    });
  }

  renderAttendanceTable();
  updateLiveStats();
}

/**
 * Renderiza la tabla de alumnos y sus marcas de asistencia
 */
function renderAttendanceTable() {
  const course = getActiveCourse();
  if (!course) return;

  elements.studentsTableBody.innerHTML = '';
  const students = course.students || [];

  if (students.length === 0) {
    elements.studentsTableBody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align: center; padding: 2rem; color: var(--text-muted);">
          No hay alumnos registrados en este curso. Puedes agregarlos en la pestaña "Gestionar Alumnos".
        </td>
      </tr>
    `;
    return;
  }

  students.forEach((student, index) => {
    const isAttended = currentSessionMarks[student.id] === true;
    const tr = document.createElement('tr');
    tr.className = `attendance-row ${isAttended && !currentSessionIsHoliday ? 'attended' : ''}`;
    tr.dataset.studentId = student.id;

    if (currentSessionIsHoliday) {
      tr.innerHTML = `
        <td class="col-num">${index + 1}</td>
        <td class="col-name">${toTitleCase(student.name)}</td>
        <td class="col-status">
          <span class="badge-status" style="width:auto; padding:2px 10px; background-color:#fef3c7; color:#92400e; border:1px solid #fde68a; font-weight:700;">
            FERIADO
          </span>
        </td>
        <td class="col-toggle" onclick="event.stopPropagation()">
          <span style="font-size: 0.82rem; color: var(--text-muted); font-weight: 600;">Día No Laborable</span>
        </td>
      `;
    } else {
      tr.innerHTML = `
        <td class="col-num">${index + 1}</td>
        <td class="col-name">${toTitleCase(student.name)}</td>
        <td class="col-status">
          <span class="badge-status ${isAttended ? 'badge-a' : 'badge-f'}" id="badge-${student.id}">
            ${isAttended ? 'A - ASISTIÓ' : 'F - FALTA'}
          </span>
        </td>
        <td class="col-toggle" onclick="event.stopPropagation()">
          <label class="switch">
            <input type="checkbox" ${isAttended ? 'checked' : ''} data-student-id="${student.id}" class="attendance-checkbox">
            <span class="slider"></span>
          </label>
        </td>
      `;

      // Click en cualquier parte de la fila alterna la asistencia
      tr.addEventListener('click', () => {
        toggleStudentAttendance(student.id);
      });
    }

    elements.studentsTableBody.appendChild(tr);
  });

  // Delegar eventos en los checkboxes directamente si no es feriado
  if (!currentSessionIsHoliday) {
    elements.studentsTableBody.querySelectorAll('.attendance-checkbox').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const sId = chk.dataset.studentId;
        setStudentAttendance(sId, e.target.checked);
      });
    });
  }
}

/**
 * Alterna el estado de asistencia de un alumno
 */
function toggleStudentAttendance(studentId) {
  if (currentSessionIsHoliday) return;
  const current = currentSessionMarks[studentId] === true;
  setStudentAttendance(studentId, !current);
}

/**
 * Establece el estado de asistencia de un alumno y actualiza la fila
 */
function setStudentAttendance(studentId, isAttended) {
  if (currentSessionIsHoliday) return;
  currentSessionMarks[studentId] = isAttended;

  // Actualizar checkbox
  const chk = elements.studentsTableBody.querySelector(`.attendance-checkbox[data-student-id="${studentId}"]`);
  if (chk) chk.checked = isAttended;

  // Actualizar badge
  const badge = document.getElementById(`badge-${studentId}`);
  if (badge) {
    badge.className = `badge-status ${isAttended ? 'badge-a' : 'badge-f'}`;
    badge.textContent = isAttended ? 'A - ASISTIÓ' : 'F - FALTA';
  }

  // Actualizar estilo de fila
  const row = elements.studentsTableBody.querySelector(`.attendance-row[data-student-id="${studentId}"]`);
  if (row) {
    if (isAttended) {
      row.classList.add('attended');
    } else {
      row.classList.remove('attended');
    }
  }

  updateLiveStats();
}

/**
 * Actualiza los contadores en vivo
 */
function updateLiveStats() {
  const course = getActiveCourse();
  if (!course) return;

  const students = course.students || [];
  const total = students.length;

  if (currentSessionIsHoliday) {
    elements.statTotal.textContent = `Total: ${total}`;
    elements.statPresent.textContent = `Estado: FERIADO`;
    elements.statAbsent.textContent = `Faltas: 0`;
    return;
  }

  let presentCount = 0;
  students.forEach(s => {
    if (currentSessionMarks[s.id] === true) presentCount++;
  });

  const absentCount = total - presentCount;
  const presentPct = total > 0 ? Math.round((presentCount / total) * 100) : 0;
  const absentPct = total > 0 ? Math.round((absentCount / total) * 100) : 0;

  elements.statTotal.textContent = `Total: ${total}`;
  elements.statPresent.textContent = `Asistieron: ${presentCount} (${presentPct}%)`;
  elements.statAbsent.textContent = `Faltas: ${absentCount} (${absentPct}%)`;
}

/**
 * Acciones rápidas para marcar todos o desmarcar
 */
function markAll(status) {
  if (currentSessionIsHoliday) return;
  const course = getActiveCourse();
  if (!course) return;

  (course.students || []).forEach(s => {
    currentSessionMarks[s.id] = status;
  });

  renderAttendanceTable();
  updateLiveStats();
  showToast(status ? 'Todos marcados como ASISTIÓ' : 'Todos marcados como FALTA', 'info');
}

function invertMarks() {
  if (currentSessionIsHoliday) return;
  const course = getActiveCourse();
  if (!course) return;

  (course.students || []).forEach(s => {
    currentSessionMarks[s.id] = !currentSessionMarks[s.id];
  });

  renderAttendanceTable();
  updateLiveStats();
  showToast('Marcas de asistencia invertidas', 'info');
}

/**
 * Guardar la asistencia de la sesión actual
 */
function saveAttendance() {
  const course = getActiveCourse();
  if (!course) return;

  if (!allAttendance[course.id]) {
    allAttendance[course.id] = {};
  }

  if (currentSessionIsHoliday) {
    allAttendance[course.id][activeDate] = 'FERIADO';
    showToast(`Sesión del ${formatDateToDisplay(activeDate)} guardada como FERIADO`, 'success');
  } else {
    allAttendance[course.id][activeDate] = { ...currentSessionMarks };
    showToast(`Asistencia del ${formatDateToDisplay(activeDate)} guardada correctamente`, 'success');
  }

  saveAllAttendance();
  if (currentView === 'students') renderManageStudents();

  // ✅ Sincronización oficial con Google Sheets (COMPARTIDO)
  if (window.PEBAL_CONECTOR && typeof window.PEBAL_CONECTOR.guardarAsistencias === 'function') {
    const docente = typeof getDocenteSesion === 'function' ? getDocenteSesion() : { nombre: 'Docente CETPRO', dni: '' };
    const listaAlumnos = course.students || [];
    const paqueteAsistencias = listaAlumnos.map(student => {
      let estadoAsistencia = 'FALTA';
      if (currentSessionIsHoliday) {
        estadoAsistencia = 'FERIADO';
      } else if (currentSessionMarks && currentSessionMarks[student.id] === true) {
        estadoAsistencia = 'PRESENTE';
      }
      return {
        fecha: activeDate,
        curso: course.name,
        cursoId: course.id,
        cursoNombre: course.name,
        docenteNombre: docente.nombre || 'Docente CETPRO',
        docenteDni: docente.dni || '',
        estudianteDni: student.dni || '',
        estudianteId: student.id,
        estudianteNombre: student.name,
        estado: estadoAsistencia,
        registradoEl: new Date().toISOString()
      };
    });
    window.PEBAL_CONECTOR.guardarAsistencias(paqueteAsistencias)
      .then(res => {
        if (res && res.offline) {
          console.log('📴 Sin internet: Asistencias encoladas localmente para sincronizar al volver la red.');
        } else {
          console.log('☁️ Asistencias sincronizadas exitosamente con Google Sheets.');
        }
      })
      .catch(err => {
        console.warn('Aviso: Asistencia resguardada en este equipo, pendiente de sincronizar:', err);
      });
  }

  // Actualizar estado a "Modificando"
  elements.sessionStatus.className = 'session-status editing';
  elements.sessionStatus.innerHTML = `Modificando sesión registrada (${formatDateToDisplay(activeDate)})${currentSessionIsHoliday ? ' [FERIADO]' : ''}`;

  renderHistory();
}

/**
 * Renderiza el Historial de Sesiones Registradas
 */
function renderHistory() {
  const course = getActiveCourse();
  if (!course) return;

  const courseAttendance = allAttendance[course.id] || {};
  const dates = Object.keys(courseAttendance).sort().reverse(); // Más recientes primero

  elements.historyTableBody.innerHTML = '';

  if (dates.length === 0) {
    elements.historyTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">
          No hay asistencias registradas aún para este curso.
        </td>
      </tr>
    `;
    return;
  }

  const students = course.students || [];
  const totalStudents = students.length;

  dates.forEach((dStr, idx) => {
    const sessionMarks = courseAttendance[dStr];
    const isFeriado = sessionMarks === 'FERIADO';
    let present = 0;
    if (!isFeriado && sessionMarks && typeof sessionMarks === 'object') {
      students.forEach((s, sIdx) => {
        if (sessionMarks[s.id] === true || (sessionMarks[s.id] === undefined && sessionMarks[sIdx + 1] === true) || (sessionMarks[s.id] === undefined && s.legacyId !== undefined && sessionMarks[s.legacyId] === true)) present++;
      });
    }
    const absent = totalStudents - present;
    const pct = totalStudents > 0 ? Math.round((present / totalStudents) * 100) : 0;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align:center; font-weight:700;">${dates.length - idx}</td>
      <td style="font-weight:600;">${formatDateToDisplay(dStr)}</td>
      <td>
        ${isFeriado ? `
          <span class="badge-status" style="width: auto; padding: 3px 10px; background-color: #fef3c7; color: #92400e; border: 1px solid #fde68a; font-weight: 700;">
            FERIADO
          </span>
        ` : `
          <span class="badge-status badge-a" style="width: auto; padding: 2px 8px;">${present} Presentes</span>
          <span class="badge-status badge-f" style="width: auto; padding: 2px 8px; margin-left: 4px;">${absent} Faltas</span>
        `}
      </td>
      <td style="font-weight:600;">${isFeriado ? 'FERIADO' : `${pct}%`}</td>
      <td style="text-align:right;">
        <button class="btn btn-sm btn-outline" onclick="loadHistoryDate('${dStr}')" title="Modificar esta asistencia">
          Modificar
        </button>
        <button class="btn btn-sm btn-danger-outline" onclick="deleteHistoryDate('${dStr}')" title="Eliminar sesión" style="margin-left: 4px;">
          Eliminar
        </button>
      </td>
    `;
    elements.historyTableBody.appendChild(tr);
  });
}

/**
 * Cargar una fecha histórica para modificar
 */
window.loadHistoryDate = function(dStr) {
  switchView('attendance');
  loadSessionForDate(dStr);
  window.scrollTo({ top: elements.sessionStatus.offsetTop - 80, behavior: 'smooth' });
  showToast(`Cargada la sesión del ${formatDateToDisplay(dStr)} para modificar`, 'info');
};

/**
 * Eliminar una fecha del historial
 */
window.deleteHistoryDate = function(dStr) {
  const course = getActiveCourse();
  if (!course) return;

  if (confirm(`¿Estás seguro de que deseas eliminar el registro de asistencia del ${formatDateToDisplay(dStr)}?`)) {
    if (allAttendance[course.id] && allAttendance[course.id][dStr]) {
      delete allAttendance[course.id][dStr];
      saveAllAttendance();
      renderHistory();
      if (currentView === 'students') renderManageStudents();
      if (activeDate === dStr) {
        loadSessionForDate(activeDate);
      }
      showToast(`Registro del ${formatDateToDisplay(dStr)} eliminado`, 'info');
    }
  }
};

/**
 * Gestión de Alumnos - Resumen en Vivo de Asistencias y Faltas
 */
function renderManageStudents() {
  const course = getActiveCourse();
  if (!course) return;

  elements.manageStudentsTableBody.innerHTML = '';
  const students = course.students || [];

  if (students.length === 0) {
    elements.manageStudentsTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">
          No hay alumnos registrados en este curso.
        </td>
      </tr>
    `;
    return;
  }

  const courseAttendance = allAttendance[course.id] || {};
  const dates = Object.keys(courseAttendance);

  students.forEach((student, idx) => {
    let attendedCount = 0;
    let absentCount = 0;

    dates.forEach(dStr => {
      const sessionMarks = courseAttendance[dStr];
      if (!sessionMarks) return;

      // Ignorar sesiones marcadas como feriado
      if (sessionMarks === 'FERIADO' || sessionMarks.isHoliday) {
        return;
      }

      if (typeof sessionMarks === 'object') {
        const isAttended = sessionMarks[student.id] === true ||
          (sessionMarks[student.id] === undefined && sessionMarks[idx + 1] === true) ||
          (sessionMarks[student.id] === undefined && student.legacyId !== undefined && sessionMarks[student.legacyId] === true);

        if (isAttended) {
          attendedCount++;
        } else {
          absentCount++;
        }
      }
    });

    const totalSessions = attendedCount + absentCount;
    const pct = totalSessions > 0 ? Math.round((attendedCount / totalSessions) * 100) : 0;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align:center; font-weight:700;">${idx + 1}</td>
      <td style="font-weight:600;">${toTitleCase(student.name)}</td>
      <td style="text-align:center;">
        <span class="badge-status badge-a" style="width:auto; min-width:54px; padding:3px 12px; font-size:0.85rem; font-weight:700;">
          ${attendedCount}
        </span>
      </td>
      <td style="text-align:center;">
        <span class="badge-status badge-f" style="width:auto; min-width:54px; padding:3px 12px; font-size:0.85rem; font-weight:700;">
          ${absentCount}
        </span>
      </td>
      <td style="text-align:center; font-weight:700; color:${totalSessions > 0 ? (pct >= 70 ? 'var(--success)' : 'var(--danger)') : 'var(--text-muted)'}; font-size:0.9rem;">
        ${totalSessions > 0 ? `${pct}%` : '0%'}
      </td>
    `;
    elements.manageStudentsTableBody.appendChild(tr);
  });
}

window.openEditStudentModal = function(studentId) {
  const course = getActiveCourse();
  if (!course) return;
  const student = (course.students || []).find(s => s.id === studentId);
  if (!student) return;

  elements.modalTitle.textContent = 'Editar Alumno';
  elements.modalStudentId.value = student.id;
  elements.modalStudentName.value = toTitleCase(student.name);
  elements.studentModal.style.display = 'flex';
  elements.modalStudentName.focus();
};

window.deleteStudent = function(studentId) {
  const course = getActiveCourse();
  if (!course) return;
  const student = (course.students || []).find(s => s.id === studentId);
  if (!student) return;

  if (confirm(`¿Deseas eliminar al alumno "${toTitleCase(student.name)}" del curso "${course.name}"?`)) {
    course.students = (course.students || []).filter(s => s.id !== studentId);
    saveCourses();
    renderManageStudents();
    renderAttendanceTable();
    updateLiveStats();
    showToast(`Alumno eliminado correctamente`, 'info');
  }
};

/**
 * Cambiar de Vista (Asistencia / Historial / Alumnos)
 */
function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll('.view-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.view === viewName);
  });

  elements.viewAttendance.style.display = viewName === 'attendance' ? 'block' : 'none';
  elements.viewHistory.style.display = viewName === 'history' ? 'block' : 'none';
  elements.viewStudents.style.display = viewName === 'students' ? 'block' : 'none';

  if (viewName === 'history') renderHistory();
  if (viewName === 'students') renderManageStudents();
}

/**
 * Inicialización de Eventos
 */
function setupEventListeners() {
  // Cambio de fecha
  elements.inputDate.addEventListener('change', (e) => {
    handleDateChange(e.target.value, true);
  });

  // Botón "Hoy"
  elements.btnToday.addEventListener('click', () => {
    const today = getTodayDateString();
    handleDateChange(today, true);
  });

  // Acciones rápidas
  elements.btnMarkAll.addEventListener('click', () => markAll(true));
  elements.btnUnmarkAll.addEventListener('click', () => markAll(false));
  elements.btnInvert.addEventListener('click', invertMarks);
  if (elements.btnToggleHoliday) {
    elements.btnToggleHoliday.addEventListener('click', () => {
      currentSessionIsHoliday = !currentSessionIsHoliday;
      const officialHolidayName = (typeof OFFICIAL_HOLIDAYS_2026 !== 'undefined' && OFFICIAL_HOLIDAYS_2026[activeDate]) 
        ? OFFICIAL_HOLIDAYS_2026[activeDate] 
        : null;

      if (currentSessionIsHoliday) {
        if (elements.holidayBanner) {
          elements.holidayBanner.style.display = 'block';
          elements.holidayBanner.innerHTML = `Sesión declarada como <strong>FERIADO</strong>${officialHolidayName ? ` (${officialHolidayName})` : ''}. Presiona <strong>"Guardar Asistencia"</strong> para fijarla en el historial y en los reportes oficiales.`;
        }
        elements.btnToggleHoliday.textContent = 'Revertir a Clase Normal';
        elements.sessionStatus.className = 'session-status editing';
        elements.sessionStatus.innerHTML = `Sesión (${formatDateToDisplay(activeDate)}) [FERIADO]`;
        showToast('Sesión configurada como FERIADO', 'info');
      } else {
        if (elements.holidayBanner) elements.holidayBanner.style.display = 'none';
        elements.btnToggleHoliday.textContent = 'Declarar Feriado';
        elements.sessionStatus.className = 'session-status editing';
        elements.sessionStatus.innerHTML = `Sesión (${formatDateToDisplay(activeDate)})`;
        showToast('Sesión restablecida como clase normal', 'info');
      }
      renderAttendanceTable();
      updateLiveStats();
    });
  }

  // Guardar asistencia
  elements.btnSave.addEventListener('click', saveAttendance);

  // Pestañas de Vista
  document.querySelectorAll('.view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchView(tab.dataset.view);
    });
  });

  // Exportar Excel del Curso Activo
  if (elements.btnExportExcel) {
    elements.btnExportExcel.addEventListener('click', async () => {
      const course = getActiveCourse();
      if (!course) return;
      try {
        elements.btnExportExcel.disabled = true;
        elements.btnExportExcel.textContent = 'Generando Excel...';
        const courseAttendance = allAttendance[course.id] || {};
        await window.exportCourseToExcel(course, courseAttendance, course.period);
        showToast('Reporte oficial en Excel generado con éxito', 'success');
      } catch (err) {
        console.error('Error exportando Excel:', err);
        showToast('Error generando el reporte Excel: ' + err.message, 'error');
      } finally {
        elements.btnExportExcel.disabled = false;
        elements.btnExportExcel.textContent = 'Generar Reporte Excel';
      }
    });
  }

  // Exportar PDF del Curso Activo
  if (elements.btnExportPdf) {
    elements.btnExportPdf.addEventListener('click', async () => {
      const course = getActiveCourse();
      if (!course) return;
      try {
        elements.btnExportPdf.disabled = true;
        elements.btnExportPdf.textContent = 'Generando PDF...';
        const courseAttendance = allAttendance[course.id] || {};
        await window.exportCourseToPdf(course, courseAttendance, course.period);
        showToast('Reporte oficial en PDF generado con éxito', 'success');
      } catch (err) {
        console.error('Error exportando PDF:', err);
        showToast('Error generando el reporte PDF: ' + err.message, 'error');
      } finally {
        elements.btnExportPdf.disabled = false;
        elements.btnExportPdf.textContent = 'Generar Reporte PDF';
      }
    });
  }

  // Exportar Todos los Cursos a Excel
  if (elements.btnExportAllExcel) {
    elements.btnExportAllExcel.addEventListener('click', async () => {
      try {
        elements.btnExportAllExcel.disabled = true;
        elements.btnExportAllExcel.textContent = 'Generando Todos...';
        for (const course of courses) {
          cargarAlumnosDeCurso(course);
          const courseAttendance = allAttendance[course.id] || {};
          await window.exportCourseToExcel(course, courseAttendance, course.period);
          await new Promise(r => setTimeout(r, 600));
        }
        showToast('Se generaron los reportes Excel de todos los cursos', 'success');
      } catch (err) {
        console.error(err);
        showToast('Error generando reportes Excel: ' + err.message, 'error');
      } finally {
        elements.btnExportAllExcel.disabled = false;
        elements.btnExportAllExcel.textContent = 'Descargar Todos (Excel)';
      }
    });
  }

  // Exportar Todos los Cursos a PDF
  if (elements.btnExportAllPdf) {
    elements.btnExportAllPdf.addEventListener('click', async () => {
      try {
        elements.btnExportAllPdf.disabled = true;
        elements.btnExportAllPdf.textContent = 'Generando PDFs...';
        for (const course of courses) {
          cargarAlumnosDeCurso(course);
          const courseAttendance = allAttendance[course.id] || {};
          await window.exportCourseToPdf(course, courseAttendance, course.period);
          await new Promise(r => setTimeout(r, 600));
        }
        showToast('Se generaron los reportes PDF de todos los cursos', 'success');
      } catch (err) {
        console.error(err);
        showToast('Error generando reportes PDF: ' + err.message, 'error');
      } finally {
        elements.btnExportAllPdf.disabled = false;
        elements.btnExportAllPdf.textContent = 'Descargar Todos (PDF)';
      }
    });
  }

  // Copia de Seguridad JSON
  elements.btnBackup.addEventListener('click', () => {
    const backupData = {
      docenteKey: currentDocenteKey,
      docenteNombre: currentDocente ? currentDocente.nombre : 'DOCENTE',
      courses,
      allAttendance,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `COPIA_SEGURIDAD_${currentDocenteKey}_${getTodayDateString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Copia de seguridad descargada', 'success');
  });

  // Restaurar Copia de Seguridad JSON
  elements.inputRestore.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.courses && parsed.allAttendance) {
          if (confirm('¿Deseas restaurar esta copia de seguridad? Se reemplazarán los datos actuales.')) {
            courses = parsed.courses;
            allAttendance = parsed.allAttendance;
            saveCourses();
            saveAllAttendance();
            prioritizeCoursesForDate(activeDate);
            const courseOnDate = courses.find(c => isCourseScheduledForDate(c, activeDate));
            if (courseOnDate) {
              saveActiveCourseId(courseOnDate.id);
            } else if (!courses.some(c => c.id === activeCourseId)) {
              saveActiveCourseId(courses[0] ? courses[0].id : null);
            }
            renderCourseTabs();
            updateCourseHeader();
            loadSessionForDate(activeDate);
            renderHistory();
            renderManageStudents();
            showToast('¡Datos restaurados con éxito!', 'success');
          }
        } else {
          showToast('El archivo no tiene el formato correcto de copia de seguridad.', 'error');
        }
      } catch (err) {
        showToast('Error leyendo el archivo JSON: ' + err.message, 'error');
      }
    };
    reader.readAsText(file);
    elements.inputRestore.value = '';
  });

  // Modal Alumno
  if (elements.btnAddStudent) {
    elements.btnAddStudent.addEventListener('click', () => {
      elements.modalTitle.textContent = 'Agregar Nuevo Alumno';
      elements.modalStudentId.value = '';
      elements.modalStudentName.value = '';
      elements.studentModal.style.display = 'flex';
      elements.modalStudentName.focus();
    });
  }

  elements.btnCloseModal.addEventListener('click', () => {
    elements.studentModal.style.display = 'none';
  });

  elements.btnCancelStudentModal.addEventListener('click', () => {
    elements.studentModal.style.display = 'none';
  });

  elements.studentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = toTitleCase(elements.modalStudentName.value.trim());
    if (!name) return;

    const course = getActiveCourse();
    if (!course) return;

    const sId = elements.modalStudentId.value;
    if (sId) {
      // Editar
      const st = (course.students || []).find(s => s.id === parseInt(sId, 10));
      if (st) {
        st.name = name;
        showToast('Alumno actualizado', 'success');
      }
    } else {
      // Agregar nuevo
      const newId = (course.students && course.students.length > 0)
        ? Math.max(...course.students.map(s => s.id)) + 1
        : 1;
      if (!course.students) course.students = [];
      course.students.push({ id: newId, name: name });
      showToast('Alumno agregado al curso', 'success');
    }

    // Ordenar alfabéticamente
    course.students.sort((a, b) => a.name.localeCompare(b.name, 'es'));

    saveCourses();
    elements.studentModal.style.display = 'none';
    renderManageStudents();
    renderAttendanceTable();
    updateLiveStats();
  });

  // Restaurar datos originales
  if (elements.btnResetData) {
    elements.btnResetData.addEventListener('click', () => {
      const docName = currentDocente ? currentDocente.nombre : 'este docente';
      if (confirm(`¿Restablecer los cursos, alumnos y el historial oficial de ${docName}?`)) {
        if (currentDocenteKey === 'GERSON' && typeof INITIAL_COURSES !== 'undefined') {
          courses = JSON.parse(JSON.stringify(INITIAL_COURSES));
          if (typeof INITIAL_ATTENDANCE !== 'undefined') {
            allAttendance = JSON.parse(JSON.stringify(INITIAL_ATTENDANCE));
          } else {
            allAttendance = {};
          }
        } else if (currentDocente && currentDocente.courses) {
          courses = JSON.parse(JSON.stringify(currentDocente.courses));
          allAttendance = {};
        } else {
          courses = JSON.parse(JSON.stringify(INITIAL_COURSES));
          allAttendance = {};
        }
        courses.forEach(c => cargarAlumnosDeCurso(c));
        prioritizeCoursesForDate(activeDate);
        const courseOnDate = courses.find(c => isCourseScheduledForDate(c, activeDate));
        if (courseOnDate) {
          saveActiveCourseId(courseOnDate.id);
        } else {
          saveActiveCourseId(courses[0] ? courses[0].id : null);
        }
        saveCourses();
        saveAllAttendance();
        renderCourseTabs();
        updateCourseHeader();
        loadSessionForDate(activeDate);
        renderHistory();
        renderManageStudents();
        showToast('Datos restablecidos a la lista oficial', 'info');
      }
    });
  }
}

/**
 * Obtener docente de la sesión institucional activa (o fallback para desarrollo local)
 */
function getDocenteSesion() {
  let user = null;
  try {
    const raw = sessionStorage.getItem('pebal_usuario') || localStorage.getItem('pebal_usuario');
    if (raw) user = JSON.parse(raw);
  } catch (e) {
    const rawStr = sessionStorage.getItem('pebal_usuario');
    if (rawStr) user = { nombre: rawStr, dni: '' };
  }

  // Identificar si tiene privilegios de supervisión (SUPERADMIN o SECRETARIA)
  esSupervisor = !!(user && (user.rol === 'SUPERADMIN' || user.rol === 'SECRETARIA'));

  // Si el selector de supervisor tiene una opción seleccionada
  const selectSupervisor = document.getElementById('selectDocenteSupervisor');
  if (selectSupervisor && selectSupervisor.value && window.PEBAL_DOCENTES) {
    const doc = window.PEBAL_DOCENTES.findDocente(selectSupervisor.value);
    if (doc) {
      return {
        key: doc.key,
        nombre: doc.nombre,
        dni: doc.dni,
        docObj: doc,
        rol: user ? user.rol : 'DOCENTE_CETPRO'
      };
    }
  }

  // Buscar docente según los datos de login del usuario
  if (user && window.PEBAL_DOCENTES) {
    const doc = window.PEBAL_DOCENTES.findDocente(user.docenteKey || user.dni || user.nombre);
    if (doc) {
      return {
        key: doc.key,
        nombre: doc.nombre,
        dni: doc.dni,
        docObj: doc,
        rol: user.rol
      };
    }
  }

  // Fallback por defecto: Gerson Vilca en el catálogo oficial
  if (window.PEBAL_DOCENTES) {
    const doc = window.PEBAL_DOCENTES.findDocente('GERSON');
    if (doc) {
      return {
        key: doc.key,
        nombre: doc.nombre,
        dni: doc.dni,
        docObj: doc,
        rol: user ? user.rol : 'DOCENTE_CETPRO'
      };
    }
  }

  return {
    key: 'GERSON',
    nombre: (user && user.nombre) ? user.nombre : 'GERSON VILCA AYLLON',
    dni: (user && user.dni) ? user.dni : '46997151',
    docObj: null,
    rol: user ? user.rol : 'DOCENTE_CETPRO'
  };
}

/**
 * Actualiza el nombre del docente en el encabezado y en los metadatos de los cursos
 */
function updateDocenteHeader() {
  const docente = getDocenteSesion();
  const nombreDocenteTitle = toTitleCase(docente.nombre);
  const headerElem = document.getElementById('headerDocenteName');
  if (headerElem) {
    headerElem.textContent = nombreDocenteTitle;
  }
  if (courses && courses.length > 0) {
    courses.forEach(c => {
      c.teacher = nombreDocenteTitle;
    });
  }

  // Configuración de insignias: Supervisor vs Docente Normal
  const supervisorBadge = document.getElementById('supervisorBadge');
  const normalDocenteBadge = document.getElementById('normalDocenteBadge');
  const selectSupervisor = document.getElementById('selectDocenteSupervisor');

  if (esSupervisor && supervisorBadge && selectSupervisor && window.PEBAL_DOCENTES) {
    supervisorBadge.style.display = 'inline-flex';
    if (normalDocenteBadge) normalDocenteBadge.style.display = 'none';

    // Poblar opciones del selector si está vacío
    if (selectSupervisor.options.length === 0) {
      const allDocs = window.PEBAL_DOCENTES.getAllDocentes();
      allDocs.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.key;
        opt.textContent = `${toTitleCase(d.nombre)} (${d.courses ? d.courses.length : 0} cursos)`;
        opt.style.color = '#000000';
        selectSupervisor.appendChild(opt);
      });
      selectSupervisor.value = currentDocenteKey;

      selectSupervisor.addEventListener('change', () => {
        loadData();
        updateDocenteHeader();
        prioritizeCoursesForDate(activeDate);
        const courseToday = courses.find(c => isCourseScheduledForDate(c, activeDate));
        if (courseToday) {
          saveActiveCourseId(courseToday.id);
        } else {
          saveActiveCourseId(courses[0] ? courses[0].id : null);
        }
        renderCourseTabs();
        updateCourseHeader();
        loadSessionForDate(activeDate);
        if (currentView === 'history') renderHistory();
        if (currentView === 'students') renderManageStudents();
        showToast(`Cambiado a: ${toTitleCase(currentDocente ? currentDocente.nombre : selectSupervisor.value)}`, 'info');
        sincronizarAsistenciasDesdeNube(true);
      });
    } else {
      selectSupervisor.value = currentDocenteKey;
    }
  } else {
    if (supervisorBadge) supervisorBadge.style.display = 'none';
    if (normalDocenteBadge) normalDocenteBadge.style.display = 'inline-flex';
  }
}

/**
 * Inicialización Principal
 */
function init() {
  loadData();
  updateDocenteHeader();

  // Ubicar la fecha actual del sistema
  const today = getTodayDateString();
  activeDate = today;

  // Anteponer en primer lugar el curso que corresponde al día de hoy
  prioritizeCoursesForDate(today);

  // Seleccionar automáticamente como curso activo aquel que tiene clase hoy (si coincide alguno)
  const courseToday = courses.find(c => isCourseScheduledForDate(c, today));
  if (courseToday) {
    saveActiveCourseId(courseToday.id);
  }

  renderCourseTabs();
  updateCourseHeader();
  loadSessionForDate(today);

  renderHistory();
  renderManageStudents();
  setupEventListeners();

  // ── PUENTE 1: Sincronizar padrón desde Secretaría en background ──────────────────
  setTimeout(() => sincronizarPadronDesdeSecretaria(), 2000);
  // ─────────────────────────────────────────────────────────────────────────────────

  // ── PUENTE 2: Sincronizar asistencias desde Google Sheets en background ──────────
  setTimeout(() => sincronizarAsistenciasDesdeNube(true), 2500);
  // ─────────────────────────────────────────────────────────────────────────────────

  console.log('Aplicativo de Asistencia PEBAL iniciado correctamente para:', currentDocente ? currentDocente.nombre : currentDocenteKey);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

