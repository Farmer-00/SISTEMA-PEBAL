/**
 * =========================================================================================
 * SISTEMA PEBAL 2026 - BACKEND CENTRAL GOOGLE APPS SCRIPT
 * Archivo: Codigo.gs (Pegar en el Editor de Apps Script vinculado o independiente)
 * =========================================================================================
 * Pestañas gestionadas:
 * 1. USUARIOS
 * 2. MATRICULAS
 * 3. ASISTENCIAS
 * 4. CAJA
 * =========================================================================================
 */

// CONFIGURACIÓN GLOBAL
// Si el script está vinculado (Extensions > Apps Script en el Sheets), usa getActiveSpreadsheet o SPREADSHEET_ID.
// Para disparadores de reloj automáticos o scripts independientes, se utiliza el ID oficial de la BD.
const SPREADSHEET_ID = '1ZK4ldK0emLXVq9ELZyAxAsfPBD03JZUMuyX1xcT-CVI'; 

function getDb() {
  if (SPREADSHEET_ID) {
    try {
      return SpreadsheetApp.openById(SPREADSHEET_ID);
    } catch (err) {
      console.warn('No se pudo abrir por ID, intentando getActiveSpreadsheet:', err);
    }
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * =========================================================================================
 * 1. ENRUTAMIENTO HTTP (doGet y doPost)
 * =========================================================================================
 */
function doGet(e) {
  return handleRequest(e ? e.parameter : {}, {});
}

function doPost(e) {
  let bodyData = {};
  try {
    if (e && e.postData && e.postData.contents) {
      bodyData = JSON.parse(e.postData.contents);
    }
  } catch (err) {
    bodyData = (e && e.parameter) ? e.parameter : {};
  }
  return handleRequest(e ? e.parameter : {}, bodyData);
}

function handleRequest(params, body) {
  params = params || {};
  body = body || {};
  const action = (body && body.action) || (params && params.action) || 'ping';
  let result = { status: 'error', message: 'Acción no reconocida: ' + action };

  try {
    switch (action) {
      case 'ping':
        result = { status: 'success', message: 'Servicio Apps Script PEBAL activo', timestamp: new Date().toISOString() };
        break;

      case 'setup':
      case 'setupInicial':
        result = setupInicial();
        break;

      // AUTENTICACIÓN
      case 'login':
        result = apiLogin(body.dni || params.dni, body.password || params.password);
        break;

      case 'validarVigenciaCredenciales':
        result = apiValidarVigenciaCredenciales(body.dni || params.dni, body.password || params.password);
        break;
      
      case 'cambiarPassword':
        result = apiCambiarPassword(body.dni, body.passwordActual, body.passwordNueva);
        break;

      case 'resetPassword':
        result = apiResetPassword(body.dniAdmin, body.dniUsuario);
        break;

      // USUARIOS
      case 'getUsuarios':
        result = apiGetUsuarios();
        break;

      case 'guardarUsuario':
        result = apiGuardarUsuario(body.usuario);
        break;

      case 'sincronizarDocentesOficiales':
        result = sincronizarDocentesOficiales();
        break;

      // BÚSQUEDA DE ESTUDIANTES (Consulta directa en MATRICULAS)
      case 'buscarPorDni':
        result = apiBuscarPorDni(params.dni || body.dni);
        break;

      // MATRÍCULAS (Totalmente compatible con Secretaría: getStudents, syncBatch, save)
      case 'getStudents':
      case 'getMatriculas':
        result = apiGetMatriculas(params.periodo || body.periodo);
        break;

      case 'save':
      case 'guardarMatricula':
        result = apiGuardarMatricula(body.student || body.matricula);
        break;

      case 'syncBatch':
      case 'syncBatchMatriculas':
        result = apiSyncBatchMatriculas(body.students || body.matriculas);
        break;

      // SANITIZACIÓN / CORRECCIÓN DE NOMBRES EN MATRÍCULAS
      case 'corregirNombresMatriculas':
      case 'sanitizarNombresMatriculas':
        result = apiCorregirNombresMatriculas(body.alumnos || body.students);
        break;

      // ASISTENCIAS
      case 'getAsistencias':
        result = apiGetAsistencias(params.periodo || body.periodo, params.curso || body.curso, params.fecha || body.fecha);
        break;

      case 'guardarAsistencias':
        result = apiGuardarAsistencias(body.asistencias);
        break;

      // CAJA
      case 'getCaja':
        result = apiGetCaja(params.fechaDesde || body.fechaDesde, params.fechaHasta || body.fechaHasta);
        break;

      case 'registrarMovimientoCaja':
        result = apiRegistrarMovimientoCaja(body.movimiento);
        break;

      // MANTENIMIENTO — Purga de datos de alumnos (MATRICULAS, ASISTENCIAS, CAJA)
      // ⚠️ NO toca la pestaña USUARIOS en ningún caso
      case 'purgarDatosAlumnos':
        result = apiPurgarDatosAlumnos();
        break;

      // ANEXO 1 — Estado de cursos por docente (sincronización en la nube)
      case 'guardarEstadoAnexo1':
        result = apiGuardarEstadoAnexo1(body.docente, body.cursos);
        break;

      case 'getEstadoAnexo1':
        result = apiGetEstadoAnexo1(params.docente || body.docente);
        break;

      // ANEXOS CURRICULARES (ANEXOS 2, 3 Y 4) — Sincronización en la nube
      case 'guardarCurriculaAnexos':
        result = apiGuardarCurriculaAnexos(
          body.docente || body.docenteKey || params.docente || params.docenteKey,
          body.cursoId || params.cursoId,
          body.payload !== undefined ? body.payload : (body.masterData || body.data)
        );
        break;

      case 'getCurriculaAnexos':
        result = apiGetCurriculaAnexos(
          params.docente || params.docenteKey || body.docente || body.docenteKey,
          params.cursoId || body.cursoId
        );
        break;


      // BACKUPS AUTOMÁTICOS EN GOOGLE DRIVE
      case 'ejecutarBackup':
      case 'ejecutarBackupDiario':
      case 'backup':
        result = ejecutarBackupDiario();
        break;

      case 'instalarActivadorBackup':
      case 'instalarActivadorBackupDiario':
        result = instalarActivadorBackupDiario();
        break;

      default:
        result = { status: 'error', message: 'Acción no soportada: ' + action };
        break;
    }
  } catch (ex) {
    result = { status: 'error', message: 'Error interno: ' + ex.toString() };
  }

  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * =========================================================================================
 * 2. FUNCIÓN DE AUTO-CONFIGURACIÓN INICIAL (Crea Pestañas y Encabezados si no existen)
 * =========================================================================================
 */
function setupInicial() {
  const ss = getDb();
  const sheetsDef = [
    {
      name: 'USUARIOS',
      color: '#1565C0',
      headers: [
        'DNI', 'PASSWORD', 'NOMBRE_COMPLETO', 'ROL', 'PROGRAMA_CURSO', 
        'ESTADO', 'DEBE_CAMBIAR_PASS', 'ULTIMO_ACCESO', 'FECHA_CREACION'
      ],
      initialRows: [
        ['admin', 'admin', 'DIRECCIÓN Y ADMINISTRACIÓN GENERAL', 'SUPERADMIN', 'TODOS', 'ACTIVO', 'NO', '', new Date().toISOString()],
        ['secretaria', 'secretaria', 'SECRETARÍA GENERAL PEBAL', 'SECRETARIA', 'TODOS', 'ACTIVO', 'NO', '', new Date().toISOString()],
        ['cetpro', 'cetpro', 'DOCENTE CETPRO', 'DOCENTE_CETPRO', 'OFIMÁTICA', 'ACTIVO', 'NO', '', new Date().toISOString()],
        ['ceba', 'ceba', 'DOCENTE CEBA', 'DOCENTE_CEBA', 'CICLO AVANZADO', 'ACTIVO', 'NO', '', new Date().toISOString()],
        ['40364616', '40364616', 'Irene Maribel Perez Romero', 'SECRETARIA', 'TODOS', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['10488185', '10488185', 'Huachuñahuillo Marquina Ana Maria', 'DOCENTE_CETPRO', 'CONFECCIÓN TEXTIL', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['46997151', '46997151', 'Vilca Ayllon Gerson', 'DOCENTE_CETPRO', 'OFIMATICA', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['73689769', '73689769', 'Montes Bernal Angelo Andre', 'DOCENTE_CETPRO', 'ADMINISTRACIÓN Y COMERCIO', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['10013629', '10013629', 'Cordova Castro Olga Lidia', 'DOCENTE_CETPRO', 'CONFECCIÓN TEXTIL', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['09383302', '09383302', 'Montañez Huari Michaela', 'DOCENTE_CETPRO', 'ESTÉTICA PERSONAL', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['09409485', '09409485', 'Segura Santisteban Walter Santos', 'DOCENTE_CETPRO', 'ELECTRICIDAD', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['09684293', '09684293', 'Levano Campos Marlene Delia', 'DOCENTE_CETPRO', 'ESTÉTICA PERSONAL', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['73140639', '73140639', 'Celiz Pilco Axell Angel', 'DOCENTE_CETPRO', 'SERVICIOS COMUNITARIOS', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['09925806', '09925806', 'Fernandez Andrade Javier Martin', 'DOCENTE_CETPRO', 'MECÁNICA', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['10593036', '10593036', 'Ayala Sanginez Jenny Mercedes', 'DOCENTE_CETPRO', 'ESTÉTICA PERSONAL', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['42515157', '42515157', 'Mercado Huanuco Benjamín Jordán', 'DOCENTE_CETPRO', 'COMUNICACIÓN AUDIOVISUAL', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['10008966', '10008966', 'Lujan Urpi Rudy', 'DOCENTE_CETPRO', 'OFIMATICA', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['41024430', '41024430', 'Anampa Pillacca Maribel', 'DOCENTE_CETPRO', 'PASTELERÍA Y PANADERÍA', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['41480933', '41480933', 'Laurente Inga Irina Rita', 'DOCENTE_CETPRO', 'TEXTIL Y CONFECCIÓN', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['09687673', '09687673', 'Alvarado Garcia Cecilia Milagros', 'DOCENTE_CETPRO', 'PASTELERÍA Y PANADERÍA', 'ACTIVO', 'SI', '', new Date().toISOString()],
        ['10241892', '10241892', 'Zuñiga Segovia Flor De Maria', 'DOCENTE_CETPRO', 'ADMINISTRACIÓN Y COMERCIO', 'ACTIVO', 'SI', '', new Date().toISOString()]
      ]
    },
    {
      name: 'MATRICULAS',
      color: '#6A1B9A',
      headers: [
        'ID_MATRICULA', 'PERIODO', 'NIVEL', 'CURSO_PROGRAMA', 'DOCENTE', 
        'DNI_ESTUDIANTE', 'APELLIDOS_NOMBRES', 'NUM_RECIBO', 'MONTO', 'MEDIO_PAGO', 
        'FECHA_NACIMIENTO', 'EDAD', 'SEXO', 'DIRECCION', 'DISTRITO', 
        'CELULAR', 'ESTUDIOS', 'CORREO', 'DISCAPACIDAD', 'ESTADO_MATRICULA', 
        'OBSERVACIONES', 'REGISTRADO_POR', 'FECHA_REGISTRO'
      ],
      initialRows: []
    },
    {
      name: 'ASISTENCIAS',
      color: '#E65100',
      headers: [
        'ID_ASISTENCIA', 'FECHA', 'PERIODO', 'CURSO_PROGRAMA', 'DOCENTE_DNI', 
        'DOCENTE_NOMBRE', 'DNI_ESTUDIANTE', 'APELLIDOS_NOMBRES', 'ESTADO_ASISTENCIA', 
        'TEMA_TRATADO', 'FECHA_HORA_REGISTRO'
      ],
      initialRows: []
    },
    {
      name: 'CAJA',
      color: '#00838F',
      headers: [
        'ID_MOVIMIENTO', 'FECHA', 'PERIODO', 'TIPO_MOVIMIENTO', 'CONCEPTO', 
        'NUM_RECIBO', 'MONTO', 'MEDIO_PAGO', 'DNI_CLIENTE', 'NOMBRE_CLIENTE', 
        'CAJERO_RESPONSABLE', 'ESTADO', 'OBSERVACIONES', 'TIMESTAMP'
      ],
      initialRows: []
    },
    {
      name: 'ANEXO1_ESTADO',
      color: '#2E7D32',
      headers: [
        'DOCENTE_KEY', 'DOCENTE_NOMBRE', 'PERIODO', 'CURSOS_JSON',
        'TOTAL_CURSOS', 'CURSOS_LISTOS', 'ULTIMA_ACTUALIZACION'
      ],
      initialRows: []
    },
    {
      name: 'ANEXOS_CURRICULA',
      color: '#00796B',
      headers: [
        'DOCENTE_KEY', 'CURSO_ID', 'PAYLOAD_JSON', 'ULTIMA_ACTUALIZACION'
      ],
      initialRows: []
    }
  ];

  sheetsDef.forEach(def => {
    let sheet = ss.getSheetByName(def.name);
    if (!sheet) {
      sheet = ss.insertSheet(def.name);
    }
    sheet.setTabColor(def.color);

    // Escribir cabeceras si está vacío
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(def.headers);
      const headerRange = sheet.getRange(1, 1, 1, def.headers.length);
      headerRange.setBackground(def.color);
      headerRange.setFontColor('#FFFFFF');
      headerRange.setFontWeight('bold');
      headerRange.setHorizontalAlignment('center');
      sheet.setFrozenRows(1);

      if (def.initialRows && def.initialRows.length > 0) {
        def.initialRows.forEach(row => sheet.appendRow(row));
      }
    }
  });

  return { status: 'success', message: 'Estructura de base de datos verificada y creada con éxito.' };
}

/**
 * =========================================================================================
 * 3. MÓDULO DE AUTENTICACIÓN Y USUARIOS
 * =========================================================================================
 */

/**
 * Helper para comparación robusta de DNI (tolera ceros a la izquierda y formatos de texto/número)
 */
function esMismoDni(dniA, dniB) {
  if (dniA === undefined || dniA === null || dniB === undefined || dniB === null) return false;
  const a = String(dniA).trim().toLowerCase();
  const b = String(dniB).trim().toLowerCase();
  if (a === b) return true;
  const numA = a.replace(/\D/g, '');
  const numB = b.replace(/\D/g, '');
  if (numA && numB && numA.replace(/^0+/, '') === numB.replace(/^0+/, '')) {
    return true;
  }
  return false;
}

function apiLogin(dni, password) {
  if (!dni || !password) {
    return { status: 'error', message: 'DNI y contraseña requeridos.' };
  }

  const ss = getDb();
  const sheet = ss.getSheetByName('USUARIOS');
  if (!sheet) return { status: 'error', message: 'Pestaña USUARIOS no existe.' };

  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { status: 'error', message: 'No hay usuarios registrados.' };

  const cleanDni = String(dni).trim();
  const cleanPass = String(password).trim();

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const userDni = String(row[0]).trim();
    const userPass = String(row[1]).trim();
    const estado = String(row[5]).trim().toUpperCase();

    if (esMismoDni(userDni, cleanDni)) {
      if (estado !== 'ACTIVO') {
        return { status: 'error', message: 'El usuario se encuentra inactivo. Contacte a Dirección.' };
      }

      // Regla: Contraseña válida si coincide con lo registrado en Sheets O si coincide con su propio DNI
      const passValido = (userPass === cleanPass) || 
                         (cleanPass === userDni && !userPass) || 
                         esMismoDni(userPass, cleanPass) || 
                         esMismoDni(cleanPass, userDni);
      if (!passValido) {
        return { status: 'error', message: 'Contraseña incorrecta.' };
      }

      // Actualizar último acceso
      sheet.getRange(i + 1, 8).setValue(new Date().toISOString());

      // Si explícitamente está marcado como NO en Sheets, respetarlo (cuentas genéricas como admin/secretaria)
      const flagSheets = String(row[6]).trim().toUpperCase();
      const debeCambiar = flagSheets === 'NO' ? false : (flagSheets === 'SI' || esMismoDni(cleanPass, userDni));

      let dniRetorno = String(row[0]).trim();
      if (/^\d{1,7}$/.test(dniRetorno)) dniRetorno = dniRetorno.padStart(8, '0');

      return {
        status: 'success',
        usuario: {
          dni: dniRetorno,
          nombre: row[2],
          rol: row[3],
          programaCurso: row[4],
          debeCambiarPass: debeCambiar
        }
      };
    }
  }

  return { status: 'error', message: 'Usuario no encontrado.' };
}

/**
 * Valida de forma pura y ultrarrápida (sin escribir en celdas) si las credenciales siguen vigentes
 * Usado por el mecanismo de reconciliación Offline para autorizar o congelar la cola de sincronización.
 */
function apiValidarVigenciaCredenciales(dni, password) {
  if (!dni || !password) {
    return { status: 'success', vigente: false, motivo: 'Credenciales incompletas.' };
  }

  const ss = getDb();
  const sheet = ss.getSheetByName('USUARIOS');
  if (!sheet) return { status: 'error', message: 'Pestaña USUARIOS no encontrada.' };

  const data = sheet.getDataRange().getValues();
  const cleanDni = String(dni).trim();
  const cleanPass = String(password).trim();

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const userDni = String(row[0]).trim();
    const userPass = String(row[1]).trim();
    const estado = String(row[5]).trim().toUpperCase();

    if (esMismoDni(userDni, cleanDni)) {
      if (estado !== 'ACTIVO') {
        return { status: 'success', vigente: false, motivo: 'USUARIO_INACTIVO' };
      }

      const passValido = (userPass === cleanPass) || 
                         (cleanPass === userDni && !userPass) ||
                         esMismoDni(userPass, cleanPass) ||
                         esMismoDni(cleanPass, userDni);
      if (!passValido) {
        return { status: 'success', vigente: false, motivo: 'PASSWORD_MODIFICADO' };
      }

      let dniRetorno = String(row[0]).trim();
      if (/^\d{1,7}$/.test(dniRetorno)) dniRetorno = dniRetorno.padStart(8, '0');

      return {
        status: 'success',
        vigente: true,
        usuario: {
          dni: dniRetorno,
          nombre: row[2],
          rol: row[3]
        }
      };
    }
  }

  return { status: 'success', vigente: false, motivo: 'USUARIO_NO_EXISTE' };
}

function apiCambiarPassword(dni, passwordActual, passwordNueva) {
  if (!dni || !passwordNueva) {
    return { status: 'error', message: 'Datos incompletos.' };
  }

  const ss = getDb();
  const sheet = ss.getSheetByName('USUARIOS');
  if (!sheet) return { status: 'error', message: 'Pestaña USUARIOS no existe.' };

  const data = sheet.getDataRange().getValues();
  const cleanDni = String(dni).trim();

  for (let i = 1; i < data.length; i++) {
    if (esMismoDni(data[i][0], cleanDni)) {
      const actualRegistrada = String(data[i][1]).trim();
      const debeCambiar = String(data[i][6]).trim().toUpperCase() === 'SI';
      
      // Validación de contraseña actual:
      // Si el usuario está en primer ingreso (debeCambiar === true), se autoriza definir su nueva clave.
      // Si ya tiene clave personalizada, se valida con tolerancia a mayúsculas/minúsculas y ceros iniciales.
      if (actualRegistrada && passwordActual && !debeCambiar) {
        const coincideExacto = (actualRegistrada === String(passwordActual).trim());
        const coincideLower = (actualRegistrada.toLowerCase() === String(passwordActual).trim().toLowerCase());
        const coincideDni = esMismoDni(actualRegistrada, passwordActual) || esMismoDni(cleanDni, passwordActual);
        if (!coincideExacto && !coincideLower && !coincideDni) {
          return { status: 'error', message: 'La contraseña actual no coincide.' };
        }
      }

      // Actualizar a nueva contraseña
      sheet.getRange(i + 1, 2).setNumberFormat('@').setValue(passwordNueva);
      sheet.getRange(i + 1, 7).setValue('NO'); // Ya no debe cambiar contraseña

      return { status: 'success', message: 'Contraseña actualizada correctamente.' };
    }
  }

  return { status: 'error', message: 'Usuario no encontrado.' };
}

function apiResetPassword(dniAdmin, dniUsuario) {
  const ss = getDb();
  const sheet = ss.getSheetByName('USUARIOS');
  const data = sheet.getDataRange().getValues();
  const cleanUsuario = String(dniUsuario).trim();

  for (let i = 1; i < data.length; i++) {
    if (esMismoDni(data[i][0], cleanUsuario)) {
      let defaultPass = String(data[i][0]).trim(); // DNI como contraseña
      if (/^\d{1,7}$/.test(defaultPass)) defaultPass = defaultPass.padStart(8, '0');
      sheet.getRange(i + 1, 2).setNumberFormat('@').setValue(defaultPass);
      sheet.getRange(i + 1, 7).setValue('SI'); // Forzar cambio en siguiente login
      return { status: 'success', message: 'Contraseña restablecida al DNI exitosamente.' };
    }
  }
  return { status: 'error', message: 'Usuario no encontrado.' };
}

function apiGetUsuarios() {
  const ss = getDb();
  const sheet = ss.getSheetByName('USUARIOS');
  const data = sheet.getDataRange().getValues();
  const usuarios = [];

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!row[0]) continue;
    let dniStr = String(row[0]).trim();
    if (/^\d{1,7}$/.test(dniStr)) dniStr = dniStr.padStart(8, '0');

    usuarios.push({
      dni: dniStr,
      nombre: row[2],
      rol: row[3],
      programaCurso: row[4],
      estado: row[5],
      debeCambiarPass: row[6],
      ultimoAcceso: row[7],
      fechaCreacion: row[8]
    });
  }
  return { status: 'success', usuarios: usuarios };
}

function apiGuardarUsuario(u) {
  if (!u || !u.dni || !u.nombre || !u.rol) {
    return { status: 'error', message: 'Datos incompletos de usuario.' };
  }

  const ss = getDb();
  const sheet = ss.getSheetByName('USUARIOS');
  const data = sheet.getDataRange().getValues();
  const cleanDni = String(u.dni).trim();

  let targetRow = -1;
  for (let i = 1; i < data.length; i++) {
    if (esMismoDni(data[i][0], cleanDni)) {
      targetRow = i + 1;
      break;
    }
  }

  let dniFinal = cleanDni.replace(/^'+/, '');
  if (/^\d{1,7}$/.test(dniFinal)) dniFinal = dniFinal.padStart(8, '0');

  let passFinal = String(u.password || dniFinal).trim().replace(/^'+/, '');
  if (/^\d{1,7}$/.test(passFinal) && esMismoDni(passFinal, dniFinal)) passFinal = passFinal.padStart(8, '0');

  const rowValues = [
    dniFinal,
    passFinal,
    u.nombre,
    u.rol,
    u.programaCurso || '',
    u.estado || 'ACTIVO',
    (u.debeCambiarPass === true || u.debeCambiarPass === 'SI') ? 'SI' : 'NO',
    u.ultimoAcceso || '',
    u.fechaCreacion || new Date().toISOString()
  ];

  if (targetRow > 0) {
    sheet.getRange(targetRow, 1, 1, 2).setNumberFormat('@');
    sheet.getRange(targetRow, 1, 1, rowValues.length).setValues([rowValues]);
    return { status: 'success', message: 'Usuario actualizado.' };
  } else {
    const nextRow = sheet.getLastRow() + 1;
    sheet.getRange(nextRow, 1, 1, 2).setNumberFormat('@');
    sheet.appendRow(rowValues);
    return { status: 'success', message: 'Usuario creado.' };
  }
}

/**
 * Sincronización oficial de los 16 Docentes CETPRO 2026
 */
function sincronizarDocentesOficiales() {
  const docentes = [
    { dni: '10488185', nombre: 'Huachuñahuillo Marquina Ana Maria', rol: 'DOCENTE_CETPRO', programaCurso: 'CONFECCIÓN TEXTIL' },
    { dni: '46997151', nombre: 'Vilca Ayllon Gerson', rol: 'DOCENTE_CETPRO', programaCurso: 'OFIMATICA' },
    { dni: '73689769', nombre: 'Montes Bernal Angelo Andre', rol: 'DOCENTE_CETPRO', programaCurso: 'ADMINISTRACIÓN Y COMERCIO' },
    { dni: '10013629', nombre: 'Cordova Castro Olga Lidia', rol: 'DOCENTE_CETPRO', programaCurso: 'CONFECCIÓN TEXTIL' },
    { dni: '09383302', nombre: 'Montañez Huari Michaela', rol: 'DOCENTE_CETPRO', programaCurso: 'ESTÉTICA PERSONAL' },
    { dni: '09409485', nombre: 'Segura Santisteban Walter Santos', rol: 'DOCENTE_CETPRO', programaCurso: 'ELECTRICIDAD' },
    { dni: '09684293', nombre: 'Levano Campos Marlene Delia', rol: 'DOCENTE_CETPRO', programaCurso: 'ESTÉTICA PERSONAL' },
    { dni: '73140639', nombre: 'Celiz Pilco Axell Angel', rol: 'DOCENTE_CETPRO', programaCurso: 'SERVICIOS COMUNITARIOS' },
    { dni: '09925806', nombre: 'Fernandez Andrade Javier Martin', rol: 'DOCENTE_CETPRO', programaCurso: 'MECÁNICA' },
    { dni: '10593036', nombre: 'Ayala Sanginez Jenny Mercedes', rol: 'DOCENTE_CETPRO', programaCurso: 'ESTÉTICA PERSONAL' },
    { dni: '42515157', nombre: 'Mercado Huanuco Benjamín Jordán', rol: 'DOCENTE_CETPRO', programaCurso: 'COMUNICACIÓN AUDIOVISUAL' },
    { dni: '10008966', nombre: 'Lujan Urpi Rudy', rol: 'DOCENTE_CETPRO', programaCurso: 'OFIMATICA' },
    { dni: '41024430', nombre: 'Anampa Pillacca Maribel', rol: 'DOCENTE_CETPRO', programaCurso: 'PASTELERÍA Y PANADERÍA' },
    { dni: '41480933', nombre: 'Laurente Inga Irina Rita', rol: 'DOCENTE_CETPRO', programaCurso: 'TEXTIL Y CONFECCIÓN' },
    { dni: '09687673', nombre: 'Alvarado Garcia Cecilia Milagros', rol: 'DOCENTE_CETPRO', programaCurso: 'PASTELERÍA Y PANADERÍA' },
    { dni: '10241892', nombre: 'Zuñiga Segovia Flor De Maria', rol: 'DOCENTE_CETPRO', programaCurso: 'ADMINISTRACIÓN Y COMERCIO' }
  ];

  let actualizados = 0;
  let creados = 0;
  docentes.forEach(d => {
    const res = apiGuardarUsuario({
      dni: d.dni,
      password: d.dni,
      nombre: d.nombre,
      rol: d.rol,
      programaCurso: d.programaCurso,
      estado: 'ACTIVO',
      debeCambiarPass: true
    });
    if (res.message && res.message.includes('actualizado')) actualizados++;
    else creados++;
  });

  return { status: 'success', message: 'Sincronización completada. Creados: ' + creados + ', Actualizados: ' + actualizados };
}

/**
 * =========================================================================================
 * 4. BÚSQUEDA DE ESTUDIANTES EN MATRÍCULAS (Padrón Histórico desincorporado)
 * =========================================================================================
 */
function apiBuscarPorDni(dni) {
  if (!dni) return { status: 'error', message: 'DNI no especificado.' };

  const ss = getDb();
  const sheet = ss.getSheetByName('MATRICULAS');
  if (!sheet) return { status: 'success', encontrado: false, estudiante: null };

  const data = sheet.getDataRange().getValues();
  const cleanDni = String(dni).trim();

  // Buscar desde el registro más reciente hacia atrás para obtener los datos más actualizados
  for (let i = data.length - 1; i >= 1; i--) {
    const row = data[i];
    if (esMismoDni(row[5], cleanDni)) {
      return {
        status: 'success',
        encontrado: true,
        estudiante: {
          dni: String(row[5]).trim(),
          tipoDoc: 'DNI',
          apellidosNombres: row[6],
          fnac: row[10] || '',
          edad: row[11] || '',
          sexo: row[12] || '',
          direccion: row[13] || '',
          distrito: row[14] || '',
          celular: row[15] || '',
          estudios: row[16] || '',
          correo: row[17] || '',
          discapacidad: row[18] || 'NINGUNA',
          ultimoCurso: row[3] || '',
          ultimoPeriodo: row[1] || ''
        }
      };
    }
  }

  return { status: 'success', encontrado: false, estudiante: null };
}

function apiGetPadron(filtro) {
  return {
    status: 'success',
    message: 'Padrón Histórico formalmente desincorporado. La información se gestiona en MATRICULAS y alumnos_data.js.',
    estudiantes: []
  };
}

function apiGuardarEstudiantePadron(e) {
  return {
    status: 'success',
    message: 'Operación omitida: Padrón Histórico desincorporado.'
  };
}

/**
 * =========================================================================================
 * 5. MÓDULO DE MATRÍCULAS (Totalmente compatible con Secretaría y Docentes)
 * =========================================================================================
 */
function apiGetMatriculas(periodoFiltro) {
  const ss = getDb();
  const sheet = ss.getSheetByName('MATRICULAS');
  if (!sheet) return { status: 'success', students: [], total: 0 };

  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { status: 'success', students: [], total: 0 };

  const headers = data[0].map(h => String(h || '').trim().toUpperCase().replace(/[\s\-_]/g, ''));
  const colMap = {};
  headers.forEach((h, idx) => { colMap[h] = idx; });

  const getVal = (row, ...keys) => {
    for (const k of keys) {
      if (colMap[k] !== undefined && row[colMap[k]] !== undefined) {
        return row[colMap[k]];
      }
    }
    return '';
  };

  const students = [];
  const cleanPeriodo = periodoFiltro ? String(periodoFiltro).trim().toUpperCase() : null;

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const rId = getVal(row, 'ID', 'IDMATRICULA');
    const rDni = getVal(row, 'DNI', 'DNIESTUDIANTE');
    const rNom = getVal(row, 'APELLIDOSNOMBRES');
    if (!rId && !rDni && !rNom) continue;

    const rPeriodo = String(getVal(row, 'PERIODO')).trim().toUpperCase();
    if (cleanPeriodo && rPeriodo && rPeriodo !== cleanPeriodo) continue;

    students.push({
      id: rId,
      periodo: getVal(row, 'PERIODO'),
      nivel: getVal(row, 'NIVEL') || (String(getVal(row, 'CURSO')).includes('CEBA') ? 'CEBA' : 'CETPRO'),
      apellidos: getVal(row, 'APELLIDOS'),
      nombres: getVal(row, 'NOMBRES'),
      apellidosNombres: rNom || `${getVal(row, 'APELLIDOS')} ${getVal(row, 'NOMBRES')}`.trim(),
      curso: getVal(row, 'CURSO', 'CURSOPROGRAMA'),
      docente: getVal(row, 'DOCENTE', 'DOCENTENOMBRE'),
      recibo: getVal(row, 'RECIBO', 'NUMRECIBO'),
      monto: getVal(row, 'MONTO'),
      tipoDoc: getVal(row, 'TIPODOC') || 'DNI',
      dni: rDni,
      fnac: getVal(row, 'FNAC', 'FECHANACIMIENTO'),
      edad: getVal(row, 'EDAD'),
      sexo: getVal(row, 'SEXO'),
      direccion: getVal(row, 'DIRECCION'),
      distrito: getVal(row, 'DISTRITO'),
      celular: getVal(row, 'CELULAR', 'TELEFONO'),
      estudios: getVal(row, 'ESTUDIOS'),
      correo: getVal(row, 'CORREO', 'EMAIL'),
      discapacidad: getVal(row, 'DISCAPACIDAD') || 'NINGUNA',
      observaciones: getVal(row, 'OBSERVACION', 'OBSERVACIONES'),
      fechaRegistro: getVal(row, 'FECHAREGISTRO'),
      horaRegistro: getVal(row, 'HORAREGISTRO'),
      registradoPor: getVal(row, 'REGISTRADOPOR') || 'SECRETARIA'
    });
  }

  return {
    status: 'success',
    students: students,
    total: students.length
  };
}

function apiGuardarMatricula(s) {
  if (!s || (!s.dni && !s.apellidosNombres)) {
    return { status: 'error', message: 'Datos de matrícula inválidos.' };
  }

  const ss = getDb();
  const sheet = ss.getSheetByName('MATRICULAS');
  const data = sheet.getDataRange().getValues();

  const id = s.id || ('MAT-' + (s.periodo || '2026-II') + '-' + String(s.dni).trim() + '-' + Date.now().toString(36));
  const uniqueKey = id;

  let targetRow = -1;
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim() === uniqueKey) {
      targetRow = i + 1;
      break;
    }
  }

  // Leer los encabezados reales de la Fila 1 de la hoja para mapear exactamente cada columna
  const headers = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 24)).getValues()[0];
  
  // Separar apellidos y nombres si vienen juntos
  let apellidosCalculados = s.apellidos || '';
  let nombresCalculados = s.nombres || '';
  const apNom = (s.apellidosNombres || '').trim();
  if ((!apellidosCalculados || !nombresCalculados) && apNom) {
    const parts = apNom.split(/\s+/);
    if (parts.length >= 3) {
      apellidosCalculados = parts.slice(0, 2).join(' ');
      nombresCalculados = parts.slice(2).join(' ');
    } else if (parts.length === 2) {
      apellidosCalculados = parts[0];
      nombresCalculados = parts[1];
    } else {
      apellidosCalculados = apNom;
      nombresCalculados = '';
    }
  }

  const now = new Date();
  const fechaStr = now.toLocaleDateString('es-PE', { timeZone: 'America/Lima' });
  const horaStr = now.toLocaleTimeString('es-PE', { timeZone: 'America/Lima' });

  const rowValues = headers.map(h => {
    const headerClean = String(h || '').trim().toUpperCase().replace(/[\s\-_]/g, '');
    switch (headerClean) {
      case 'ID':
      case 'IDMATRICULA':
        return id;
      case 'PERIODO':
        return s.periodo || '2026-II';
      case 'NIVEL':
        return s.nivel || (String(s.curso || '').includes('CEBA') ? 'CEBA' : 'CETPRO');
      case 'APELLIDOS':
        return apellidosCalculados.toUpperCase();
      case 'NOMBRES':
        return nombresCalculados.toUpperCase();
      case 'APELLIDOSNOMBRES':
        return apNom.toUpperCase();
      case 'CURSO':
      case 'CURSOPROGRAMA':
        return (s.curso || s.cursoNombre || '').toUpperCase();
      case 'DOCENTE':
      case 'DOCENTENOMBRE':
        return (s.docente || s.docenteNombre || '').toUpperCase();
      case 'RECIBO':
      case 'NUMRECIBO':
        return s.recibo || '';
      case 'MONTO':
        return parseFloat(s.monto) || 0;
      case 'TIPODOC':
        return s.tipoDoc || 'DNI';
      case 'DNI':
      case 'DNIESTUDIANTE':
        return s.dni || '';
      case 'FNAC':
      case 'FECHANACIMIENTO':
        return s.fnac || s.fechaNacimiento || '';
      case 'EDAD':
        return s.edad || '';
      case 'SEXO':
        return s.sexo || '';
      case 'DIRECCION':
        return s.direccion || '';
      case 'DISTRITO':
        return (s.distrito || '').toUpperCase();
      case 'CELULAR':
      case 'TELEFONO':
        return s.celular || '';
      case 'ESTUDIOS':
        return s.estudios || '';
      case 'CORREO':
      case 'EMAIL':
        return s.correo || '';
      case 'DISCAPACIDAD':
        return s.discapacidad || 'NINGUNA';
      case 'OBSERVACION':
      case 'OBSERVACIONES':
        return s.observaciones || '';
      case 'FECHAREGISTRO':
        return fechaStr;
      case 'HORAREGISTRO':
        return horaStr;
      case 'REGISTRADOPOR':
        return s.registradoPor || 'SECRETARIA';
      case 'ESTADO':
      case 'ESTADOMATRICULA':
        return s.estado || 'MATRICULADO';
      case 'MEDIOPAGO':
        return s.medioPago || 'EFECTIVO';
      default:
        return '';
    }
  });

  if (targetRow > 0) {
    sheet.getRange(targetRow, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }

  // Registrar en Caja automáticamente SOLO si es una NUEVA matrícula (targetRow <= 0) y no se solicitó omitir
  if (targetRow <= 0 && !s.omitirCaja && s.recibo && parseFloat(s.monto) > 0) {
    apiRegistrarMovimientoCaja({
      periodo: s.periodo,
      tipo: 'INGRESO',
      concepto: 'MATRICULA',
      recibo: s.recibo,
      monto: s.monto,
      medioPago: s.medioPago || 'EFECTIVO',
      dniCliente: s.dni,
      nombreCliente: s.apellidosNombres,
      cajero: s.registradoPor || 'SECRETARIA',
      observaciones: 'Curso: ' + s.curso
    });
  }

  return { status: 'success', message: 'Matrícula guardada con éxito.', id: id };
}

function apiSyncBatchMatriculas(list) {
  if (!list || !Array.isArray(list)) {
    return { status: 'error', message: 'Lista vacía o inválida.' };
  }

  let procesados = 0;
  list.forEach(item => {
    try {
      apiGuardarMatricula(item);
      procesados++;
    } catch (e) {
      console.warn('Error guardando item en batch:', e);
    }
  });

  return { status: 'success', procesados: procesados };
}

/**
 * Corrige y sanea nombres con caracteres corruptos (\ufffd o tildes/eñes dañadas) en MATRICULAS.
 * Modifica EXCLUSIVAMENTE las columnas de nombres sin tocar ningún otro campo ni alterar CAJA.
 */
function apiCorregirNombresMatriculas(alumnosList) {
  if (!alumnosList || !Array.isArray(alumnosList) || alumnosList.length === 0) {
    return { status: 'error', message: 'Lista de alumnos para corregir vacía o inválida.' };
  }

  const ss = getDb();
  const sheet = ss.getSheetByName('MATRICULAS');
  if (!sheet) return { status: 'error', message: 'Pestaña MATRICULAS no encontrada.' };

  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { status: 'error', message: 'No hay datos en MATRICULAS.' };

  const headers = data[0].map(h => String(h || '').trim().toUpperCase().replace(/[\s\-_]/g, ''));
  const colMap = {};
  headers.forEach((h, idx) => { colMap[h] = idx; });

  const colId = colMap['ID'] !== undefined ? colMap['ID'] : colMap['IDMATRICULA'];
  const colDni = colMap['DNI'] !== undefined ? colMap['DNI'] : colMap['DNIESTUDIANTE'];
  const colApNom = colMap['APELLIDOSNOMBRES'];
  const colAp = colMap['APELLIDOS'];
  const colNom = colMap['NOMBRES'];

  if (colApNom === undefined) {
    return { status: 'error', message: 'Columna APELLIDOS_NOMBRES no encontrada.' };
  }

  const correccionesMap = {};
  alumnosList.forEach(a => {
    if (a.id) correccionesMap['ID:' + String(a.id).trim()] = a;
    if (a.dni) {
      const cleanDni = String(a.dni).trim().replace(/^0+/, '');
      if (cleanDni) correccionesMap['DNI:' + cleanDni] = a;
    }
  });

  let corregidos = 0;
  const correcciones = [];

  for (let i = 1; i < data.length; i++) {
    const rowId = colId !== undefined ? String(data[i][colId]).trim() : '';
    const rowDniRaw = colDni !== undefined ? String(data[i][colDni]).trim() : '';
    const rowDniClean = rowDniRaw.replace(/^0+/, '');

    let match = null;
    if (rowId && correccionesMap['ID:' + rowId]) {
      match = correccionesMap['ID:' + rowId];
    } else if (rowDniClean && correccionesMap['DNI:' + rowDniClean]) {
      match = correccionesMap['DNI:' + rowDniClean];
    }

    if (match && match.apellidosNombres) {
      const nuevoNom = String(match.apellidosNombres).trim();
      const actualNom = String(data[i][colApNom]).trim();

      let apellidosCalc = match.apellidos || '';
      let nombresCalc = match.nombres || '';
      if ((!apellidosCalc || !nombresCalc) && nuevoNom) {
        const parts = nuevoNom.split(/\s+/);
        if (parts.length >= 3) {
          apellidosCalc = parts.slice(0, 2).join(' ');
          nombresCalc = parts.slice(2).join(' ');
        } else if (parts.length === 2) {
          apellidosCalc = parts[0];
          nombresCalc = parts[1];
        } else {
          apellidosCalc = nuevoNom;
          nombresCalc = '';
        }
      }

      sheet.getRange(i + 1, colApNom + 1).setValue(nuevoNom);
      if (colAp !== undefined && apellidosCalc) {
        sheet.getRange(i + 1, colAp + 1).setValue(apellidosCalc);
      }
      if (colNom !== undefined && nombresCalc) {
        sheet.getRange(i + 1, colNom + 1).setValue(nombresCalc);
      }

      corregidos++;
      correcciones.push({ id: rowId, dni: rowDniRaw, anterior: actualNom, nuevo: nuevoNom });
    }
  }

  return {
    status: 'success',
    corregidos: corregidos,
    totalSolicitados: alumnosList.length,
    correcciones: correcciones
  };
}

/**
 * Función de Ejecución Directa en Apps Script para reparar los 27 registros con tildes y eñes
 * dañadas en BD_SISTEMA_PEBAL_2026.
 * Puede ejecutarse directamente desde el botón "Ejecutar" en el editor de Apps Script.
 */
function repararNombresDirecto() {
  const lista27AlumnosOficiales = [
    { id: 'ALU-023', dni: '08367144', apellidosNombres: 'Ccoriñaupa Reynoso Constantino' },
    { id: 'ALU-031', dni: '73857222', apellidosNombres: 'Nuñez Alania Juana Elizabeth' },
    { id: 'ALU-046', dni: '60873106', apellidosNombres: 'Hernandez Avandeaño Alexandro Mauricio' },
    { id: 'ALU-053', dni: '10015405', apellidosNombres: 'Pinto Nuñez Silvana' },
    { id: 'ALU-056', dni: '76168451', apellidosNombres: 'Valencia Soto Brayan Jesús' },
    { id: 'ALU-066', dni: '10013532', apellidosNombres: 'Abendaño Carrion Gregoria' },
    { id: 'ALU-080', dni: '08976414', apellidosNombres: 'Dueñas Ayala Sixto' },
    { id: 'ALU-082', dni: '003290280', apellidosNombres: 'Peña Endrina Nazareth' },
    { id: 'ALU-100', dni: '08375396', apellidosNombres: 'Cordova Cerdan Rosa María' },
    { id: 'ALU-107', dni: '10030117', apellidosNombres: 'Alvarez Vega Saúl' },
    { id: 'ALU-115', dni: '75359566', apellidosNombres: 'Alvarado Zamora Esmeña Yamili' },
    { id: 'ALU-153', dni: '',         apellidosNombres: 'Callapiña Paucar Silveria' },
    { id: 'ALU-160', dni: '73605041', apellidosNombres: 'Azañero Cruzado Yonathan Fidel' },
    { id: 'ALU-173', dni: '40480571', apellidosNombres: 'Muñoz Rios Marcela Eugenia' },
    { id: 'ALU-188', dni: '73561921', apellidosNombres: 'Flores Tarmeño Genesis Magdiel' },
    { id: 'ALU-200', dni: '40480571', apellidosNombres: 'Muñoz Rios Marcela Eugenia' },
    { id: 'ALU-202', dni: '75456067', apellidosNombres: 'Cori Saldaña Juan David' },
    { id: 'ALU-212', dni: '09834127', apellidosNombres: 'Sauñe Palacios Juan Carlos' },
    { id: 'ALU-237', dni: '09579066', apellidosNombres: 'Gonzales Ñuflo Javier Raymundo' },
    { id: 'ALU-265', dni: '10019471', apellidosNombres: 'Correa Peña Maria Diana' },
    { id: 'ALU-276', dni: '75419666', apellidosNombres: 'Baños Buillon Arayza Yamile' },
    { id: 'ALU-321', dni: '10010745', apellidosNombres: 'Nuñez Quispe Hernan' },
    { id: 'ALU-333', dni: '47349898', apellidosNombres: 'Ccorahua Peña Julio Cesar' },
    { id: 'ALU-335', dni: '',         apellidosNombres: 'Ludeña Vega Alessandro David' },
    { id: 'ALU-337', dni: '74496360', apellidosNombres: 'Farfan Veliz Fernando José' },
    { id: 'ALU-342', dni: '007334657', apellidosNombres: 'Patiño Gonzales Jesus Rafael' },
    { id: 'ALU-357', dni: '70239660', apellidosNombres: 'Mendoza Quicaño Dayana Angelica' }
  ];

  const resultado = apiCorregirNombresMatriculas(lista27AlumnosOficiales);
  Logger.log('Resultado de reparación: ' + JSON.stringify(resultado));
  return resultado;
}

/**
 * =========================================================================================
 * 6. MÓDULO DE ASISTENCIAS
 * =========================================================================================
 */
function apiGetAsistencias(periodo, curso, fecha) {
  const ss = getDb();
  const sheet = ss.getSheetByName('ASISTENCIAS');
  if (!sheet) return { status: 'success', asistencias: [] };

  const data = sheet.getDataRange().getValues();
  const list = [];

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const rFecha = String(row[1]).trim();
    const rPeriodo = String(row[2]).trim().toUpperCase();
    const rCurso = String(row[3]).trim().toUpperCase();

    if (periodo && rPeriodo !== String(periodo).trim().toUpperCase()) continue;
    if (curso && rCurso !== String(curso).trim().toUpperCase()) continue;
    if (fecha && rFecha !== String(fecha).trim()) continue;

    list.push({
      id: row[0],
      fecha: row[1],
      periodo: row[2],
      curso: row[3],
      docenteDni: row[4],
      docenteNombre: row[5],
      estudianteDni: row[6],
      estudianteNombre: row[7],
      estado: row[8],
      tema: row[9],
      timestamp: row[10]
    });
  }

  return { status: 'success', asistencias: list };
}

function apiGuardarAsistencias(asistenciasList) {
  if (!asistenciasList || !Array.isArray(asistenciasList)) {
    return { status: 'error', message: 'Lista de asistencias inválida.' };
  }

  const ss = getDb();
  const sheet = ss.getSheetByName('ASISTENCIAS');
  
  asistenciasList.forEach(a => {
    const id = a.id || ('ASI-' + Date.now() + '-' + Math.floor(Math.random()*1000));
    sheet.appendRow([
      id,
      a.fecha || Utilities.formatDate(new Date(), 'GMT-5', 'yyyy-MM-dd'),
      a.periodo || '2026-II',
      (a.curso || '').toUpperCase(),
      a.docenteDni || '',
      (a.docenteNombre || '').toUpperCase(),
      a.estudianteDni || '',
      (a.estudianteNombre || '').toUpperCase(),
      a.estado || 'P', // P, T, F, J
      a.tema || '',
      new Date().toISOString()
    ]);
  });

  return { status: 'success', guardados: asistenciasList.length };
}

/**
 * =========================================================================================
 * 7. MÓDULO DE CAJA Y ARQUEO
 * =========================================================================================
 */
function apiGetCaja(fechaDesde, fechaHasta) {
  const ss = getDb();
  const sheet = ss.getSheetByName('CAJA');
  if (!sheet) return { status: 'success', movimientos: [], totalIngresos: 0, totalEgresos: 0 };

  const data = sheet.getDataRange().getValues();
  const movimientos = [];
  let totalIngresos = 0;
  let totalEgresos = 0;

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!row[0]) continue;

    const monto = parseFloat(row[6]) || 0;
    const tipo = String(row[3]).trim().toUpperCase();
    const estado = String(row[11]).trim().toUpperCase();

    if (estado !== 'ANULADO') {
      if (tipo === 'INGRESO') totalIngresos += monto;
      if (tipo === 'EGRESO') totalEgresos += monto;
    }

    movimientos.push({
      id: row[0],
      fecha: row[1],
      periodo: row[2],
      tipo: row[3],
      concepto: row[4],
      recibo: row[5],
      monto: monto,
      medioPago: row[7],
      dniCliente: row[8],
      nombreCliente: row[9],
      cajero: row[10],
      estado: row[11],
      observaciones: row[12],
      timestamp: row[13]
    });
  }

  return {
    status: 'success',
    movimientos: movimientos,
    balance: totalIngresos - totalEgresos,
    totalIngresos: totalIngresos,
    totalEgresos: totalEgresos
  };
}

function apiRegistrarMovimientoCaja(m) {
  if (!m || !m.monto) return { status: 'error', message: 'Datos de movimiento inválidos.' };

  const ss = getDb();
  const sheet = ss.getSheetByName('CAJA');
  const id = m.id || ('CAJ-' + Date.now().toString(36) + '-' + Math.floor(Math.random()*1000));

  sheet.appendRow([
    id,
    m.fecha || Utilities.formatDate(new Date(), 'GMT-5', 'yyyy-MM-dd'),
    m.periodo || '2026-II',
    (m.tipo || 'INGRESO').toUpperCase(),
    (m.concepto || 'MATRICULA').toUpperCase(),
    m.recibo || '',
    parseFloat(m.monto) || 0,
    m.medioPago || 'EFECTIVO',
    m.dniCliente || '',
    (m.nombreCliente || '').toUpperCase(),
    m.cajero || 'SECRETARIA',
    m.estado || 'EMITIDO',
    m.observaciones || '',
    new Date().toISOString()
  ]);

  return { status: 'success', message: 'Movimiento registrado en Caja.', id: id };
}

/**
 * =========================================================================================
 * MANTENIMIENTO — PURGA DE DATOS DE ALUMNOS (Ciclo anterior)
 * ⚠️ SEGURIDAD CRÍTICA: Esta función NUNCA modifica la pestaña USUARIOS.
 * Solo limpia: MATRICULAS, ASISTENCIAS y CAJA (borrado de filas de datos, fila 1 intacta).
 * Invoke: POST {"action": "purgarDatosAlumnos"}
 * =========================================================================================
 */
function apiPurgarDatosAlumnos() {
  const HOJAS_A_PURGAR = ['MATRICULAS', 'ASISTENCIAS', 'CAJA'];
  // ⛔ Lista de hojas PROHIBIDAS — nunca se tocan
  const HOJAS_PROTEGIDAS = ['USUARIOS', 'ANEXO1_ESTADO', 'ANEXOS_CURRICULA'];

  const ss = getDb();
  const informe = [];

  HOJAS_A_PURGAR.forEach(function(nombreHoja) {
    // Doble seguro: si por error se coló alguna hoja protegida, la saltamos
    if (HOJAS_PROTEGIDAS.includes(nombreHoja)) {
      informe.push({ hoja: nombreHoja, estado: 'OMITIDA (protegida)' });
      return;
    }

    const sheet = ss.getSheetByName(nombreHoja);
    if (!sheet) {
      informe.push({ hoja: nombreHoja, estado: 'NO ENCONTRADA' });
      return;
    }

    const totalFilas = sheet.getLastRow();

    if (totalFilas <= 1) {
      // Solo tiene encabezado o está vacía; no hay nada que borrar
      informe.push({ hoja: nombreHoja, estado: 'VACÍA (solo encabezados)', filasBorradas: 0 });
      return;
    }

    // Borrar desde fila 2 hasta la última fila con datos
    const filasDatos = totalFilas - 1;
    sheet.deleteRows(2, filasDatos);

    informe.push({ hoja: nombreHoja, estado: 'PURGADA', filasBorradas: filasDatos });
  });

  // Verificar que USUARIOS sigue intacta (solo conteo, sin modificar)
  const hojaUsuarios = ss.getSheetByName('USUARIOS');
  const filasTotalesUsuarios = hojaUsuarios ? hojaUsuarios.getLastRow() - 1 : 0;

  return {
    status: 'success',
    message: 'Purga completada. USUARIOS intacta.',
    informe: informe,
    verificacion: {
      USUARIOS: 'NO MODIFICADA — ' + filasTotalesUsuarios + ' usuario(s) vigente(s)',
      timestamp: new Date().toISOString()
    }
  };
}

/**
 * =========================================================================================
 * 7. MÓDULO DE BACKUP AUTOMÁTICO DIARIO EN GOOGLE DRIVE
 * =========================================================================================
 */

/**
 * Realiza una copia de respaldo diaria de la base de datos BD_SISTEMA_PEBAL_2026
 * en la carpeta 'BACKUPS_SISTEMA_PEBAL' dentro de Google Drive.
 * Nombra la copia como: BACKUP_BD_PEBAL_YYYY-MM-DD
 * Elimina automáticamente respaldos con más de 30 días de antigüedad.
 */
function ejecutarBackupDiario() {
  try {
    const ss = getDb();
    if (!ss) {
      throw new Error('No se pudo acceder a la hoja de cálculo de la base de datos.');
    }

    const archivoOriginal = DriveApp.getFileById(ss.getId());
    const nombreCarpeta = 'BACKUPS_SISTEMA_PEBAL';

    // 1. Buscar o crear automáticamente la carpeta BACKUPS_SISTEMA_PEBAL
    const carpetas = DriveApp.getFoldersByName(nombreCarpeta);
    let carpetaBackup;
    if (carpetas.hasNext()) {
      carpetaBackup = carpetas.next();
    } else {
      carpetaBackup = DriveApp.createFolder(nombreCarpeta);
      Logger.log('Carpeta creada en Drive: ' + nombreCarpeta);
    }

    // 2. Generar nombre de respaldo con la fecha actual (Zona horaria de Lima / GMT-5)
    const timeZone = Session.getScriptTimeZone() || 'America/Lima';
    const fechaHoyStr = Utilities.formatDate(new Date(), timeZone, 'yyyy-MM-dd');
    const nombreBackup = 'BACKUP_BD_PEBAL_' + fechaHoyStr;

    // 3. Crear la copia de respaldo de la hoja dentro de la carpeta
    const archivoCopia = archivoOriginal.makeCopy(nombreBackup, carpetaBackup);
    Logger.log('Backup creado con éxito: ' + nombreBackup + ' (ID: ' + archivoCopia.getId() + ')');

    // 4. Limpieza de respaldos con más de 30 días de antigüedad
    const DIAS_RETENCION = 30;
    const tiempoLimiteMs = DIAS_RETENCION * 24 * 60 * 60 * 1000;
    const ahoraMs = new Date().getTime();
    const archivos = carpetaBackup.getFiles();
    let eliminados = 0;

    while (archivos.hasNext()) {
      const arch = archivos.next();
      const archNombre = arch.getName();
      // Solo evaluar copias de backup que comiencen con el prefijo oficial
      if (archNombre.indexOf('BACKUP_BD_PEBAL_') === 0 && arch.getId() !== archivoCopia.getId()) {
        const creadoMs = arch.getDateCreated().getTime();
        if (ahoraMs - creadoMs > tiempoLimiteMs) {
          arch.setTrashed(true);
          eliminados++;
          Logger.log('Backup antiguo eliminado (>30 días): ' + archNombre);
        }
      }
    }

    return {
      status: 'success',
      message: 'Backup diario generado con éxito.',
      backupNombre: nombreBackup,
      backupId: archivoCopia.getId(),
      carpeta: nombreCarpeta,
      carpetaId: carpetaBackup.getId(),
      archivosAntiguosEliminados: eliminados,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    Logger.log('Error al ejecutar backup diario: ' + error.message);
    return {
      status: 'error',
      message: 'Error al ejecutar backup diario: ' + error.message
    };
  }
}

/**
 * Configura un disparador de reloj (Clock Trigger) para que ejecutarBackupDiario()
 * se ejecute automáticamente todas las noches a las 11:00 PM (23:00 hrs).
 * Previene disparadores duplicados eliminando configuraciones previas de la misma función.
 */
function instalarActivadorBackupDiario() {
  try {
    const funcionNombre = 'ejecutarBackupDiario';

    // 1. Eliminar disparadores previos con el mismo nombre para evitar duplicados
    const triggers = ScriptApp.getProjectTriggers();
    let anterioresEliminados = 0;
    for (let i = 0; i < triggers.length; i++) {
      if (triggers[i].getHandlerFunction() === funcionNombre) {
        ScriptApp.deleteTrigger(triggers[i]);
        anterioresEliminados++;
      }
    }

    // 2. Crear el nuevo disparador diario a las 23:00 hrs
    const nuevoTrigger = ScriptApp.newTrigger(funcionNombre)
      .timeBased()
      .everyDays(1)
      .atHour(23)
      .create();

    Logger.log('Activador de backup diario instalado para las 23:00 hrs. ID: ' + nuevoTrigger.getUniqueId());

    return {
      status: 'success',
      message: 'Activador de backup diario configurado exitosamente a las 23:00 hrs (11:00 PM).',
      triggerId: nuevoTrigger.getUniqueId(),
      anterioresEliminados: anterioresEliminados
    };
  } catch (error) {
    Logger.log('Error al instalar activador de backup diario: ' + error.message);
    return {
      status: 'error',
      message: 'Error al instalar activador de backup: ' + error.message
    };
  }
}

/**
 * =========================================================================================
 * 10. MÓDULO ANEXO 1 — Estado de cursos por docente
 * =========================================================================================
 */

/**
 * Guarda o actualiza el estado de los cursos del Anexo 1 para un docente.
 * Usa la pestaña ANEXO1_ESTADO de Google Sheets.
 * Cada docente ocupa UNA fila (upsert por DOCENTE_KEY + PERIODO).
 */
function apiGuardarEstadoAnexo1(docenteKey, cursos) {
  if (!docenteKey || !cursos) {
    return { status: 'error', message: 'docenteKey y cursos son requeridos.' };
  }

  try {
    const ss = getDb();
    let sheet = ss.getSheetByName('ANEXO1_ESTADO');
    if (!sheet) {
      // Crear la pestaña si no existe (debería haber sido creada por setupInicial)
      sheet = ss.insertSheet('ANEXO1_ESTADO');
      sheet.setTabColor('#2E7D32');
      sheet.appendRow(['DOCENTE_KEY', 'DOCENTE_NOMBRE', 'PERIODO', 'CURSOS_JSON', 'TOTAL_CURSOS', 'CURSOS_LISTOS', 'ULTIMA_ACTUALIZACION']);
      const hr = sheet.getRange(1, 1, 1, 7);
      hr.setBackground('#2E7D32');
      hr.setFontColor('#FFFFFF');
      hr.setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const cursosArray = Array.isArray(cursos) ? cursos : [];
    const periodo = cursosArray.length > 0 ? (cursosArray[0].periodo || '2026-II') : '2026-II';
    const docenteKeyUp = String(docenteKey).trim().toUpperCase();

    // Buscar si ya existe una fila para este docente + periodo
    const data = sheet.getDataRange().getValues();
    let filaExistente = -1;
    for (let i = 1; i < data.length; i++) {
      const rowKey = String(data[i][0] || '').trim().toUpperCase();
      const rowPeriodo = String(data[i][2] || '').trim();
      if (rowKey === docenteKeyUp && rowPeriodo === String(periodo).trim()) {
        filaExistente = i + 1; // 1-indexed
        break;
      }
    }

    // Calcular el nombre del docente (tomar del primer curso que lo tenga)
    let docenteNombre = '';
    for (const c of cursosArray) {
      if (c.docenteNombre) { docenteNombre = c.docenteNombre; break; }
    }

    const totalCursos = cursosArray.length;
    const cursosListos = cursosArray.filter(c => c.status === 'ready' || c.status === 'done').length;
    const ahora = new Date().toISOString();
    const cursosJson = JSON.stringify(cursosArray);

    const nuevaFila = [docenteKeyUp, docenteNombre, String(periodo).trim(), cursosJson, totalCursos, cursosListos, ahora];

    if (filaExistente > 0) {
      sheet.getRange(filaExistente, 1, 1, 7).setValues([nuevaFila]);
    } else {
      sheet.appendRow(nuevaFila);
    }

    return {
      status: 'success',
      message: `Estado del Anexo 1 guardado para ${docenteKeyUp}. ${cursosListos}/${totalCursos} cursos listos.`,
      totalCursos: totalCursos,
      cursosListos: cursosListos
    };

  } catch (e) {
    Logger.log('Error en apiGuardarEstadoAnexo1: ' + e.toString());
    return { status: 'error', message: 'Error al guardar estado del Anexo 1: ' + e.toString() };
  }
}

/**
 * Obtiene el estado de los cursos del Anexo 1 desde Google Sheets.
 * Si se pasa docenteKey, retorna solo ese docente. Si no, retorna todos.
 */
function apiGetEstadoAnexo1(docenteKey) {
  try {
    const ss = getDb();
    const sheet = ss.getSheetByName('ANEXO1_ESTADO');
    if (!sheet || sheet.getLastRow() <= 1) {
      return { status: 'success', registros: [], total: 0 };
    }

    const data = sheet.getDataRange().getValues();
    const cleanKey = docenteKey ? String(docenteKey).trim().toUpperCase() : null;

    const registros = [];
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const rowKey = String(row[0] || '').trim().toUpperCase();
      if (!rowKey) continue;
      if (cleanKey && rowKey !== cleanKey) continue;

      let cursosArray = [];
      try {
        cursosArray = JSON.parse(String(row[3] || '[]'));
      } catch (pe) {
        cursosArray = [];
      }

      registros.push({
        docenteKey: rowKey,
        docenteNombre: row[1] || '',
        periodo: row[2] || '',
        cursos: cursosArray,
        totalCursos: row[4] || 0,
        cursosListos: row[5] || 0,
        ultimaActualizacion: row[6] || ''
      });
    }

    return {
      status: 'success',
      registros: registros,
      total: registros.length
    };

  } catch (e) {
    Logger.log('Error en apiGetEstadoAnexo1: ' + e.toString());
    return { status: 'error', message: 'Error al obtener estado del Anexo 1: ' + e.toString() };
  }
}

/**
 * =========================================================================================
 * 11. MÓDULO ANEXOS CURRICULARES (ANEXOS 2, 3 Y 4) — Sincronización Curricular
 * =========================================================================================
 */

/**
 * Guarda o actualiza la programación y estructura curricular de los Anexos en Google Sheets.
 * Usa la pestaña ANEXOS_CURRICULA.
 * Realiza un upsert basado en DOCENTE_KEY + CURSO_ID.
 */
function apiGuardarCurriculaAnexos(docenteKey, cursoId, payload) {
  if (!docenteKey || !cursoId) {
    return { status: 'error', message: 'docente y cursoId son requeridos.' };
  }

  try {
    const ss = getDb();
    let sheet = ss.getSheetByName('ANEXOS_CURRICULA');
    if (!sheet) {
      sheet = ss.insertSheet('ANEXOS_CURRICULA');
      sheet.setTabColor('#00796B');
      sheet.appendRow(['DOCENTE_KEY', 'CURSO_ID', 'PAYLOAD_JSON', 'ULTIMA_ACTUALIZACION']);
      const hr = sheet.getRange(1, 1, 1, 4);
      hr.setBackground('#00796B');
      hr.setFontColor('#FFFFFF');
      hr.setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const cleanDocenteKey = String(docenteKey).trim().toUpperCase();
    const cleanCursoId = String(cursoId).trim();
    const ahora = new Date().toISOString();

    let payloadStr = '{}';
    if (payload !== undefined && payload !== null) {
      payloadStr = typeof payload === 'string' ? payload : JSON.stringify(payload);
    }

    // Buscar si ya existe la fila para este docente y curso
    const data = sheet.getDataRange().getValues();
    let filaExistente = -1;
    for (let i = 1; i < data.length; i++) {
      const rowDocKey = String(data[i][0] || '').trim().toUpperCase();
      const rowCursoId = String(data[i][1] || '').trim();
      if (rowDocKey === cleanDocenteKey && rowCursoId === cleanCursoId) {
        filaExistente = i + 1; // 1-indexed
        break;
      }
    }

    const nuevaFila = [cleanDocenteKey, cleanCursoId, payloadStr, ahora];

    if (filaExistente > 0) {
      sheet.getRange(filaExistente, 1, 1, 4).setValues([nuevaFila]);
    } else {
      sheet.appendRow(nuevaFila);
    }

    return {
      status: 'success',
      message: 'Currícula guardada con éxito en Google Sheets.',
      docente: cleanDocenteKey,
      cursoId: cleanCursoId,
      timestamp: ahora
    };

  } catch (e) {
    Logger.log('Error en apiGuardarCurriculaAnexos: ' + e.toString());
    return { status: 'error', message: 'Error al guardar currícula de anexos: ' + e.toString() };
  }
}

/**
 * Obtiene la currícula y programación de Anexos desde Google Sheets.
 * Si se especifica cursoId, busca el curso particular del docente.
 * Si no se especifica cursoId, retorna todos los cursos del docente o de la hoja.
 */
function apiGetCurriculaAnexos(docenteKey, cursoId) {
  try {
    const ss = getDb();
    const sheet = ss.getSheetByName('ANEXOS_CURRICULA');
    if (!sheet || sheet.getLastRow() <= 1) {
      return { status: 'success', data: cursoId ? null : [], registros: [], total: 0 };
    }

    const data = sheet.getDataRange().getValues();
    const cleanDocenteKey = docenteKey ? String(docenteKey).trim().toUpperCase() : null;
    const cleanCursoId = cursoId ? String(cursoId).trim() : null;

    if (cleanCursoId) {
      // Búsqueda puntual por curso
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const rowDocKey = String(row[0] || '').trim().toUpperCase();
        const rowCursoId = String(row[1] || '').trim();

        if (cleanDocenteKey && rowDocKey !== cleanDocenteKey) continue;
        if (rowCursoId === cleanCursoId) {
          let parsedPayload = null;
          try {
            parsedPayload = JSON.parse(String(row[2] || '{}'));
          } catch (pe) {
            parsedPayload = row[2];
          }

          return {
            status: 'success',
            docente: rowDocKey,
            cursoId: rowCursoId,
            payload: parsedPayload,
            data: parsedPayload,
            ultimaActualizacion: row[3] || ''
          };
        }
      }

      return {
        status: 'success',
        docente: cleanDocenteKey,
        cursoId: cleanCursoId,
        payload: null,
        data: null,
        message: 'No se encontraron datos curriculares para este curso.'
      };
    }

    // Búsqueda de todos los cursos (por docente o general)
    const registros = [];
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const rowDocKey = String(row[0] || '').trim().toUpperCase();
      const rowCursoId = String(row[1] || '').trim();
      if (!rowDocKey) continue;
      if (cleanDocenteKey && rowDocKey !== cleanDocenteKey) continue;

      let parsedPayload = null;
      try {
        parsedPayload = JSON.parse(String(row[2] || '{}'));
      } catch (pe) {
        parsedPayload = row[2];
      }

      registros.push({
        docenteKey: rowDocKey,
        cursoId: rowCursoId,
        payload: parsedPayload,
        ultimaActualizacion: row[3] || ''
      });
    }

    return {
      status: 'success',
      docente: cleanDocenteKey,
      registros: registros,
      data: registros,
      total: registros.length
    };

  } catch (e) {
    Logger.log('Error en apiGetCurriculaAnexos: ' + e.toString());
    return { status: 'error', message: 'Error al obtener currícula de anexos: ' + e.toString() };
  }
}

