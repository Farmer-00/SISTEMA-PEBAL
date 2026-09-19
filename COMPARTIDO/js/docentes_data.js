/**
 * SISTEMA PEBAL 2026 - CATÁLOGO MAESTRO DE DOCENTES Y CURSOS (CENTRALIZADO)
 * Ubicación: COMPARTIDO/js/docentes_data.js
 * Incluye los 16 docentes oficiales, especialidades, programas y catálogo de cursos/UDs.
 * NOTA: La lista de alumnos se encuentra separada en COMPARTIDO/js/alumnos_data.js
 */

(function(window) {
  'use strict';

  function toTitleCase(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map(word => {
        return word.split('-').map(part => {
          if (!part) return '';
          return part.charAt(0).toUpperCase() + part.slice(1);
        }).join('-');
      })
      .join(' ');
  }
  const DOCENTES_CATALOGO = [
    {
        "key":  "GERSON",
        "usuario":  "Gerson",
        "nombre":  "Vilca Ayllon Gerson",
        "dni":  "46997151",
        "especialidad":  "Computación e Informática",
        "programa":  "OFIMÁTICA",
        "courses":  [
                        {
                            "id":  "ofi_mie_vie",
                            "name":  "OFIMATICA",
                            "label":  "OFIMATICA (Miércoles y Viernes)",
                            "schedule":  "Miercoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "OFIMATICA",
                            "module":  "OFIMATICA",
                            "period":  "2026 - II",
                            "teacher":  "Vilca Ayllon Gerson",
                            "days":  [
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Procesador de Textos",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Presentaciones Gráficas",
                                            "creditos":  1,
                                            "horas":  32
                                        },
                                        {
                                            "nombre":  "Hojas de Cálculo",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Gestión de Datos",
                                            "creditos":  1,
                                            "horas":  16
                                        },
                                        {
                                            "nombre":  "Ética Digital",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "ofi_sab",
                            "name":  "OFIMÁTICA",
                            "label":  "OFIMÁTICA (Sábados)",
                            "schedule":  "Sabados 8:30 am - 1:00 pm",
                            "program":  "OFIMATICA",
                            "module":  "OFIMATICA",
                            "period":  "2026 - II",
                            "teacher":  "Vilca Ayllon Gerson",
                            "days":  [
                                         6
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Productividad de Textos",
                                            "creditos":  1,
                                            "horas":  32
                                        },
                                        {
                                            "nombre":  "Manejo de Datos",
                                            "creditos":  1,
                                            "horas":  16
                                        },
                                        {
                                            "nombre":  "Entornos Colaborativos",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "excel_mar_jue",
                            "name":  "Microsoft Excel",
                            "label":  "Microsoft Excel (Martes y Jueves)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "OFIMATICA",
                            "module":  "MICROSOFT EXCEL",
                            "period":  "2026 - II",
                            "teacher":  "Vilca Ayllon Gerson",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Gestión y Registro de Datos",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Automatización Operativa",
                                            "creditos":  1,
                                            "horas":  16
                                        },
                                        {
                                            "nombre":  "Análisis y Dashboards",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Planeamiento y Seguridad",
                                            "creditos":  1,
                                            "horas":  16
                                        },
                                        {
                                            "nombre":  "Comunicación y Soluciones",
                                            "creditos":  2,
                                            "horas":  48
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "CECILIA",
        "usuario":  "Cecilia",
        "nombre":  "Alvarado Garcia Cecilia Milagros",
        "dni":  "09687673",
        "especialidad":  "Panadería y Pastelería",
        "programa":  "PASTELERÍA Y PANADERÍA",
        "courses":  [
                        {
                            "id":  "curso_cecilia_panader_a_2",
                            "name":  "PANADERÍA-2",
                            "label":  "PANADERÍA-2 (Cecilia)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "PASTELERÍA Y PANADERÍA",
                            "module":  "PANADERÍA-2",
                            "period":  "2026 - II",
                            "teacher":  "Alvarado Garcia Cecilia Milagros",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en PANADERÍA-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de PANADERÍA-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "MARIBEL",
        "usuario":  "Maribel",
        "nombre":  "Anampa Pillacca Maribel",
        "dni":  "41024430",
        "especialidad":  "Pastelería Fina",
        "programa":  "PASTELERÍA Y PANADERÍA",
        "courses":  [
                        {
                            "id":  "curso_maribel_pasteler_a_2",
                            "name":  "PASTELERÍA-2",
                            "label":  "PASTELERÍA-2 (Maribel)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "PASTELERÍA Y PANADERÍA",
                            "module":  "PASTELERÍA-2",
                            "period":  "2026 - II",
                            "teacher":  "Anampa Pillacca Maribel",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en PASTELERÍA-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de PASTELERÍA-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "JENNY",
        "usuario":  "Jenny",
        "nombre":  "Ayala Sanginez Jenny Mercedes",
        "dni":  "10593036",
        "especialidad":  "Peluquería y Barbería",
        "programa":  "PELUQUERÍA Y BARBERÍA",
        "courses":  [
                        {
                            "id":  "curso_jenny_peluquer_a_y_barber_a_ii_t_m",
                            "name":  "PELUQUERÍA Y BARBERÍA-II-T.M",
                            "label":  "PELUQUERÍA Y BARBERÍA-II-T.M (Jenny)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "PELUQUERÍA Y BARBERÍA-II-T.M",
                            "period":  "2026 - II",
                            "teacher":  "Ayala Sanginez Jenny Mercedes",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en PELUQUERÍA Y BARBERÍA-II-T.M",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de PELUQUERÍA Y BARBERÍA-II-T.M",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "AXELL",
        "usuario":  "Axell",
        "nombre":  "Celiz Pilco Axell Angel",
        "dni":  "73140639",
        "especialidad":  "Cocina y Cuidado",
        "programa":  "ASISTENCIA EN COCINA",
        "courses":  [
                        {
                            "id":  "curso_axell_asistencia_cocina",
                            "name":  "ASISTENCIA COCINA",
                            "label":  "ASISTENCIA COCINA (Axell)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "ASISTENCIA EN COCINA",
                            "module":  "ASISTENCIA COCINA",
                            "period":  "2026 - II",
                            "teacher":  "Celiz Pilco Axell Angel",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en ASISTENCIA COCINA",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de ASISTENCIA COCINA",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_axell_cuidado_adulto_mayor",
                            "name":  "CUIDADO ADULTO MAYOR",
                            "label":  "CUIDADO ADULTO MAYOR (Axell)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "ASISTENCIA EN COCINA",
                            "module":  "CUIDADO ADULTO MAYOR",
                            "period":  "2026 - II",
                            "teacher":  "Celiz Pilco Axell Angel",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en CUIDADO ADULTO MAYOR",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de CUIDADO ADULTO MAYOR",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "OLGA",
        "usuario":  "Olga",
        "nombre":  "Cordova Castro Olga Lidia",
        "dni":  "10013629",
        "especialidad":  "Costura y Acabados",
        "programa":  "COSTURA Y ACABADOS",
        "courses":  [
                        {
                            "id":  "curso_olga_costura_y_acabados_2",
                            "name":  "COSTURA Y ACABADOS-2",
                            "label":  "COSTURA Y ACABADOS-2 (Olga)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "COSTURA Y ACABADOS",
                            "module":  "COSTURA Y ACABADOS-2",
                            "period":  "2026 - II",
                            "teacher":  "Cordova Castro Olga Lidia",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en COSTURA Y ACABADOS-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de COSTURA Y ACABADOS-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "JAVIER",
        "usuario":  "Javier",
        "nombre":  "Fernandez Andrade Javier Martin",
        "dni":  "09925806",
        "especialidad":  "Mecánica Automotriz y Motos",
        "programa":  "MECÁNICA DE MOTOS",
        "courses":  [
                        {
                            "id":  "curso_javier_mec_nica_automotriz_2",
                            "name":  "MECÁNICA AUTOMOTRIZ-2",
                            "label":  "MECÁNICA AUTOMOTRIZ-2 (Javier)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "MECÁNICA DE MOTOS",
                            "module":  "MECÁNICA AUTOMOTRIZ-2",
                            "period":  "2026 - II",
                            "teacher":  "Fernandez Andrade Javier Martin",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en MECÁNICA AUTOMOTRIZ-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de MECÁNICA AUTOMOTRIZ-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_javier_mec_nica_motos_2",
                            "name":  "MECÁNICA MOTOS-2",
                            "label":  "MECÁNICA MOTOS-2 (Javier)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "MECÁNICA DE MOTOS",
                            "module":  "MECÁNICA MOTOS-2",
                            "period":  "2026 - II",
                            "teacher":  "Fernandez Andrade Javier Martin",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en MECÁNICA MOTOS-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de MECÁNICA MOTOS-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "ANA MARIA",
        "usuario":  "Ana Maria",
        "nombre":  "Huachuñahuillo Marquina Ana Maria",
        "dni":  "10488185",
        "especialidad":  "Confección y Eventos",
        "programa":  "CONFECCIÓN TEXTIL",
        "courses":  [
                        {
                            "id":  "curso_ana maria_confecci_n_prendas_intimas",
                            "name":  "CONFECCIÓN PRENDAS INTIMAS",
                            "label":  "CONFECCIÓN PRENDAS INTIMAS (Anamaria)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "CONFECCIÓN TEXTIL",
                            "module":  "CONFECCIÓN PRENDAS INTIMAS",
                            "period":  "2026 - II",
                            "teacher":  "Huachuñahuillo Marquina Ana Maria",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en CONFECCIÓN PRENDAS INTIMAS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de CONFECCIÓN PRENDAS INTIMAS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_ana maria_decoraci_n_eventos_ii",
                            "name":  "DECORACIÓN EVENTOS-II",
                            "label":  "DECORACIÓN EVENTOS-II (Anamaria)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "CONFECCIÓN TEXTIL",
                            "module":  "DECORACIÓN EVENTOS-II",
                            "period":  "2026 - II",
                            "teacher":  "Huachuñahuillo Marquina Ana Maria",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en DECORACIÓN EVENTOS-II",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de DECORACIÓN EVENTOS-II",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_ana maria_vestidos_de_fiesta",
                            "name":  "VESTIDOS DE FIESTA",
                            "label":  "VESTIDOS DE FIESTA (Anamaria)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "CONFECCIÓN TEXTIL",
                            "module":  "VESTIDOS DE FIESTA",
                            "period":  "2026 - II",
                            "teacher":  "Huachuñahuillo Marquina Ana Maria",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en VESTIDOS DE FIESTA",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de VESTIDOS DE FIESTA",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "IRINA",
        "usuario":  "Irina",
        "nombre":  "Laurente Inga Irina Rita",
        "dni":  "41480933",
        "especialidad":  "Corte y Ensamblaje",
        "programa":  "CORTE Y ENSAMBLAJE",
        "courses":  [
                        {
                            "id":  "curso_irina_corte_y_ensamblaje",
                            "name":  "CORTE Y ENSAMBLAJE",
                            "label":  "CORTE Y ENSAMBLAJE (Irina)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "CORTE Y ENSAMBLAJE",
                            "module":  "CORTE Y ENSAMBLAJE",
                            "period":  "2026 - II",
                            "teacher":  "Laurente Inga Irina Rita",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en CORTE Y ENSAMBLAJE",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de CORTE Y ENSAMBLAJE",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "MARLENE",
        "usuario":  "Marlene",
        "nombre":  "Levano Campos Marlene Delia",
        "dni":  "09684293",
        "especialidad":  "Estética y Barbería",
        "programa":  "PELUQUERÍA Y BARBERÍA",
        "courses":  [
                        {
                            "id":  "curso_marlene_barber_shop",
                            "name":  "BARBER SHOP",
                            "label":  "BARBER SHOP (Marlene)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "BARBER SHOP",
                            "period":  "2026 - II",
                            "teacher":  "Levano Campos Marlene Delia",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en BARBER SHOP",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de BARBER SHOP",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_marlene_barber_shop_2",
                            "name":  "BARBER SHOP-2",
                            "label":  "BARBER SHOP-2 (Marlene)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "BARBER SHOP-2",
                            "period":  "2026 - II",
                            "teacher":  "Levano Campos Marlene Delia",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en BARBER SHOP-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de BARBER SHOP-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_marlene_coloraci_n_capilar_2",
                            "name":  "COLORACIÓN CAPILAR-2",
                            "label":  "COLORACIÓN CAPILAR-2 (Marlene)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "COLORACIÓN CAPILAR-2",
                            "period":  "2026 - II",
                            "teacher":  "Levano Campos Marlene Delia",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en COLORACIÓN CAPILAR-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de COLORACIÓN CAPILAR-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_marlene_manicure_pedicure_2_9am",
                            "name":  "MANICURE-PEDICURE-2-9AM",
                            "label":  "MANICURE-PEDICURE-2-9AM (Marlene)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "MANICURE-PEDICURE-2-9AM",
                            "period":  "2026 - II",
                            "teacher":  "Levano Campos Marlene Delia",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en MANICURE-PEDICURE-2-9AM",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de MANICURE-PEDICURE-2-9AM",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "RUDY",
        "usuario":  "Rudy",
        "nombre":  "Lujan Urpi Rudy",
        "dni":  "10008966",
        "especialidad":  "Ofimática y Computación",
        "programa":  "OFIMÁTICA",
        "courses":  [
                        {
                            "id":  "curso_rudy_ofim_tica_ma_ju",
                            "name":  "OFIMÁTICA-MA-JU",
                            "label":  "OFIMÁTICA-MA-JU (Rudy)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "OFIMÁTICA",
                            "module":  "OFIMÁTICA-MA-JU",
                            "period":  "2026 - II",
                            "teacher":  "Lujan Urpi Rudy",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en OFIMÁTICA-MA-JU",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de OFIMÁTICA-MA-JU",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "BENJAMIN",
        "usuario":  "Benjamin",
        "nombre":  "Mercado Huanuco Benjamín Jordán",
        "dni":  "42515157",
        "especialidad":  "Producción Audiovisual",
        "programa":  "ASISTENCIA EN PRODUCCIÓN AUDIOVISUAL",
        "courses":  [
                        {
                            "id":  "curso_benjamin_a_p_audiovisual",
                            "name":  "A.P.AUDIOVISUAL",
                            "label":  "A.P.AUDIOVISUAL (Benjamin)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "ASISTENCIA EN PRODUCCIÓN AUDIOVISUAL",
                            "module":  "A.P.AUDIOVISUAL",
                            "period":  "2026 - II",
                            "teacher":  "Mercado Huanuco Benjamín Jordán",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en A.P.AUDIOVISUAL",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de A.P.AUDIOVISUAL",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "MICHAELA",
        "usuario":  "Michaela",
        "nombre":  "Montañez Huari Michaela",
        "dni":  "09383302",
        "especialidad":  "Cosmetología y Manicure",
        "programa":  "PELUQUERÍA Y BARBERÍA",
        "courses":  [
                        {
                            "id":  "curso_michaela_manicure_pedicure_basico",
                            "name":  "MANICURE-PEDICURE-BASICO",
                            "label":  "MANICURE-PEDICURE-BASICO (Michaela)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "MANICURE-PEDICURE-BASICO",
                            "period":  "2026 - II",
                            "teacher":  "Montañez Huari Michaela",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en MANICURE-PEDICURE-BASICO",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de MANICURE-PEDICURE-BASICO",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_michaela_manicure_pedicure_2_8_30am",
                            "name":  "MANICURE-PEDICURE-2-8.30AM",
                            "label":  "MANICURE-PEDICURE-2-8.30AM (Michaela)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "MANICURE-PEDICURE-2-8.30AM",
                            "period":  "2026 - II",
                            "teacher":  "Montañez Huari Michaela",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en MANICURE-PEDICURE-2-8.30AM",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de MANICURE-PEDICURE-2-8.30AM",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_michaela_cejas_pesta_as",
                            "name":  "CEJAS-PESTAÑAS",
                            "label":  "CEJAS-PESTAÑAS (Michaela)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "CEJAS-PESTAÑAS",
                            "period":  "2026 - II",
                            "teacher":  "Montañez Huari Michaela",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en CEJAS-PESTAÑAS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de CEJAS-PESTAÑAS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_michaela_peluqueria_ii",
                            "name":  "PELUQUERIA-II",
                            "label":  "PELUQUERIA-II (Michaela)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "PELUQUERÍA Y BARBERÍA",
                            "module":  "PELUQUERIA-II",
                            "period":  "2026 - II",
                            "teacher":  "Montañez Huari Michaela",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en PELUQUERIA-II",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de PELUQUERIA-II",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "ANGELO",
        "usuario":  "Angelo",
        "nombre":  "Montes Bernal Angelo Andre",
        "dni":  "73689769",
        "especialidad":  "Cajero y Administración",
        "programa":  "APOYO ADMINISTRATIVO",
        "courses":  [
                        {
                            "id":  "curso_angelo_cajero_bancos",
                            "name":  "CAJERO BANCOS",
                            "label":  "CAJERO BANCOS (Angelo)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "APOYO ADMINISTRATIVO",
                            "module":  "CAJERO BANCOS",
                            "period":  "2026 - II",
                            "teacher":  "Montes Bernal Angelo Andre",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en CAJERO BANCOS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de CAJERO BANCOS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_angelo_documentaci_n_mercantil",
                            "name":  "DOCUMENTACIÓN MERCANTIL",
                            "label":  "DOCUMENTACIÓN MERCANTIL (Angelo)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "APOYO ADMINISTRATIVO",
                            "module":  "DOCUMENTACIÓN MERCANTIL",
                            "period":  "2026 - II",
                            "teacher":  "Montes Bernal Angelo Andre",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en DOCUMENTACIÓN MERCANTIL",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de DOCUMENTACIÓN MERCANTIL",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "WALTER",
        "usuario":  "Walter",
        "nombre":  "Segura Santisteban Walter Santos",
        "dni":  "09409485",
        "especialidad":  "Electricidad Industrial",
        "programa":  "INSTALACIONES ELÉCTRICAS",
        "courses":  [
                        {
                            "id":  "curso_walter_electricidad_industrial",
                            "name":  "ELECTRICIDAD INDUSTRIAL",
                            "label":  "ELECTRICIDAD INDUSTRIAL (Walter)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "INSTALACIONES ELÉCTRICAS",
                            "module":  "ELECTRICIDAD INDUSTRIAL",
                            "period":  "2026 - II",
                            "teacher":  "Segura Santisteban Walter Santos",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en ELECTRICIDAD INDUSTRIAL",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de ELECTRICIDAD INDUSTRIAL",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        },
                        {
                            "id":  "curso_walter_instalaciones_el_ctricas",
                            "name":  "INSTALACIONES ELÉCTRICAS",
                            "label":  "INSTALACIONES ELÉCTRICAS (Walter)",
                            "schedule":  "Lunes, Miércoles y Viernes 5:30 pm - 10:00 pm",
                            "program":  "INSTALACIONES ELÉCTRICAS",
                            "module":  "INSTALACIONES ELÉCTRICAS",
                            "period":  "2026 - II",
                            "teacher":  "Segura Santisteban Walter Santos",
                            "days":  [
                                         1,
                                         3,
                                         5
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en INSTALACIONES ELÉCTRICAS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de INSTALACIONES ELÉCTRICAS",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    },
    {
        "key":  "FLOR",
        "usuario":  "Flor",
        "nombre":  "Zuñiga Segovia Flor De Maria",
        "dni":  "10241892",
        "especialidad":  "Contabilidad y Finanzas",
        "programa":  "ASISTENCIA EN CONTABILIDAD",
        "courses":  [
                        {
                            "id":  "curso_flor_asist__contabilidad_2",
                            "name":  "ASIST. CONTABILIDAD-2",
                            "label":  "ASIST. CONTABILIDAD-2 (Flor)",
                            "schedule":  "Martes y Jueves 5:30 pm - 10:00 pm",
                            "program":  "ASISTENCIA EN CONTABILIDAD",
                            "module":  "ASIST. CONTABILIDAD-2",
                            "period":  "2026 - II",
                            "teacher":  "Zuñiga Segovia Flor De Maria",
                            "days":  [
                                         2,
                                         4
                                     ],
                            "uds":  [
                                        {
                                            "nombre":  "Técnicas y Operaciones en ASIST. CONTABILIDAD-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Procesos Productivos de ASIST. CONTABILIDAD-2",
                                            "creditos":  2,
                                            "horas":  48
                                        },
                                        {
                                            "nombre":  "Seguridad y Gestión Técnica",
                                            "creditos":  1,
                                            "horas":  16
                                        }
                                    ]
                        }
                    ]
    }
];

  const PEBAL_DOCENTES = {
    toTitleCase,

    getAllDocentes() {
      return DOCENTES_CATALOGO;
    },

    findDocente(termino) {
      if (!termino) return null;
      const t = String(termino).trim().toUpperCase();
      const numOnly = t.replace(/\D/g, "");
      const paddedDni = (numOnly.length > 0 && numOnly.length < 8) ? numOnly.padStart(8, "0") : numOnly;
      return DOCENTES_CATALOGO.find(d => 
        d.dni === t ||
        (paddedDni && d.dni === paddedDni) ||
        (numOnly && d.dni.replace(/^0+/, "") === numOnly.replace(/^0+/, "")) ||
        d.key.toUpperCase() === t ||
        (d.usuario && d.usuario.toUpperCase() === t) ||
        d.nombre.toUpperCase() === t ||
        d.nombre.toUpperCase().includes(t) ||
        t.includes(d.key.toUpperCase()) ||
        (d.usuario && t.includes(d.usuario.toUpperCase()))
      ) || null;
    },

    getCoursesForDocente(docenteTerm) {
      const doc = this.findDocente(docenteTerm);
      if (!doc) return [];
      const courses = JSON.parse(JSON.stringify(doc.courses || []));
      // Si PEBAL_ALUMNOS estÃ¡ cargado, adjuntar dinÃ¡micamente los alumnos para compatibilidad
      if (typeof window.PEBAL_ALUMNOS !== 'undefined' && typeof window.PEBAL_ALUMNOS.getAlumnosPorCurso === 'function') {
        courses.forEach(c => {
          c.students = window.PEBAL_ALUMNOS.getAlumnosPorCurso(c.id).map(a => ({
            id: a.id,
            name: a.apellidosNombres,
            dni: a.dni,
            recibo: a.recibo
          }));
        });
      }
      return courses;
    },

    getAllCourses() {
      const all = [];
      DOCENTES_CATALOGO.forEach(d => {
        if (Array.isArray(d.courses)) {
          all.push(...d.courses);
        }
      });
      return JSON.parse(JSON.stringify(all));
    }
  };

  window.toTitleCase = toTitleCase;
  window.PEBAL_DOCENTES = PEBAL_DOCENTES;
  window.DOCENTES_CATALOGO = DOCENTES_CATALOGO;

})(typeof window !== 'undefined' ? window : global);