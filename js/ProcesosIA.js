/**
 * ZERO-LABS — capa de procesos de IA (stub).
 * La conexión real a la API se integrará aquí sin cambiar la UI.
 */

var ProcesosIA = {
  /**
   * Respuesta simulada del asistente (mini chat).
   * @param {string} mensajeAlumno
   * @param {object} contexto — ej. { repositorioId, nombreRepo }
   * @returns {Promise<{ texto: string }>}
   */
  simularRespuestaChat: function (mensajeAlumno, contexto) {
    var nombre = (contexto && contexto.nombreRepo) || "este repositorio";
    return Promise.resolve({
      texto:
        "([Demo IA] Estoy conectado al contexto de «" +
        nombre +
        "».) Revisa la sección principal: " +
        (mensajeAlumno
          ? "tu pregunta quedará respondida con la API real."
          : "cuando exista API, responderé con contenido curado."),
    });
  },

  /**
   * Borrador visual de repositorio asistido (sin generar archivos reales).
   * @param {object} datos — tema, nivel, tipo, notas
   * @returns {Promise<{ resumenTexto: string }>}
   */
  simularGeneracionRepositorio: function (datos) {
    var lineas = [
      "Estructura sugerida (demo):",
      "· Portada + objetivos",
      "· Bloque interactivo (" + (datos.tipo || "contenido") + ")",
      "· Cierre con ejercicio breve",
      "",
      "Tema: " + (datos.tema || "—"),
      "Nivel: " + (datos.nivel || "—"),
    ];
    return Promise.resolve({ resumenTexto: lineas.join("\n") });
  },
};
