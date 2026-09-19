/**
 * Generador de Reportes Excel con formato oficial CETPRO PEBAL La Inmaculada
 * Versión Compacta (Escala 50%) y Soporte de FERIADOS
 */

const MONTH_NAMES = [
  'ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO',
  'JULIO', 'AGOSTO', 'SETIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'
];

function toTitleCase(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word.split('-').map(p => p ? p.charAt(0).toUpperCase() + p.slice(1) : '').join('-'))
    .join(' ');
}


/**
 * Convierte un string Base64 a ArrayBuffer
 */
function base64ToArrayBuffer(base64) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Descarga un buffer como archivo en el navegador
 */
function downloadBuffer(buffer, filename) {
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 100);
}

/**
 * Estilos compactos en blanco y negro (reducidos al 50%)
 */
function applyHeaderCellStyle(cell, fontSize = 10) {
  cell.font = { name: 'Arial', size: fontSize, bold: true, color: { argb: 'FF000000' } };
  cell.alignment = { horizontal: 'center', vertical: 'middle' };
  cell.border = {
    top: { style: 'thin', color: { argb: 'FF000000' } },
    left: { style: 'thin', color: { argb: 'FF000000' } },
    bottom: { style: 'thin', color: { argb: 'FF000000' } },
    right: { style: 'thin', color: { argb: 'FF000000' } }
  };
}

function applyDateCellStyle(cell) {
  cell.font = { name: 'Times New Roman', size: 10, bold: false, color: { argb: 'FF000000' } };
  cell.alignment = { horizontal: 'center', vertical: 'middle', textRotation: 90 };
  cell.border = {
    top: { style: 'thin', color: { argb: 'FF000000' } },
    left: { style: 'thin', color: { argb: 'FF000000' } },
    bottom: { style: 'thin', color: { argb: 'FF000000' } },
    right: { style: 'thin', color: { argb: 'FF000000' } }
  };
}

function applyNumberCellStyle(cell) {
  cell.font = { name: 'Arial', size: 10, bold: false, color: { argb: 'FF000000' } };
  cell.alignment = { horizontal: 'center', vertical: 'middle' };
  cell.border = {
    top: { style: 'thin', color: { argb: 'FF000000' } },
    left: { style: 'thin', color: { argb: 'FF000000' } },
    bottom: { style: 'thin', color: { argb: 'FF000000' } },
    right: { style: 'thin', color: { argb: 'FF000000' } }
  };
}

function applyNameCellStyle(cell) {
  cell.font = { name: 'Arial', size: 10, bold: false, color: { argb: 'FF000000' } };
  cell.alignment = { horizontal: 'left', vertical: 'middle' };
  cell.border = {
    top: { style: 'thin', color: { argb: 'FF000000' } },
    left: { style: 'thin', color: { argb: 'FF000000' } },
    bottom: { style: 'thin', color: { argb: 'FF000000' } },
    right: { style: 'thin', color: { argb: 'FF000000' } }
  };
}

function applyMarkCellStyle(cell, attended) {
  cell.font = {
    name: 'Arial',
    size: 10,
    bold: false,
    color: { argb: 'FF000000' }
  };
  cell.alignment = { horizontal: 'center', vertical: 'middle' };
  cell.border = {
    top: { style: 'thin', color: { argb: 'FF000000' } },
    left: { style: 'thin', color: { argb: 'FF000000' } },
    bottom: { style: 'thin', color: { argb: 'FF000000' } },
    right: { style: 'thin', color: { argb: 'FF000000' } }
  };
}

/**
 * Aplica los bordes correctos en el bloque de encabezados (Filas 8 a 12),
 * asegurando la línea vertical derecha en la última columna (Columna L / endCol).
 */
function formatHeaderBlockBorders(ws, endCol = 12) {
  for (let r = 8; r <= 12; r++) {
    // Si hay más de 9 columnas, expandir la fusión hasta endCol
    if (endCol !== 12) {
      try { ws.unMergeCells(`D${r}:L${r}`); } catch(e) {}
      try { ws.mergeCells(r, 4, r, endCol); } catch(e) {}
    }

    // Bordes para las celdas de datos combinadas (Col 4 a endCol)
    for (let c = 4; c <= endCol; c++) {
      const cell = ws.getCell(r, c);
      cell.border = {
        top: { style: 'thin', color: { argb: 'FF000000' } },
        bottom: { style: 'thin', color: { argb: 'FF000000' } },
        left: c === 4 ? { style: 'thin', color: { argb: 'FF000000' } } : undefined,
        right: c === endCol ? { style: 'thin', color: { argb: 'FF000000' } } : undefined
      };
    }

    // Bordes para las celdas de etiquetas institucionales (Col B y C)
    const cellB = ws.getCell(r, 2);
    const cellC = ws.getCell(r, 3);
    cellB.border = {
      top: { style: 'thin', color: { argb: 'FF000000' } },
      bottom: { style: 'thin', color: { argb: 'FF000000' } },
      left: { style: 'thin', color: { argb: 'FF000000' } }
    };
    cellC.border = {
      top: { style: 'thin', color: { argb: 'FF000000' } },
      bottom: { style: 'thin', color: { argb: 'FF000000' } },
      right: { style: 'thin', color: { argb: 'FF000000' } }
    };
  }
}

/**
 * Aplica las dimensiones y tipografías reducidas a la mitad a cualquier hoja
 */
function applyCompactDimensionsAndFonts(ws, endCol = 12) {
  // Ancho de columnas compacto
  ws.getColumn(1).width = 3;   // Col A
  ws.getColumn(2).width = 5;   // Col B (N°)
  ws.getColumn(3).width = 42;  // Col C (Apellidos y Nombres)
  for (let c = 4; c <= Math.max(15, endCol + 2); c++) {
    ws.getColumn(c).width = 6.5; // Columnas de sesiones
  }

  // Altura de filas compacta
  ws.getRow(1).height = 12;
  ws.getRow(2).height = 36;
  ws.getRow(3).height = 16;
  ws.getRow(4).height = 22;
  ws.getRow(5).height = 8;
  ws.getRow(6).height = 24;
  ws.getRow(7).height = 10;
  for (let r = 8; r <= 12; r++) {
    ws.getRow(r).height = 18;
  }
  ws.getRow(13).height = 10;
  ws.getRow(14).height = 18;
  ws.getRow(15).height = 80; // Fechas verticales

  // Tipografías de títulos principales reducidas proporcionalmente
  const b4 = ws.getCell('B4');
  b4.font = { name: 'Arial', size: 12, bold: true, color: { argb: 'FF000000' } };
  b4.alignment = { horizontal: 'center', vertical: 'middle' };

  const b6 = ws.getCell('B6');
  b6.font = { name: 'Arial', size: 14, bold: true, color: { argb: 'FF000000' } };
  b6.alignment = { horizontal: 'center', vertical: 'middle' };

  // Tipografías de filas 8 a 12
  for (let r = 8; r <= 12; r++) {
    const bCell = ws.getCell(`B${r}`);
    bCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF000000' } };
    bCell.alignment = { horizontal: 'left', vertical: 'middle' };

    const dCell = ws.getCell(`D${r}`);
    dCell.font = { name: 'Arial', size: 10, bold: false, color: { argb: 'FF000000' } };
    dCell.alignment = { horizontal: 'center', vertical: 'middle' };
  }
}

/**
 * Limpia celdas de datos de una hoja existente
 */
function cleanTemplateSheet(ws) {
  for (let r = 14; r <= 50; r++) {
    const row = ws.getRow(r);
    for (let c = 2; c <= 25; c++) {
      if (r === 14 && (c === 2 || c === 3)) continue; // Mantener 'APELLIDOS Y NOMBRES'
      if (r === 15 && (c === 2 || c === 3)) continue;
      row.getCell(c).value = null;
    }
  }
}

/**
 * Genera y descarga el archivo Excel oficial para un curso específico
 * Formato compacto (50%) en blanco y negro con soporte de FERIADO
 */
async function exportCourseToExcel(course, attendanceHistory, academicPeriod = '2026 - II') {
  if (typeof ExcelJS === 'undefined') {
    alert('La librería ExcelJS no se ha cargado correctamente.');
    return;
  }

  // 1. Cargar la plantilla base oficial
  const wb = new ExcelJS.Workbook();
  const templateBuffer = base64ToArrayBuffer(TEMPLATE_BASE64);
  await wb.xlsx.load(templateBuffer);

  const sampleSheet = wb.getWorksheet('MARZO') || wb.worksheets[0];

  // 2. Agrupar las fechas registradas por Mes
  const dates = Object.keys(attendanceHistory || {}).sort();
  const sessionsByMonth = {};

  dates.forEach(dStr => {
    const parts = dStr.split('-');
    if (parts.length === 3) {
      const monthIdx = parseInt(parts[1], 10) - 1;
      const monthName = MONTH_NAMES[monthIdx];
      if (!sessionsByMonth[monthName]) {
        sessionsByMonth[monthName] = [];
      }
      sessionsByMonth[monthName].push(dStr);
    }
  });

  // Si no hay sesiones registradas, crear al menos la hoja del mes en curso
  let monthsToGenerate = Object.keys(sessionsByMonth);
  if (monthsToGenerate.length === 0) {
    const currentMonthIdx = new Date().getMonth();
    monthsToGenerate = [MONTH_NAMES[currentMonthIdx]];
  }

  const processedSheetNames = [];

  // 3. Procesar cada mes en su respectiva hoja
  for (const monthName of monthsToGenerate) {
    let ws = wb.getWorksheet(monthName);
    const monthDates = sessionsByMonth[monthName] || [];
    const totalCols = Math.max(9, monthDates.length);
    const endCol = 3 + totalCols; // Columna L (12) o mayor

    if (!ws) {
      // Crear nueva hoja
      ws = wb.addWorksheet(monthName, {
        views: [{ showGridLines: true }]
      });

      // Copiar encabezados institucionales base
      for (let r = 1; r <= 13; r++) {
        const srcRow = sampleSheet.getRow(r);
        const destRow = ws.getRow(r);
        for (let c = 1; c <= 15; c++) {
          const sCell = srcRow.getCell(c);
          if (sCell.value !== null && sCell.value !== undefined) {
            destRow.getCell(c).value = sCell.value;
          }
        }
      }

      // Fusiones institucionales base
      ws.mergeCells('B4:L4');
      ws.mergeCells('B6:L6');
      ws.mergeCells('D8:L8');
      ws.mergeCells('D9:L9');
      ws.mergeCells('D10:L10');
      ws.mergeCells('D11:L11');
      ws.mergeCells('D12:L12');
      ws.mergeCells('B14:C15');
      ws.getCell('B14').value = 'APELLIDOS Y NOMBRES';
    } else {
      cleanTemplateSheet(ws);
    }

    processedSheetNames.push(monthName);

    // Aplicar dimensiones y fuentes compactas (reducidas al 50%)
    applyCompactDimensionsAndFonts(ws, endCol);

    // Incrustar Logo oficial PEBAL en tamaño compacto y nítido
    if (typeof LOGO_BASE64 !== 'undefined') {
      // Remover imágenes existentes de la hoja para evitar superposición
      try {
        const existingImages = ws.getImages ? ws.getImages() : [];
        // Agregar logo compacto
        const logoId = wb.addImage({
          base64: LOGO_BASE64,
          extension: 'jpeg'
        });
        ws.addImage(logoId, {
          tl: { col: 1.1, row: 1.3 },
          ext: { width: 188, height: 76 }
        });
      } catch (e) {
        console.warn('Nota sobre logo:', e);
      }
    }

    // Actualizar Encabezados del Curso
    ws.getCell('D8').value = course.program || 'OFIMATICA';
    ws.getCell('D9').value = course.module || course.name;
    ws.getCell('D10').value = academicPeriod;
    ws.getCell('D11').value = toTitleCase(course.teacher || 'Vilca Ayllon Gerson');
    ws.getCell('D12').value = course.schedule || '';

    // Aplicar bordes exactos del bloque de encabezados (Filas 8 a 12), garantizando la línea negra derecha
    formatHeaderBlockBorders(ws, endCol);

    // Asegurar encabezado APELLIDOS Y NOMBRES
    ws.getCell('B14').value = 'APELLIDOS Y NOMBRES';
    applyHeaderCellStyle(ws.getCell('B14'), 10);
    ['B14', 'C14', 'B15', 'C15'].forEach(addr => {
      ws.getCell(addr).border = {
        top: { style: 'thin', color: { argb: 'FF000000' } },
        left: { style: 'thin', color: { argb: 'FF000000' } },
        bottom: { style: 'thin', color: { argb: 'FF000000' } },
        right: { style: 'thin', color: { argb: 'FF000000' } }
      };
    });

    // Llenar Columnas de Sesiones y Fechas (Fila 14 y 15)
    for (let i = 0; i < totalCols; i++) {
      const colNum = 4 + i; // Columna D es la 4
      const sessionNumCell = ws.getRow(14).getCell(colNum);
      const dateCell = ws.getRow(15).getCell(colNum);

      sessionNumCell.value = i + 1;
      applyHeaderCellStyle(sessionNumCell, 10);

      if (i < monthDates.length) {
        const dStr = monthDates[i];
        const [y, m, d] = dStr.split('-').map(Number);
        dateCell.value = `${d}/${m.toString().padStart(2, '0')}/${y}`;
      } else {
        dateCell.value = '';
      }
      applyDateCellStyle(dateCell);
    }

    // Llenar Filas de Alumnos en orden alfabético (Fila 16 en adelante)
    const students = (course.students || []).slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));
    for (let sIdx = 0; sIdx < students.length; sIdx++) {
      const student = students[sIdx];
      const rowNum = 16 + sIdx;
      const row = ws.getRow(rowNum);
      row.height = 18;

      // Columna B: Número correlativo
      const numCell = row.getCell(2);
      numCell.value = sIdx + 1;
      applyNumberCellStyle(numCell);

      // Columna C: Apellidos y Nombres
      const nameCell = row.getCell(3);
      nameCell.value = toTitleCase(student.name);
      applyNameCellStyle(nameCell);

      // Columnas de Asistencia ordinaria
      for (let i = 0; i < totalCols; i++) {
        const colNum = 4 + i;
        const markCell = row.getCell(colNum);

        if (i < monthDates.length) {
          const dStr = monthDates[i];
          const sessionData = attendanceHistory[dStr];

          if (sessionData === 'FERIADO' || (typeof OFFICIAL_HOLIDAYS_2026 !== 'undefined' && OFFICIAL_HOLIDAYS_2026[dStr] && sessionData === 'FERIADO')) {
            // Se fusionará verticalmente como FERIADO
            markCell.value = '';
          } else if (sessionData && typeof sessionData === 'object') {
            const attended = sessionData[student.id] === true ||
              (sessionData[student.id] === undefined && sessionData[sIdx + 1] === true) ||
              (sessionData[student.id] === undefined && student.legacyId !== undefined && sessionData[student.legacyId] === true);
            markCell.value = attended ? 'A' : 'F';
          } else {
            markCell.value = '';
          }
          applyMarkCellStyle(markCell, true);
        } else {
          markCell.value = '';
          applyMarkCellStyle(markCell, null);
        }
      }
    }

    // Procesar Columnas declaradas como FERIADO (Fusión vertical y rotulación vertical)
    for (let i = 0; i < monthDates.length; i++) {
      const dStr = monthDates[i];
      const sessionData = attendanceHistory[dStr];
      const isFeriado = sessionData === 'FERIADO' || (sessionData && sessionData.isHoliday);

      if (isFeriado && students.length > 0) {
        const colNum = 4 + i;
        const startRow = 16;
        const endRow = 16 + students.length - 1;

        // Fusión vertical para la columna de feriado
        try {
          ws.mergeCells(startRow, colNum, endRow, colNum);
        } catch(e) {}

        const feriadoCell = ws.getCell(startRow, colNum);
        feriadoCell.value = 'FERIADO';
        feriadoCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF000000' } };
        feriadoCell.alignment = { horizontal: 'center', vertical: 'middle', textRotation: 90 };

        // Bordes del bloque de FERIADO
        for (let r = startRow; r <= endRow; r++) {
          const c = ws.getCell(r, colNum);
          c.border = {
            top: r === startRow ? { style: 'thin', color: { argb: 'FF000000' } } : undefined,
            bottom: r === endRow ? { style: 'thin', color: { argb: 'FF000000' } } : undefined,
            left: { style: 'thin', color: { argb: 'FF000000' } },
            right: { style: 'thin', color: { argb: 'FF000000' } }
          };
        }
      }
    }

    // Limpiar filas sobrantes si la plantilla tenía más alumnos
    const maxRows = Math.max(35, 16 + students.length);
    for (let r = 16 + students.length; r <= maxRows; r++) {
      const row = ws.getRow(r);
      for (let c = 2; c <= 4 + totalCols; c++) {
        row.getCell(c).value = null;
        row.getCell(c).border = undefined;
      }
    }
  }

  // 4. Remover hojas de la plantilla que no se utilizaron en este reporte
  const sheetsToRemove = wb.worksheets.filter(s => !processedSheetNames.includes(s.name));
  for (const s of sheetsToRemove) {
    wb.removeWorksheet(s.id);
  }

  // 5. Generar y descargar el archivo
  const outBuffer = await wb.xlsx.writeBuffer();
  const safeName = (course.name || 'ASISTENCIA').replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `ASISTENCIA_${safeName}_${academicPeriod.replace(/\s+/g, '')}.xlsx`;
  downloadBuffer(outBuffer, filename);
}

// Exportar globalmente para el navegador
window.exportCourseToExcel = exportCourseToExcel;
