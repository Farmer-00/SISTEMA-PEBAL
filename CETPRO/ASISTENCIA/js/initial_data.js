// Configuración inicial de cursos CETPRO PEBAL 2026-II
// NOTA: El padrón oficial de alumnos se obtiene dinámicamente desde COMPARTIDO/js/alumnos_data.js
const INITIAL_COURSES = [
  {
    id: 'excel_mar_jue',
    name: 'Microsoft Excel',
    label: 'Microsoft Excel (Martes y Jueves)',
    schedule: 'Martes y Jueves 5:30 pm - 10:00 pm',
    program: 'OFIMATICA',
    module: 'MICROSOFT EXCEL',
    period: '2026 - II',
    teacher: 'GERSON VILCA AYLLON',
    days: [2, 4]
  },
  {
    id: 'ofi_mie_vie',
    name: 'OFIMATICA',
    label: 'OFIMATICA (Miércoles y Viernes)',
    schedule: 'Miercoles y Viernes 5:30 pm - 10:00 pm',
    program: 'OFIMATICA',
    module: 'OFIMATICA',
    period: '2026 - II',
    teacher: 'GERSON VILCA AYLLON',
    days: [3, 5]
  },
  {
    id: 'ofi_sab',
    name: 'OFIMÁTICA',
    label: 'OFIMÁTICA (Sábados)',
    schedule: 'Sabados 8:30 am - 1:00 pm',
    program: 'OFIMATICA',
    module: 'OFIMATICA',
    period: '2026 - II',
    teacher: 'GERSON VILCA AYLLON',
    days: [6]
  }
];

// Historial inicial de clases realizadas (según cronograma del docente)
// Todos tienen "Asistió" (true), excepto ALMONACID CHERO XIMENA KRYSTHEL (id: 2 en ofi_mie_vie) que tiene "Falta" (false)
const INITIAL_ATTENDANCE = {
  // OFI MIE Y VIE: 12-Ago, 14-Ago, 19-Ago, 21-Ago, 26-Ago, 28-Ago, 2-Set
  'ofi_mie_vie': {
    '2026-08-12': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 'ALU-092': true },
    '2026-08-14': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 'ALU-092': true },
    '2026-08-19': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 'ALU-092': true },
    '2026-08-21': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 'ALU-092': true },
    '2026-08-26': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 'ALU-092': true },
    '2026-08-28': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 'ALU-092': true },
    '2026-09-02': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 'ALU-092': true }
  },

  // EXCEL: 11-Ago, 13-Ago, 18-Ago, 20-Ago, 25-Ago, 27-Ago, 1-Set
  'excel_mar_jue': {
    '2026-08-11': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true },
    '2026-08-13': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true },
    '2026-08-18': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true },
    '2026-08-20': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true },
    '2026-08-25': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true },
    '2026-08-27': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true },
    '2026-09-01': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true }
  },

  // OFI SABADOS: 15-Ago, 22-Ago, 29-Ago
  'ofi_sab': {
    '2026-08-15': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true },
    '2026-08-22': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true },
    '2026-08-29': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true }
  }
};

// Feriados oficiales según la CALENDARIZACION 2026 del CETPRO PEBAL
const OFFICIAL_HOLIDAYS_2026 = {
  '2026-04-02': 'JUEVES SANTO',
  '2026-04-03': 'VIERNES SANTO',
  '2026-05-01': 'DÍA DEL TRABAJO',
  '2026-06-07': 'DÍA DE LA BANDERA',
  '2026-06-29': 'SAN PEDRO Y SAN PABLO',
  '2026-07-23': 'DÍA DE LA FUERZA AÉREA',
  '2026-07-28': 'FIESTAS PATRIAS',
  '2026-07-29': 'FIESTAS PATRIAS',
  '2026-08-06': 'BATALLA DE JUNÍN',
  '2026-08-30': 'SANTA ROSA DE LIMA',
  '2026-10-08': 'COMBATE DE ANGAMOS',
  '2026-11-01': 'TODOS LOS SANTOS',
  '2026-12-08': 'ANIVERSARIO DEL PEBAL / INMACULADA CONCEPCIÓN',
  '2026-12-09': 'BATALLA DE AYACUCHO',
  '2026-12-25': 'NAVIDAD'
};

