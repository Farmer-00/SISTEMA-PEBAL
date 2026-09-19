// Datos reales sincronizados desde el archivo de Secretaría: 2026-II-LISTAS MATRICULADOS CETPRO-CEBA.xlsx
window.SECRETARY_DATA = {
    version: "2026.5.0",
    fechaActualizacion: "2026-09-15T19:38:00",
    docenteDefault: "GERSON",
    periodoDefault: "2026 - II",
    cursos: [
        {
            id: "curso_ofimatica_sab",
            codigo: "OFIMATICA-SAB",
            nombre: "Ofimática Sábados",
            modulo: "Ofimática",
            docente: "GERSON",
            periodo: "2026 - II",
            fechas: "15/08/2026 - 12/12/2026",
            status: "ready", // "ready" o "pending"
            uds: [
                { nombre: "Productividad de Textos", creditos: 1, horas: 32, obs: "" },
                { nombre: "Manejo de Datos", creditos: 1, horas: 16, obs: "" },
                { nombre: "Entornos Colaborativos", creditos: 1, horas: 16, obs: "" }
            ],
            alumnos: [
                { name: "INCA GANBOA AYDE ALICIA", dni: "60990716", selected: true },
                { name: "FRANCO HUANAYQUE ARIANA NICOLE", dni: "78131709", selected: true },
                { name: "LOPEZ PISCO MERCEDES MILAGROS", dni: "09724740", selected: true },
                { name: "NOA CONDORI SONIA", dni: "44302101", selected: true },
                { name: "BUSTAMANTE PEREZ", dni: "42148226", selected: true },
                { name: "MATTOS ALANYA CRISS SHEYLA", dni: "70026457", selected: true },
                { name: "URQUIZA RAMIREZ ADELA ESTHER", dni: "40557156", selected: true },
                { name: "HUANAYQUE MARCA MERCEDES JUDITH", dni: "41058521", selected: true },
                { name: "NATIVIDAD BASILIO POMATAY", dni: "10272942", selected: true },
                { name: "QUISPE FLORES EDGARD MAURICIO", dni: "09700360", selected: true },
                { name: "CASTELLARES ADELHAD", dni: "47812903", selected: true },
                { name: "DUEÑAS AYALA SIXTO", dni: "08976414", selected: true }
            ]
        },
        {
            id: "curso_ofimatica_mivi",
            codigo: "OFIMATICA-MI-VI",
            nombre: "Ofimática Miércoles y Viernes",
            modulo: "Ofimática",
            docente: "GERSON",
            periodo: "2026 - II",
            fechas: "12/08/2026 - 11/12/2026",
            status: "ready",
            uds: [
                { nombre: "Procesador de Textos", creditos: 2, horas: 48, obs: "" },
                { nombre: "Presentaciones Gráficas", creditos: 1, horas: 32, obs: "" },
                { nombre: "Hojas de Cálculo", creditos: 2, horas: 48, obs: "" },
                { nombre: "Gestión de Datos", creditos: 1, horas: 16, obs: "" },
                { nombre: "Ética Digital", creditos: 1, horas: 16, obs: "" }
            ],
            alumnos: [
                { name: "VALENCIA SOTO BRAYAN JESÚS", dni: "76168451", selected: true },
                { name: "ALMONACID CHERO XIMENA KRYSTHEL", dni: "72059217", selected: true },
                { name: "CHUMPITAZ HUACAUSE LUIS", dni: "10641943", selected: true },
                { name: "CARRANZA AMBOLODIGUE OMELET CARLA", dni: "40370415", selected: true },
                { name: "GARCIA GANGAMA MATRIX", dni: "71474559", selected: true },
                { name: "MARTICORENA SALAZAR LIZABETH", dni: "10651009", selected: true },
                { name: "INFANTE AGUADO CARMEN ALEXANDRA", dni: "46217377", selected: true },
                { name: "BOLIVAR LEE FLOR DE MARIA", dni: "09414234", selected: true },
                { name: "VELIZ BELLIDO ALINA", dni: "40433477", selected: true },
                { name: "RUGEL HUMAN ARIANA LISBETH", dni: "72836030", selected: true },
                { name: "ABENDAÑO CARRION GREGORIA", dni: "10013532", selected: true },
                { name: "MENDOZA DE LA CRUZ EDITA", dni: "43333113", selected: true },
                { name: "AYALA CARO SERAFINA", dni: "08407733", selected: true },
                { name: "MOROCCO MORAN JENNY VALERIANA", dni: "43500151", selected: true }
            ]
        },
        {
            id: "curso_excel_maju",
            codigo: "EXCEL",
            nombre: "Excel Martes y Jueves",
            modulo: "Microsoft Excel",
            docente: "GERSON",
            periodo: "2026 - II",
            fechas: "11/08/2026 - 15/12/2026",
            status: "ready",
            uds: [
                { nombre: "Gestión y Registro de Datos", creditos: 2, horas: 48, obs: "" },
                { nombre: "Automatización Operativa", creditos: 1, horas: 16, obs: "" },
                { nombre: "Análisis y Dashboards", creditos: 2, horas: 48, obs: "" },
                { nombre: "Planeamiento y Seguridad", creditos: 1, horas: 16, obs: "" },
                { nombre: "Comunicación y Soluciones", creditos: 2, horas: 48, obs: "" }
            ],
            alumnos: [
                { name: "HUACHACA FARFAN JESSICA CRISTINA", dni: "40254533", selected: true },
                { name: "PEÑA ENDRINA NAZARETH", dni: "003290280", selected: true },
                { name: "MEJIA MEJIA VIVIANA VERONICA", dni: "10009836", selected: true },
                { name: "MAYHUIRE QUISPE JUAN JOSE", dni: "73069456", selected: true },
                { name: "PEREIRA PALOMINO ANDRE NICOLAS", dni: "61364011", selected: true },
                { name: "NAPAN RAMIREZ ESTHER MARGARITA", dni: "10642328", selected: true },
                { name: "SOLANO RAMIREZ CINTHIA B", dni: "48876830", selected: true },
                { name: "QUISPE CCOMPI ARACELY", dni: "73659689", selected: true },
                { name: "CALLA CONDORI MARCOS ORLANDO", dni: "73999721", selected: true },
                { name: "MEDINA GUERRERO GIANELLA", dni: "72200991", selected: true },
                { name: "QUINCHO HURTADO JOSUE", dni: "77489241", selected: true }
            ]
        }
    ]
};
