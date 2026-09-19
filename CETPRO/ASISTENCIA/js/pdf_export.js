/**
 * Generador de Reportes en PDF con formato oficial CETPRO PEBAL La Inmaculada
 * Utiliza jsPDF y jsPDF-AutoTable (100% offline y local)
 */

(function() {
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
   * Genera y descarga el archivo PDF oficial para un curso
   * @param {Object} course - Objeto con datos del curso y lista de alumnos
   * @param {Object} attendanceHistory - Historial de asistencia { 'YYYY-MM-DD': { [studentId]: bool } } o 'FERIADO'
   * @param {String} academicPeriod - Período académico (ej: '2026 - II')
   */
  async function exportCourseToPdf(course, attendanceHistory, academicPeriod = '2026 - II') {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      alert('La librería jsPDF no se ha cargado correctamente.');
      return;
    }

    const { jsPDF } = window.jspdf;

    // 1. Agrupar las fechas por mes
    const dates = Object.keys(attendanceHistory || {}).sort();
    const sessionsByMonth = {};
    dates.forEach(dStr => {
      const parts = dStr.split('-');
      if (parts.length === 3) {
        const mIdx = parseInt(parts[1], 10) - 1;
        const mName = MONTH_NAMES[mIdx];
        if (!sessionsByMonth[mName]) sessionsByMonth[mName] = [];
        sessionsByMonth[mName].push(dStr);
      }
    });

    let monthsToGenerate = Object.keys(sessionsByMonth);
    if (monthsToGenerate.length === 0) {
      monthsToGenerate = [MONTH_NAMES[new Date().getMonth()]];
    }

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Lista de alumnos estrictamente ordenada alfabéticamente
    const students = (course.students || []).slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));

    monthsToGenerate.forEach((monthName, pageIdx) => {
      if (pageIdx > 0) doc.addPage('a4', 'landscape');

      const pageWidth = doc.internal.pageSize.getWidth(); // 297mm
      const pageHeight = doc.internal.pageSize.getHeight(); // 210mm

      // 1. Logo Oficial PEBAL
      if (typeof LOGO_BASE64 !== 'undefined') {
        try {
          doc.addImage(`data:image/jpeg;base64,${LOGO_BASE64}`, 'JPEG', 14, 9, 36, 14.5);
        } catch (e) {
          console.warn('Nota sobre imagen en PDF:', e);
        }
      }

      // 2. Encabezados Institucionales
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.text('CENTRO DE EDUCACIÓN TÉCNICO-PRODUCTIVA', pageWidth / 2 + 10, 13, { align: 'center' });
      
      doc.setFontSize(13);
      doc.text('REGISTRO AUXILIAR DE ASISTENCIA', pageWidth / 2 + 10, 19, { align: 'center' });

      // 3. Bloque de Información del Curso
      const infoData = [
        [{ content: 'PROGRAMA DE ESTUDIO:', styles: { fontStyle: 'bold', cellWidth: 50 } }, { content: course.program || 'OFIMATICA' }],
        [{ content: 'MÓDULO FORMATIVO 1:', styles: { fontStyle: 'bold' } }, { content: course.module || course.name }],
        [{ content: 'PERÍODO ACADÉMICO:', styles: { fontStyle: 'bold' } }, { content: academicPeriod }],
        [{ content: 'DOCENTE:', styles: { fontStyle: 'bold' } }, { content: toTitleCase(course.teacher || 'Vilca Ayllon Gerson') }],
        [{ content: 'HORARIO:', styles: { fontStyle: 'bold' } }, { content: `${course.schedule || ''}  |  MES: ${monthName}` }]
      ];

      doc.autoTable({
        startY: 24,
        margin: { left: 14, right: 14 },
        body: infoData,
        theme: 'plain',
        styles: {
          fontSize: 8,
          textColor: [0, 0, 0],
          lineColor: [0, 0, 0],
          lineWidth: 0.2,
          cellPadding: 1.1
        }
      });

      const afterInfoY = doc.lastAutoTable.finalY + 3;

      // 4. Tabla Principal de Asistencia
      const monthDates = sessionsByMonth[monthName] || [];
      const totalCols = Math.max(9, monthDates.length);
      const remainingWidth = pageWidth - 28 - 95; // ancho disponible para columnas de fechas
      const colWidth = remainingWidth / totalCols;

      // Encabezados Fila 1 (N°, Alumnos, Sesiones 1..N)
      const headRow1 = [
        { content: 'N°', rowSpan: 2, styles: { halign: 'center', valign: 'middle', cellWidth: 10 } },
        { content: 'APELLIDOS Y NOMBRES', rowSpan: 2, styles: { halign: 'center', valign: 'middle', cellWidth: 85 } }
      ];

      for (let i = 0; i < totalCols; i++) {
        headRow1.push({
          content: String(i + 1),
          styles: { halign: 'center', valign: 'middle', cellWidth: colWidth }
        });
      }

      // Encabezados Fila 2 (Fechas en formato dd/mm/aaaa)
      const headRow2 = [];
      for (let i = 0; i < totalCols; i++) {
        if (i < monthDates.length) {
          const parts = monthDates[i].split('-');
          headRow2.push({
            content: `${parts[2]}/${parts[1]}/${parts[0]}`,
            styles: { halign: 'center', valign: 'middle', fontSize: 6.5, cellPadding: 0.8 }
          });
        } else {
          headRow2.push({ content: '', styles: { halign: 'center', valign: 'middle' } });
        }
      }

      // Identificar columnas de FERIADOS
      const holidayColIndices = [];
      for (let i = 0; i < monthDates.length; i++) {
        const dStr = monthDates[i];
        if (attendanceHistory[dStr] === 'FERIADO' || (typeof OFFICIAL_HOLIDAYS_2026 !== 'undefined' && OFFICIAL_HOLIDAYS_2026[dStr] && attendanceHistory[dStr] === 'FERIADO')) {
          holidayColIndices.push(i);
        }
      }

      // Filas de Alumnos
      const bodyRows = [];
      students.forEach((student, sIdx) => {
        const row = [
          { content: String(sIdx + 1), styles: { halign: 'center' } },
          { content: toTitleCase(student.name), styles: { halign: 'left' } }
        ];

        for (let i = 0; i < totalCols; i++) {
          if (holidayColIndices.includes(i)) {
            // Fusión vertical en la primera fila de alumnos
            if (sIdx === 0) {
              row.push({
                content: 'FERIADO',
                rowSpan: students.length,
                styles: {
                  halign: 'center',
                  valign: 'middle',
                  fontStyle: 'bold',
                  fillColor: [255, 255, 255]
                }
              });
            }
          } else if (i < monthDates.length) {
            const dStr = monthDates[i];
            const sessionData = attendanceHistory[dStr];
            const attended = sessionData && (
              sessionData[student.id] === true ||
              (sessionData[student.id] === undefined && sessionData[sIdx + 1] === true) ||
              (sessionData[student.id] === undefined && student.legacyId !== undefined && sessionData[student.legacyId] === true)
            );
            row.push({
              content: attended ? 'A' : 'F',
              styles: { halign: 'center', fontStyle: 'bold' }
            });
          } else {
            row.push({ content: '', styles: { halign: 'center' } });
          }
        }
        bodyRows.push(row);
      });

      doc.autoTable({
        startY: afterInfoY,
        margin: { left: 14, right: 14 },
        head: [headRow1, headRow2],
        body: bodyRows,
        theme: 'plain',
        styles: {
          fontSize: 7.5,
          textColor: [0, 0, 0],
          lineColor: [0, 0, 0],
          lineWidth: 0.2,
          cellPadding: 1.2
        },
        headStyles: {
          fontStyle: 'bold',
          fillColor: [255, 255, 255],
          textColor: [0, 0, 0]
        }
      });
    });

    // Descargar el archivo PDF
    const outBuffer = doc.output('arraybuffer');
    const safeName = (course.name || 'ASISTENCIA').replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `ASISTENCIA_${safeName}_${academicPeriod.replace(/\s+/g, '')}.pdf`;
    
    if (typeof downloadPdfBuffer === 'function') {
      downloadPdfBuffer(outBuffer, filename);
    } else {
      const blob = new Blob([outBuffer], { type: 'application/pdf' });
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
  }

  window.exportCourseToPdf = exportCourseToPdf;
})();
