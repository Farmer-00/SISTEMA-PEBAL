/**
 * =========================================================================================
 * SISTEMA PEBAL 2026 - GESTOR DE AUTENTICACIÓN Y ROLES
 * Archivo: auth.js
 * Ubicación: COMPARTIDO/js/auth.js
 * =========================================================================================
 * Provee verificación de sesión en cada módulo, redirección segura y renderizado de usuario.
 * =========================================================================================
 */

(function (window) {
  'use strict';

  const STORAGE_KEY_USER = 'pebal_usuario';

  const PEBAL_AUTH = {
    /**
     * Obtiene el usuario autenticado actualmente
     */
    getUsuario() {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY_USER) || localStorage.getItem(STORAGE_KEY_USER);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    /**
     * Guarda la sesión
     */
    setUsuario(usuario, persistente = false) {
      const data = JSON.stringify(usuario);
      if (persistente) {
        localStorage.setItem(STORAGE_KEY_USER, data);
      }
      sessionStorage.setItem(STORAGE_KEY_USER, data);
    },

    /**
     * Cierra la sesión y redirige al login principal
     */
    cerrarSesion(rutaLoginRelativa = '../index.html') {
      sessionStorage.removeItem(STORAGE_KEY_USER);
      localStorage.removeItem(STORAGE_KEY_USER);
      window.location.href = rutaLoginRelativa;
    },

    /**
     * Protege una vista verificando si el usuario tiene sesión y rol permitido
     * @param {Array<string>} rolesPermitidos - Ej: ['DIRECCION', 'SECRETARIA']
     * @param {string} rutaLoginRelativa - Ruta al archivo de login central
     */
    verificarSesion(rolesPermitidos = [], rutaLoginRelativa = '../index.html') {
      const user = this.getUsuario();

      if (!user || !user.dni) {
        console.warn('Acceso denegado: No hay sesión activa. Redirigiendo a login...');
        window.location.href = rutaLoginRelativa;
        return null;
      }

      if (rolesPermitidos.length > 0) {
        const rolActual = String(user.rol || '').toUpperCase();
        const tienePermiso = rolesPermitidos.some(r => r.toUpperCase() === rolActual);

        if (!tienePermiso) {
          alert(`Acceso no autorizado: Su rol (${rolActual}) no tiene permisos para esta sección.`);
          this.redirigirPorRol(rolActual);
          return null;
        }
      }

      return user;
    },

    /**
     * Redirige al módulo correspondiente según el rol
     */
    redirigirPorRol(rol, baseRelativa = './') {
      const r = String(rol || '').toUpperCase();
      switch (r) {
        case 'SECRETARIA':
          window.location.href = `${baseRelativa}SECRETARIA/index.html`;
          break;
        case 'DOCENTE_CETPRO':
          window.location.href = `${baseRelativa}CETPRO/index.html`;
          break;
        case 'DOCENTE_CEBA':
          window.location.href = `${baseRelativa}CEBA/index.html`;
          break;
        case 'DIRECCION':
          window.location.href = `${baseRelativa}DIRECCION/index.html`;
          break;
        default:
          window.location.href = `${baseRelativa}index.html`;
          break;
      }
    }
  };

  // Escuchar eventos automáticos de Cuarentena y Sincronización Offline
  window.addEventListener('pebal:cuarentena-activada', (e) => {
    const detalle = e.detail || {};
    alert(`⚠️ SEGURIDAD INSTITUCIONAL PEBAL:\n\n${detalle.mensaje || 'Su contraseña ha sido modificada en la nube. Sus datos locales permanecerán en resguardo temporal durante 7 días.'}`);
    window.location.href = '../index.html';
  });

  window.addEventListener('pebal:sync-exito', (e) => {
    const detalle = e.detail || {};
    console.log(`✅ Sincronización exitosa: ${detalle.mensaje}`);
  });

  window.PEBAL_AUTH = PEBAL_AUTH;

})(window);
