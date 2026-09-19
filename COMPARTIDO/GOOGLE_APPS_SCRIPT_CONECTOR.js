/**
 * =========================================================================================
 * SISTEMA PEBAL 2026 - CONECTOR MAESTRO GOOGLE APPS SCRIPT CON MOTOR OFFLINE-FIRST
 * Archivo: GOOGLE_APPS_SCRIPT_CONECTOR.js
 * Ubicación: COMPARTIDO/GOOGLE_APPS_SCRIPT_CONECTOR.js
 * =========================================================================================
 * Características:
 * 1. Conexión segura con Google Sheets (BD_SISTEMA_PEBAL_2026).
 * 2. Autenticación ultrarrápida con Caché Sincronizada.
 * 3. Modo Offline completo: permite trabajar sin internet (guardando en cola local).
 * 4. Reconciliación con Handshake: Al volver la red, verifica vigencia en Google Sheets.
 *    - Si la clave sigue vigente: sube los cambios a Google Sheets.
 *    - Si la clave cambió: congela los datos en CUARENTENA por 7 días, expulsa de la
 *      sesión y purga automáticamente pasados los 7 días si no se re-autentica.
 * =========================================================================================
 */

(function (window) {
  'use strict';

  // URL oficial de Google Apps Script vinculada a BD_SISTEMA_PEBAL_2026
  const DEFAULT_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwkiujnLezDbI1ToWigwWkXdPzYr8UbF35FcQjovCkL39rGQ9bAIvVZcLfAK7Kxdmjl/exec';
  const STORAGE_KEY_URL = 'pebal_cloud_url';
  const STORAGE_KEY_USER = 'pebal_usuario';
  const STORAGE_KEY_CACHE_USERS = 'pebal_users_cache';
  const STORAGE_KEY_OFFLINE_QUEUE = 'pebal_offline_queue';

  // 7 días en milisegundos para retención de cuarentena
  const TIEMPO_RETENCION_MS = 7 * 24 * 60 * 60 * 1000;

  // Cuentas oficiales precargadas para respuesta inmediata (0ms)
  const CUENTAS_BASE = [
    { dni: 'admin',      password: 'admin',      nombre: 'DIRECCIÓN Y ADMINISTRACIÓN GENERAL', rol: 'SUPERADMIN',     programaCurso: 'TODOS',          estado: 'ACTIVO', debeCambiarPass: false },
    { dni: 'secretaria', password: 'secretaria', nombre: 'SECRETARÍA GENERAL PEBAL',            rol: 'SECRETARIA',     programaCurso: 'TODOS',          estado: 'ACTIVO', debeCambiarPass: false },
    { dni: 'cetpro',     password: 'cetpro',     nombre: 'DOCENTE CETPRO',                     rol: 'DOCENTE_CETPRO', programaCurso: 'OFIMÁTICA',      estado: 'ACTIVO', debeCambiarPass: false },
    { dni: 'ceba',       password: 'ceba',       nombre: 'DOCENTE CEBA',                       rol: 'DOCENTE_CEBA',   programaCurso: 'CICLO AVANZADO', estado: 'ACTIVO', debeCambiarPass: false },
    { dni: '40364616',   password: '40364616',   nombre: 'Irene Maribel Perez Romero',          rol: 'SECRETARIA',     programaCurso: 'TODOS',          estado: 'ACTIVO', debeCambiarPass: true },
    // 16 Docentes Oficiales CETPRO 2026
    { dni: '10488185',   password: '10488185',   nombre: 'Huachuñahuillo Marquina Ana Maria',  rol: 'DOCENTE_CETPRO', programaCurso: 'CONFECCIÓN TEXTIL', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '46997151',   password: '46997151',   nombre: 'Vilca Ayllon Gerson',                rol: 'DOCENTE_CETPRO', programaCurso: 'OFIMATICA',         estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '73689769',   password: '73689769',   nombre: 'Montes Bernal Angelo Andre',         rol: 'DOCENTE_CETPRO', programaCurso: 'ADMINISTRACIÓN Y COMERCIO', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '10013629',   password: '10013629',   nombre: 'Cordova Castro Olga Lidia',          rol: 'DOCENTE_CETPRO', programaCurso: 'CONFECCIÓN TEXTIL', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '09383302',   password: '09383302',   nombre: 'Montañez Huari Michaela',            rol: 'DOCENTE_CETPRO', programaCurso: 'ESTÉTICA PERSONAL', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '09409485',   password: '09409485',   nombre: 'Segura Santisteban Walter Santos',   rol: 'DOCENTE_CETPRO', programaCurso: 'ELECTRICIDAD',      estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '09684293',   password: '09684293',   nombre: 'Levano Campos Marlene Delia',        rol: 'DOCENTE_CETPRO', programaCurso: 'ESTÉTICA PERSONAL', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '73140639',   password: '73140639',   nombre: 'Celiz Pilco Axell Angel',            rol: 'DOCENTE_CETPRO', programaCurso: 'SERVICIOS COMUNITARIOS', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '09925806',   password: '09925806',   nombre: 'Fernandez Andrade Javier Martin',    rol: 'DOCENTE_CETPRO', programaCurso: 'MECÁNICA',          estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '10593036',   password: '10593036',   nombre: 'Ayala Sanginez Jenny Mercedes',      rol: 'DOCENTE_CETPRO', programaCurso: 'ESTÉTICA PERSONAL', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '42515157',   password: '42515157',   nombre: 'Mercado Huanuco Benjamín Jordán',    rol: 'DOCENTE_CETPRO', programaCurso: 'COMUNICACIÓN AUDIOVISUAL', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '10008966',   password: '10008966',   nombre: 'Lujan Urpi Rudy',                    rol: 'DOCENTE_CETPRO', programaCurso: 'OFIMATICA',         estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '41024430',   password: '41024430',   nombre: 'Anampa Pillacca Maribel',            rol: 'DOCENTE_CETPRO', programaCurso: 'PASTELERÍA Y PANADERÍA', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '41480933',   password: '41480933',   nombre: 'Laurente Inga Irina Rita',           rol: 'DOCENTE_CETPRO', programaCurso: 'TEXTIL Y CONFECCIÓN', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '09687673',   password: '09687673',   nombre: 'Alvarado Garcia Cecilia Milagros',   rol: 'DOCENTE_CETPRO', programaCurso: 'PASTELERÍA Y PANADERÍA', estado: 'ACTIVO', debeCambiarPass: true },
    { dni: '10241892',   password: '10241892',   nombre: 'Zuñiga Segovia Flor De Maria',       rol: 'DOCENTE_CETPRO', programaCurso: 'ADMINISTRACIÓN Y COMERCIO', estado: 'ACTIVO', debeCambiarPass: true }
  ];

  class PebalConector {
    constructor() {
      this._url = localStorage.getItem(STORAGE_KEY_URL) || DEFAULT_SCRIPT_URL;
      this._timeoutMs = 12000;
      this._isReconciliando = false;

      this._inicializarCacheUsuarios();
      this.limpiarRegistrosExpirados();

      // Escuchar reconexión a Internet
      window.addEventListener('online', () => {
        console.log('🌐 Internet restaurado. Iniciando reconciliación de seguridad...');
        this.reconciliarColaOffline();
      });

      // Sincronización silenciosa de catálogo de usuarios si hay red
      if (navigator.onLine) {
        setTimeout(() => this.sincronizarUsuariosSilencioso(), 1000);
      }
    }

    // =====================================================================================
    // 1. GESTIÓN DE CACHÉ DE USUARIOS
    // =====================================================================================
    _inicializarCacheUsuarios() {
      try {
        const guardados = localStorage.getItem(STORAGE_KEY_CACHE_USERS);
        if (!guardados) {
          localStorage.setItem(STORAGE_KEY_CACHE_USERS, JSON.stringify(CUENTAS_BASE));
        }
      } catch (e) {
        console.warn('Error inicializando caché local:', e);
      }
    }

    _getUsuariosCache() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_CACHE_USERS);
        const lista = raw ? JSON.parse(raw) : CUENTAS_BASE;
        return Array.isArray(lista) && lista.length > 0 ? lista : CUENTAS_BASE;
      } catch (e) {
        return CUENTAS_BASE;
      }
    }

    _guardarUsuariosCache(usuarios) {
      try {
        if (Array.isArray(usuarios) && usuarios.length > 0) {
          localStorage.setItem(STORAGE_KEY_CACHE_USERS, JSON.stringify(usuarios));
        }
      } catch (e) {}
    }

    async sincronizarUsuariosSilencioso() {
      if (!navigator.onLine) return;
      try {
        const res = await this._get('getUsuarios');
        if (res && res.status === 'success' && Array.isArray(res.usuarios)) {
          this._guardarUsuariosCache(res.usuarios);
        }
      } catch (e) {}
    }

    getUrl() {
      return this._url;
    }

    setUrl(newUrl) {
      if (newUrl && newUrl.trim()) {
        this._url = newUrl.trim();
        localStorage.setItem(STORAGE_KEY_URL, this._url);
      } else {
        this._url = DEFAULT_SCRIPT_URL;
        localStorage.removeItem(STORAGE_KEY_URL);
      }
    }

    // =====================================================================================
    // 2. PETICIONES HTTP A GOOGLE APPS SCRIPT
    // =====================================================================================
    async _post(action, data = {}) {
      const url = this.getUrl();
      if (!url || !url.startsWith('https://script.google.com/')) {
        throw new Error('URL de Google Apps Script no configurada o inválida.');
      }

      const payload = JSON.stringify({ action, ...data });
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this._timeoutMs);

      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: payload,
          signal: controller.signal
        });

        clearTimeout(timer);
        if (!response.ok) throw new Error(`Error en servidor Google Apps Script (HTTP ${response.status})`);
        return await response.json();
      } catch (err) {
        clearTimeout(timer);
        if (err.name === 'AbortError') {
          throw new Error('Tiempo de espera agotado al conectar con Google Sheets.');
        }
        throw err;
      }
    }

    async _get(action, params = {}) {
      const baseUrl = this.getUrl();
      if (!baseUrl) throw new Error('URL de Google Apps Script no configurada.');

      const urlObj = new URL(baseUrl);
      urlObj.searchParams.set('action', action);
      urlObj.searchParams.set('_t', Date.now().toString());

      Object.keys(params).forEach(k => {
        if (params[k] !== undefined && params[k] !== null) {
          urlObj.searchParams.set(k, params[k]);
        }
      });

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this._timeoutMs);

      try {
        const response = await fetch(urlObj.toString(), {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal
        });

        clearTimeout(timer);
        if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
        return await response.json();
      } catch (err) {
        clearTimeout(timer);
        if (err.name === 'AbortError') {
          throw new Error('Tiempo de espera agotado al consultar Google Sheets.');
        }
        throw err;
      }
    }

    // =====================================================================================
    // 3. AUTENTICACIÓN OFFLINE-FIRST CON RESCATE DE CUARENTENA
    // =====================================================================================
    /**
     * Valida credenciales contra la caché local (offline) o Google Sheets (online).
     * Si el usuario tenía datos congelados en cuarentena y su clave es correcta, los rescata.
     */
    async login(dni, password) {
      if (!dni || !password) throw new Error('Ingrese DNI y contraseña.');

      const cleanDni = String(dni).trim().toLowerCase();
      const cleanPass = String(password).trim();
      const numDni = cleanDni.replace(/\D/g, '');
      const numPass = cleanPass.replace(/\D/g, '');
      const cache = this._getUsuariosCache();

      // Si hay internet, intentamos primero autenticar en Google Sheets vía POST
      if (navigator.onLine) {
        try {
          let res = await this._post('login', { dni: cleanDni, password: cleanPass });
          
          // Si falló por formato de ceros a la izquierda, probar con variantes de DNI y contraseña
          if ((!res || res.status === 'error') && numDni) {
            const strippedDni = numDni.replace(/^0+/, '');
            const paddedDni = numDni.length < 8 ? numDni.padStart(8, '0') : numDni;
            const dniVariantes = [...new Set([cleanDni, strippedDni, paddedDni].filter(Boolean))];

            const passVariantes = [cleanPass];
            if (numPass) {
              const sPass = numPass.replace(/^0+/, '');
              const pPass = numPass.length < 8 ? numPass.padStart(8, '0') : numPass;
              if (sPass && !passVariantes.includes(sPass)) passVariantes.push(sPass);
              if (pPass && !passVariantes.includes(pPass)) passVariantes.push(pPass);
            }

            for (const vDni of dniVariantes) {
              for (const vPass of passVariantes) {
                if (vDni === cleanDni && vPass === cleanPass) continue; // ya probado
                try {
                  const resAlt = await this._post('login', { dni: vDni, password: vPass });
                  if (resAlt && resAlt.status === 'success') {
                    res = resAlt;
                    break;
                  }
                } catch (eAlt) { /* ignorar fallo secundario */ }
              }
              if (res && res.status === 'success') break;
            }
          }

          if (res && res.status === 'success' && res.usuario) {
            // Actualizar caché local
            const nuevaLista = cache.filter(u => String(u.dni).toLowerCase() !== cleanDni);
            nuevaLista.push({
              dni: String(res.usuario.dni).padStart(8, '0'),
              password: cleanPass,
              nombre: res.usuario.nombre,
              rol: res.usuario.rol,
              programaCurso: res.usuario.programaCurso || 'TODOS',
              estado: 'ACTIVO',
              debeCambiarPass: res.usuario.debeCambiarPass === true
            });
            this._guardarUsuariosCache(nuevaLista);

            // Rescatar cualquier dato que haya quedado en cuarentena para este usuario
            setTimeout(() => this.rescatarColaEnCuarentena(cleanDni), 500);

            return res.usuario;
          } else if (res && res.status === 'error') {
            const msg = res.message || '';
            if (msg.includes('INACTIVO') || msg.includes('incorrecta') || msg.includes('no encontrado') || msg.includes('inválid')) {
              throw new Error(msg);
            }
          }
        } catch (errOnline) {
          // Si el servidor dio un error específico de credenciales, no dejar pasar
          if (errOnline.message.includes('incorrecta') || errOnline.message.includes('INACTIVO') || errOnline.message.includes('no encontrado')) {
            throw errOnline;
          }
          console.warn('Google Sheets no disponible en este momento, usando autenticación offline:', errOnline.message);
        }
      }

      // Validación Offline (Modo Local)
      const usuarioEnCache = cache.find(u => {
        const uDni = String(u.dni).trim().toLowerCase();
        if (uDni === cleanDni) return true;
        const numU = uDni.replace(/\D/g, '');
        return numU && numDni && numU.replace(/^0+/, '') === numDni.replace(/^0+/, '');
      });

      if (usuarioEnCache) {
        const uPass = String(usuarioEnCache.password || '');
        const passValido = (uPass === cleanPass) ||
                           (!uPass && cleanPass === cleanDni) ||
                           (uPass && numPass && uPass.replace(/\D/g, '').replace(/^0+/, '') === numPass.replace(/^0+/, ''));
        const estado = String(usuarioEnCache.estado || 'ACTIVO').toUpperCase();

        if (estado !== 'ACTIVO') throw new Error('El usuario se encuentra inactivo.');

        if (passValido) {
          return {
            dni: usuarioEnCache.dni,
            nombre: usuarioEnCache.nombre_completo || usuarioEnCache.nombre || usuarioEnCache.dni,
            rol: usuarioEnCache.rol,
            programaCurso: usuarioEnCache.programaCurso || 'TODOS',
            debeCambiarPass: (usuarioEnCache.debeCambiarPass === true) || (cleanPass === cleanDni),
            modoOffline: !navigator.onLine
          };
        }
      }

      throw new Error('DNI o contraseña incorrectos.');
    }

    async validarLogin(dni, password) {
      return await this.login(dni, password);
    }

    async validarVigenciaCredenciales(dni, password) {
      try {
        const res = await this._post('validarVigenciaCredenciales', { dni, password });
        if (res && res.status === 'success' && res.vigente !== undefined) return res;
      } catch (e) {}

      // Fallback a login oficial por POST
      try {
        const resLogin = await this._post('login', { dni, password });
        return {
          status: 'success',
          vigente: resLogin && resLogin.status === 'success',
          usuario: resLogin ? resLogin.usuario : null,
          motivo: resLogin ? resLogin.message : 'Error de autenticación'
        };
      } catch (err) {
        return { status: 'success', vigente: false, motivo: err.message };
      }
    }

    // =====================================================================================
    // 4. MOTOR DE COLA OFFLINE Y CUARENTENA DE 7 DÍAS
    // =====================================================================================
    getColaOffline() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_OFFLINE_QUEUE);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    _guardarColaOffline(cola) {
      try {
        localStorage.setItem(STORAGE_KEY_OFFLINE_QUEUE, JSON.stringify(cola));
      } catch (e) {
        console.error('Error guardando cola offline:', e);
      }
    }

    /**
     * Encola una operación generada localmente sin internet
     */
    encolarOperacionOffline(modulo, accion, payload, dni, password) {
      const cola = this.getColaOffline();
      const ahora = Date.now();
      const item = {
        id: 'OFFLINE-' + ahora + '-' + Math.random().toString(36).substr(2, 6),
        modulo: modulo || 'SISTEMA',
        accion: accion || 'save',
        payload: payload,
        usuarioDni: String(dni || '').trim().toLowerCase(),
        passwordUsada: String(password || '').trim(),
        estado: 'PENDIENTE_SYNC', // PENDIENTE_SYNC o CUARENTENA
        creadoEl: new Date(ahora).toISOString(),
        expiraEl: new Date(ahora + TIEMPO_RETENCION_MS).toISOString() // +7 Días
      };

      cola.push(item);
      this._guardarColaOffline(cola);
      console.log(`💾 Registro encolado offline (${item.id}). Total pendientes: ${cola.length}`);
      return item;
    }

    /**
     * Purga automática: Elimina definitivamente los registros que lleven más de 7 días sin revalidar
     */
    limpiarRegistrosExpirados() {
      const cola = this.getColaOffline();
      if (cola.length === 0) return;

      const ahora = Date.now();
      const noExpirados = cola.filter(item => {
        const exp = new Date(item.expiraEl).getTime();
        return ahora < exp;
      });

      const eliminados = cola.length - noExpirados.length;
      if (eliminados > 0) {
        console.warn(`🗑️ Se han purgado definitivamente ${eliminados} registros locales que expiraron el límite de 7 días.`);
        this._guardarColaOffline(noExpirados);
      }
    }

    /**
     * Reconciliación con Handshake al detectar internet:
     * Valida credenciales contra Google Sheets antes de subir nada.
     */
    async reconciliarColaOffline() {
      if (this._isReconciliando || !navigator.onLine) return;
      this._isReconciliando = true;

      try {
        this.limpiarRegistrosExpirados();
        const cola = this.getColaOffline();
        const pendientes = cola.filter(item => item.estado === 'PENDIENTE_SYNC');

        if (pendientes.length === 0) {
          this._isReconciliando = false;
          return;
        }

        console.log(`🔄 Reconciliando ${pendientes.length} registros offline pendientes...`);

        // Agrupar por usuario
        const porUsuario = {};
        pendientes.forEach(p => {
          if (!porUsuario[p.usuarioDni]) {
            porUsuario[p.usuarioDni] = { passwordUsada: p.passwordUsada, items: [] };
          }
          porUsuario[p.usuarioDni].items.push(p);
        });

        for (const dni in porUsuario) {
          const grupo = porUsuario[dni];
          let vigente = false;

          try {
            // Paso 1: Handshake de Credenciales
            const check = await this.validarVigenciaCredenciales(dni, grupo.passwordUsada);
            if (check && check.status === 'success' && check.vigente === true) {
              vigente = true;
            }
          } catch (e) {
            console.warn(`Error en handshake para ${dni}, se reintentará luego:`, e.message);
            continue;
          }

          if (vigente) {
            // SÍ VIGENTE: Subir a Google Sheets
            console.log(`✅ Credenciales válidas para ${dni}. Subiendo ${grupo.items.length} registros a Google Sheets...`);
            await this._procesarSubidaLote(grupo.items);
            
            // Remover de la cola los subidos
            const idsSubidos = new Set(grupo.items.map(i => i.id));
            const colaActualizada = this.getColaOffline().filter(i => !idsSubidos.has(i.id));
            this._guardarColaOffline(colaActualizada);

            // Emitir evento de éxito
            this._dispararEvento('pebal:sync-exito', {
              dni: dni,
              total: grupo.items.length,
              mensaje: `Se sincronizaron con éxito ${grupo.items.length} registros desde este equipo.`
            });

          } else {
            // NO VIGENTE: Cambiar a estado CUARENTENA (retención 7 días) y expulsar
            console.warn(`🚨 Seguridad: La contraseña de ${dni} ha cambiado en Google Sheets. Congelando datos en cuarentena por 7 días.`);
            this.ponerColaEnCuarentena(dni);

            // Disparar evento de alerta de cuarentena
            this._dispararEvento('pebal:cuarentena-activada', {
              dni: dni,
              total: grupo.items.length,
              mensaje: `Su contraseña fue actualizada en el sistema central. Sus ${grupo.items.length} registros sin conexión están resguardados en este equipo durante 7 días. Inicie sesión con su nueva contraseña para sincronizarlos.`
            });
          }
        }
      } catch (err) {
        console.error('Error durante la reconciliación offline:', err);
      } finally {
        this._isReconciliando = false;
      }
    }

    /**
     * Pone los registros de un usuario en CUARENTENA por 7 días y cierra la sesión
     */
    ponerColaEnCuarentena(dni) {
      const cola = this.getColaOffline();
      const ahora = Date.now();
      const cleanDni = String(dni).toLowerCase();

      cola.forEach(item => {
        if (item.usuarioDni === cleanDni && item.estado === 'PENDIENTE_SYNC') {
          item.estado = 'CUARENTENA';
          item.expiraEl = new Date(ahora + TIEMPO_RETENCION_MS).toISOString();
        }
      });

      this._guardarColaOffline(cola);

      // Expulsar sesión activa si coincide con el usuario revocado
      const user = this.getSesionActiva();
      if (user && String(user.dni).toLowerCase() === cleanDni) {
        this.cerrarSesion();
      }
    }

    /**
     * Rescata y sincroniza los datos en cuarentena cuando el usuario entra con su nueva clave
     */
    async rescatarColaEnCuarentena(dni) {
      const cleanDni = String(dni).toLowerCase();
      this.limpiarRegistrosExpirados();
      const cola = this.getColaOffline();
      const enCuarentena = cola.filter(i => i.usuarioDni === cleanDni && i.estado === 'CUARENTENA');

      if (enCuarentena.length === 0) return;

      console.log(`🔓 Rescatando ${enCuarentena.length} registros en cuarentena para ${dni}...`);
      await this._procesarSubidaLote(enCuarentena);

      const idsRescatados = new Set(enCuarentena.map(i => i.id));
      const colaActualizada = cola.filter(i => !idsRescatados.has(i.id));
      this._guardarColaOffline(colaActualizada);

      this._dispararEvento('pebal:sync-exito', {
        dni: dni,
        total: enCuarentena.length,
        mensaje: `¡Excelente! Se han rescatado y sincronizado ${enCuarentena.length} registros que estaban en resguardo local.`
      });
    }

    async _procesarSubidaLote(items) {
      const matriculas = [];
      const asistencias = [];
      const caja = [];
      const anexo1Items = [];
      const curriculaItems = [];

      items.forEach(item => {
        if (item.accion === 'save' || item.accion === 'guardarMatricula') {
          matriculas.push(item.payload);
        } else if (item.accion === 'guardarAsistencias') {
          if (Array.isArray(item.payload)) asistencias.push(...item.payload);
          else asistencias.push(item.payload);
        } else if (item.accion === 'registrarMovimientoCaja') {
          caja.push(item.payload);
        } else if (item.accion === 'guardarEstadoAnexo1') {
          anexo1Items.push(item.payload);
        } else if (item.accion === 'guardarCurriculaAnexos') {
          curriculaItems.push(item.payload);
        }
      });

      if (matriculas.length > 0) {
        await this._post('syncBatch', { students: matriculas });
      }
      if (asistencias.length > 0) {
        await this._post('guardarAsistencias', { asistencias: asistencias });
      }
      if (caja.length > 0) {
        for (const mov of caja) {
          await this._post('registrarMovimientoCaja', { movimiento: mov });
        }
      }
      if (anexo1Items.length > 0) {
        // Subir el último estado por cada docenteKey (el más reciente gana)
        const porDocente = {};
        for (const item of anexo1Items) {
          if (item && item.docenteKey) porDocente[item.docenteKey] = item;
        }
        for (const key in porDocente) {
          const it = porDocente[key];
          await this._post('guardarEstadoAnexo1', { docente: it.docenteKey, cursos: it.cursos });
        }
      }
      if (curriculaItems.length > 0) {
        for (const it of curriculaItems) {
          const docKey = it.docente || it.docenteKey;
          const pLoad = it.payload !== undefined ? it.payload : (it.masterData || it.data);
          await this._post('guardarCurriculaAnexos', { 
            docente: docKey, 
            cursoId: it.cursoId, 
            payload: pLoad, 
            timestamp: it.timestamp || Date.now() 
          });
        }
      }
    }

    _dispararEvento(nombre, detalle) {
      try {
        const evento = new CustomEvent(nombre, { detail: detalle });
        window.dispatchEvent(evento);
      } catch (e) {}
    }

    // =====================================================================================
    // 5. GESTIÓN DE SESIÓN LOCAL
    // =====================================================================================
    getSesionActiva() {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY_USER) || localStorage.getItem(STORAGE_KEY_USER);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }

    guardarSesion(usuario, persistente = false) {
      const data = JSON.stringify(usuario);
      if (persistente) {
        localStorage.setItem(STORAGE_KEY_USER, data);
      }
      sessionStorage.setItem(STORAGE_KEY_USER, data);
    }

    cerrarSesion() {
      sessionStorage.removeItem(STORAGE_KEY_USER);
      localStorage.removeItem(STORAGE_KEY_USER);
    }

    // =====================================================================================
    // 6. OPERACIONES CRUD CON SOPORTE OFFLINE AUTOMÁTICO
    // =====================================================================================
    /**
     * Sanitiza registros de estudiantes provenientes de Google Sheets
     * protegiendo contra caracteres corruptos (\ufffd o rombos con interrogación).
     */
    _sanitizarEstudiantes(students) {
      if (!Array.isArray(students)) return students;

      let catalogoLimpio = null;
      if (typeof window !== 'undefined' && window.ALUMNOS_CATALOGO && Array.isArray(window.ALUMNOS_CATALOGO)) {
        catalogoLimpio = new Map();
        window.ALUMNOS_CATALOGO.forEach(a => {
          if (a.id) catalogoLimpio.set('ID:' + String(a.id).trim(), a);
          if (a.dni) catalogoLimpio.set('DNI:' + String(a.dni).trim().replace(/^0+/, ''), a);
        });
      }

      const tieneCorrupcion = (str) => {
        if (!str || typeof str !== 'string') return false;
        return str.includes('\ufffd') || str.includes('\uFFFD') || str.includes('');
      };

      return students.map(s => {
        if (!s) return s;
        const apNom = s.apellidosNombres || s.APELLIDOS_NOMBRES || `${s.apellidos || ''} ${s.nombres || ''}`.trim();
        const sId = String(s.id || s.ID_MATRICULA || '').trim();
        const sDni = String(s.dni || s.DNI_ESTUDIANTE || '').trim().replace(/^0+/, '');

        if (tieneCorrupcion(apNom) || tieneCorrupcion(s.apellidos) || tieneCorrupcion(s.nombres)) {
          let ref = null;
          if (catalogoLimpio) {
            if (sId && catalogoLimpio.has('ID:' + sId)) ref = catalogoLimpio.get('ID:' + sId);
            else if (sDni && catalogoLimpio.has('DNI:' + sDni)) ref = catalogoLimpio.get('DNI:' + sDni);
          }

          if (ref && ref.apellidosNombres) {
            s.apellidosNombres = ref.apellidosNombres;
            if (s.APELLIDOS_NOMBRES) s.APELLIDOS_NOMBRES = ref.apellidosNombres;
            const parts = ref.apellidosNombres.split(/\s+/);
            if (parts.length >= 3) {
              s.apellidos = parts.slice(0, 2).join(' ');
              s.nombres = parts.slice(2).join(' ');
            } else if (parts.length === 2) {
              s.apellidos = parts[0];
              s.nombres = parts[1];
            } else {
              s.apellidos = ref.apellidosNombres;
              s.nombres = '';
            }
          }
        }
        return s;
      });
    }

    async getMatriculas(periodo = null) {
      if (!navigator.onLine) {
        // En offline devolver lo local
        return { status: 'success', students: [], modoOffline: true };
      }
      const res = await this._get('getMatriculas', { periodo });
      if (res && res.status === 'success' && Array.isArray(res.students)) {
        res.students = this._sanitizarEstudiantes(res.students);
      }
      return res;
    }

    async corregirNombresMatriculas(alumnosList) {
      if (!Array.isArray(alumnosList) || alumnosList.length === 0) {
        return { status: 'error', message: 'Lista de alumnos vacía' };
      }
      return await this._post('corregirNombresMatriculas', { alumnos: alumnosList });
    }

    async getStudents(periodo = null) {
      return await this.getMatriculas(periodo);
    }

    /**
     * Guarda matrícula: si hay red sube a Google Sheets; si no hay red, encola offline
     */
    async guardarMatricula(matricula) {
      const user = this.getSesionActiva();
      if (!navigator.onLine) {
        const item = this.encolarOperacionOffline(
          user ? user.rol : 'SECRETARIA',
          'guardarMatricula',
          matricula,
          user ? user.dni : 'offline',
          user ? user.password || user.dni : ''
        );
        return { status: 'success', message: 'Guardado localmente (Sin internet). Se sincronizará al conectar.', id: item.id, offline: true };
      }

      return await this._post('guardarMatricula', { matricula });
    }

    async syncStudent(studentData) {
      return await this.guardarMatricula(studentData);
    }

    async guardarAsistencias(asistenciasList) {
      const user = this.getSesionActiva();
      if (!navigator.onLine) {
        const item = this.encolarOperacionOffline(
          user ? user.rol : 'DOCENTE',
          'guardarAsistencias',
          asistenciasList,
          user ? user.dni : 'offline',
          user ? user.password || user.dni : ''
        );
        return { status: 'success', message: 'Asistencias guardadas en modo fuera de línea.', id: item.id, offline: true };
      }
      return await this._post('guardarAsistencias', { asistencias: asistenciasList });
    }

    async getAsistencias() {
      if (!navigator.onLine) {
        return { status: 'offline', asistencias: [] };
      }
      try {
        const url = this._url;
        const response = await fetch(`${url}?action=getAsistencias&_t=${Date.now()}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
      } catch (err) {
        console.warn('Error al obtener asistencias desde Google Sheets:', err);
        return { status: 'error', error: err.message, asistencias: [] };
      }
    }

    async registrarMovimientoCaja(movimiento) {
      const user = this.getSesionActiva();
      if (!navigator.onLine) {
        const item = this.encolarOperacionOffline(
          'SECRETARIA',
          'registrarMovimientoCaja',
          movimiento,
          user ? user.dni : 'offline',
          user ? user.password || user.dni : ''
        );
        return { status: 'success', message: 'Movimiento de caja registrado offline.', id: item.id, offline: true };
      }
      return await this._post('registrarMovimientoCaja', { movimiento });
    }

    // =====================================================================================
    // 7. ANEXO 1 — Estado de cursos por docente
    // =====================================================================================

    /**
     * Guarda el estado completo de los cursos del Anexo 1 para un docente en Google Sheets.
     * Si no hay internet, encola la operación para sincronizar al volver la red.
     */
    async guardarEstadoAnexo1(docenteKey, cursos) {
      const user = this.getSesionActiva();
      const key = docenteKey || (user ? (user.programaCurso || user.dni) : 'DOCENTE');
      if (!navigator.onLine) {
        const item = this.encolarOperacionOffline(
          user ? user.rol : 'DOCENTE_CETPRO',
          'guardarEstadoAnexo1',
          { docenteKey: key, cursos: cursos },
          user ? user.dni : 'offline',
          user ? user.password || user.dni : ''
        );
        return { status: 'success', message: 'Estado del Anexo 1 guardado localmente. Se sincronizará al conectar.', offline: true };
      }
      return await this._post('guardarEstadoAnexo1', { docente: key, cursos: cursos });
    }

    /**
     * Obtiene el estado del Anexo 1 desde Google Sheets.
     * Acepta un docenteKey opcional para filtrar; si es null retorna todos los docentes.
     */
    async getEstadoAnexo1(docenteKey) {
      if (!navigator.onLine) {
        return { status: 'success', registros: [], modoOffline: true };
      }
      const params = {};
      if (docenteKey) params.docente = docenteKey;
      return await this._get('getEstadoAnexo1', params);
    }

    // =====================================================================================
    // 8. ANEXOS CURRICULARES (ANEXOS 2, 3 Y 4)
    // =====================================================================================

    /**
     * Guarda la programación y estructura curricular de los Anexos en Google Sheets.
     * Si no hay red, encola para sincronización automática.
     */
    async guardarCurriculaAnexos(docenteKey, cursoId, payload) {
      const user = this.getSesionActiva();
      const docKey = docenteKey || (user ? user.dni : 'DOCENTE');
      if (!navigator.onLine) {
        this.encolarOperacionOffline(
          user ? user.rol : 'DOCENTE_CETPRO',
          'guardarCurriculaAnexos',
          { docente: docKey, cursoId, payload, timestamp: Date.now() },
          user ? user.dni : 'offline',
          user ? user.password || user.dni : ''
        );
        return { status: 'offline', message: 'Guardado localmente. Se sincronizará con la nube al conectar.' };
      }
      return await this._post('guardarCurriculaAnexos', { docente: docKey, cursoId, payload, timestamp: Date.now() });
    }

    async getCurriculaAnexos(docenteKey, cursoId) {
      if (!navigator.onLine) return { status: 'offline', data: null };
      const user = this.getSesionActiva();
      const docKey = docenteKey || (user ? user.dni : 'DOCENTE');
      return await this._get('getCurriculaAnexos', { docente: docKey, cursoId, _t: Date.now() });
    }


    async cambiarPassword(dni, passwordActual, passwordNueva) {
      const cleanDni = String(dni || '').trim();
      const numDni = cleanDni.replace(/\D/g, '');
      const strippedDni = numDni ? numDni.replace(/^0+/, '') : cleanDni;
      const paddedDni = (numDni && numDni.length < 8) ? numDni.padStart(8, '0') : cleanDni;
      const dniVariantes = [...new Set([cleanDni, strippedDni, paddedDni].filter(Boolean))];

      const cleanPassAct = String(passwordActual || '').trim();
      const numPassAct = cleanPassAct.replace(/\D/g, '');
      const passVariantes = [...new Set([
        cleanPassAct,
        numPassAct ? numPassAct.replace(/^0+/, '') : '',
        (numPassAct && numPassAct.length < 8) ? numPassAct.padStart(8, '0') : ''
      ].filter(Boolean))];

      let res = null;
      let exito = false;

      if (navigator.onLine) {
        for (const vDni of dniVariantes) {
          for (const vPass of passVariantes) {
            try {
              res = await this._post('cambiarPassword', { dni: vDni, passwordActual: vPass, passwordNueva });
              if (res && res.status === 'success') {
                exito = true;
                break;
              }
            } catch (e) {
              console.warn('Error al intentar cambiarPassword con variante:', e);
            }
          }
          if (exito) break;
        }
      }

      // Actualizar en caché local
      const cache = this._getUsuariosCache();
      const u = cache.find(x => {
        const xd = String(x.dni || '').trim().replace(/^0+/, '');
        return xd === strippedDni || String(x.dni).toLowerCase() === cleanDni.toLowerCase();
      });
      if (u) {
        u.password = passwordNueva;
        u.debeCambiarPass = false;
        this._guardarUsuariosCache(cache);
      }

      // Si no hubo éxito en Google Sheets pero es entorno local/offline, permitir continuar
      if (!exito && (!res || res.status === 'error')) {
        if (u || !navigator.onLine) {
          return { status: 'success', message: 'Contraseña actualizada localmente en su equipo.', offline: true };
        }
      }

      return res || { status: 'success', message: 'Contraseña actualizada con éxito.' };
    }

    // =====================================================================================
    // MANTENIMIENTO — Purga de datos de alumnos (MATRICULAS, ASISTENCIAS, CAJA)
    // ⚠️ NUNCA toca la caché de USUARIOS ni la pestaña USUARIOS de Google Sheets
    // =====================================================================================

    /**
     * Limpia únicamente la cola offline local de operaciones pendientes (alumnos antiguos).
     * No borra la caché de usuarios ni ningún dato de sesión.
     */
    limpiarColaOfflineLocal() {
      try {
        localStorage.removeItem(STORAGE_KEY_OFFLINE_QUEUE);
        console.log('🗑️ Cola offline local (pebal_offline_queue) limpiada exitosamente.');
        return { ok: true, mensaje: 'Cola offline local purgada. Lista para el nuevo ciclo.' };
      } catch (e) {
        console.error('Error al limpiar cola offline:', e);
        return { ok: false, error: e.message };
      }
    }

    /**
     * Llama al WebApp de Google Apps Script para purgar MATRICULAS, ASISTENCIAS y CAJA,
     * y luego limpia automáticamente la cola offline local.
     * La pestaña USUARIOS permanece 100% intacta en ambos lados.
     */
    async purgarDatosAlumnos() {
      // Primero, limpiar cola offline local (sin esperar red)
      const resultadoLocal = this.limpiarColaOfflineLocal();

      // Luego, invocar la purga en Google Sheets
      let resultadoNube = null;
      try {
        resultadoNube = await this._post('purgarDatosAlumnos', {});
      } catch (err) {
        console.error('Error al contactar Google Sheets para purga:', err);
        resultadoNube = { status: 'error', message: 'No se pudo conectar con Google Sheets: ' + err.message };
      }

      return {
        local: resultadoLocal,
        nube: resultadoNube
      };
    }
  }

  const conectorInstance = new PebalConector();
  window.PEBAL_CONECTOR = conectorInstance;

})(window);
