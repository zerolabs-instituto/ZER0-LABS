/* Navegación ZERO-LABS: pantallas, menús laterales, overlays, sesión simulada. */

/** Indica si hay sesión válida (tras OAuth real, vendrá del backend / token). */
let sesionActiva = false;

/** Perfil del usuario — reemplazar con datos del SDK de Google OAuth. */
let usuarioActual = {
  nombre: "",
  email: "",
  foto: "",
  rol: "",
};

const Pantalla_Espera = document.getElementById("Pantalla_Espera");
const Boton_Iniciar = document.getElementById("Boton_Iniciar");
const Pantalla_Cargador = document.getElementById("Pantalla_Cargador");
const Pantalla_PanelCentral = document.getElementById("Pantalla_PanelCentral");
const Pantalla_Busqueda = document.getElementById("Pantalla_BusquedaRepositorio");
const Pantalla_Vista = document.getElementById("Pantalla_VistaRepositorio");
const Pantalla_Creacion = document.getElementById("Pantalla_CreacionRepositorio");
const Pantalla_Previsualizacion = document.getElementById("Pantalla_PrevisualizacionRepositorio");

const MenuLateral_Cubierta_Espera = document.getElementById("MenuLateral_Cubierta_Espera");
const MenuLateral_Panel_Espera = document.getElementById("MenuLateral_Panel_Espera");
const MenuLateral_Cerrar_Espera = document.getElementById("MenuLateral_Cerrar_Espera");
const MenuEspera_Abrir = document.getElementById("MenuEspera_Abrir");
const MenuEspera_Reportar = document.getElementById("MenuEspera_Reportar");
const MenuEspera_Comentario = document.getElementById("MenuEspera_Comentario");
const MenuEspera_Iniciar = document.getElementById("MenuEspera_Iniciar");

const MenuLateral_Cubierta_Panel = document.getElementById("MenuLateral_Cubierta_Panel");
const MenuLateral_Panel_Central = document.getElementById("MenuLateral_Panel_Central");
const MenuLateral_Cerrar_Panel = document.getElementById("MenuLateral_Cerrar_Panel");
const MenuPanel_Abrir = document.getElementById("MenuPanel_Abrir");
const MenuPanel_Mision = document.getElementById("MenuPanel_Mision");
const MenuPanel_Perfil = document.getElementById("MenuPanel_Perfil");
const MenuPanel_Codigo = document.getElementById("MenuPanel_Codigo");
const MenuPanel_Crear = document.getElementById("MenuPanel_Crear");
const MenuPanel_Salir = document.getElementById("MenuPanel_Salir");

const Overlay_LoginLocal_Celular = document.getElementById("Overlay_LoginLocal_Celular");
const Overlay_LoginLocal_PC = document.getElementById("Overlay_LoginLocal_PC");

const Btn_Login_Acceder_Cel = document.getElementById("Btn_Login_Acceder_Cel");
const Btn_Login_Acceder_PC = document.getElementById("Btn_Login_Acceder_PC");

const Btn_CerrarLoginLocal_Cel = document.getElementById("Btn_CerrarLoginLocal_Cel");
const Btn_CerrarLoginLocal_PC = document.getElementById("Btn_CerrarLoginLocal_PC");

const Overlay_FormularioInstitucional = document.getElementById("Overlay_FormularioInstitucional");
const Overlay_Formulario_Titulo = document.getElementById("Overlay_Formulario_Titulo");
const Input_FormInst_Asunto = document.getElementById("Input_FormInst_Asunto");
const Textarea_FormInst_Desc = document.getElementById("Textarea_FormInst_Desc");
const Btn_FormInst_Enviar = document.getElementById("Btn_FormInst_Enviar");
const Btn_FormInst_Cerrar = document.getElementById("Btn_FormInst_Cerrar");

const Overlay_TextoInstitucional = document.getElementById("Overlay_TextoInstitucional");
const Btn_Cerrar_TextoInstitucional = document.getElementById("Btn_Cerrar_TextoInstitucional");

const Overlay_PerfilUsuario = document.getElementById("Overlay_PerfilUsuario");
const PerfilUsuario_Nombre = document.getElementById("PerfilUsuario_Nombre");
const PerfilUsuario_Email = document.getElementById("PerfilUsuario_Email");
const Btn_Cerrar_PerfilUsuario = document.getElementById("Btn_Cerrar_PerfilUsuario");

const Overlay_ListaRecursos = document.getElementById("Overlay_ListaRecursos");
const Overlay_ListaRecursos_Titulo = document.getElementById("Overlay_ListaRecursos_Titulo");
const Overlay_ListaRecursos_Items = document.getElementById("Overlay_ListaRecursos_Items");
const Btn_Cerrar_ListaRecursos = document.getElementById("Btn_Cerrar_ListaRecursos");

const Overlay_MakerRepos = document.getElementById("Overlay_MakerRepos");
const Btn_Maker_Abrir = document.getElementById("Btn_Maker_Abrir");
const Btn_Cerrar_MakerRepos = document.getElementById("Btn_Cerrar_MakerRepos");

const Btn_Abrir_Busqueda = document.getElementById("Btn_Abrir_Busqueda");
const Btn_Busqueda_Volver = document.getElementById("Btn_Busqueda_Volver");
const Input_CodigoRepositorio = document.getElementById("Input_CodigoRepositorio");
const Btn_BuscarRepositorio = document.getElementById("Btn_BuscarRepositorio");
const Busqueda_Cargando = document.getElementById("Busqueda_Cargando");
const Busqueda_NoEncontrado = document.getElementById("Busqueda_NoEncontrado");
const Busqueda_ResultadoOK = document.getElementById("Busqueda_ResultadoOK");
const Preview_Nombre = document.getElementById("Preview_Nombre");
const Preview_Autor = document.getElementById("Preview_Autor");
const Preview_Desc = document.getElementById("Preview_Desc");
const Btn_Abrir_Repositorio_Busqueda = document.getElementById("Btn_Abrir_Repositorio_Busqueda");

const Btn_Vista_Volver = document.getElementById("Btn_Vista_Volver");
const Vista_NombreRepo = document.getElementById("Vista_NombreRepo");
const Vista_AutorRepo_Texto = document.getElementById("Vista_AutorRepo_Texto");

const Btn_Modo_Manual = document.getElementById("Btn_Modo_Manual");
const Btn_Modo_IA = document.getElementById("Btn_Modo_IA");
const Creacion_Manual = document.getElementById("Creacion_Manual");
const Creacion_IA = document.getElementById("Creacion_IA");
const Input_Manual_Nombre = document.getElementById("Input_Manual_Nombre");
const Input_Manual_Desc = document.getElementById("Input_Manual_Desc");
const Btn_Manual_Prevista = document.getElementById("Btn_Manual_Prevista");
const Btn_Manual_Publicar = document.getElementById("Btn_Manual_Publicar");
const Input_IA_Tema = document.getElementById("Input_IA_Tema");
const Select_IA_Nivel = document.getElementById("Select_IA_Nivel");
const Select_IA_Tipo = document.getElementById("Select_IA_Tipo");
const Input_IA_Notas = document.getElementById("Input_IA_Notas");
const Btn_IA_Generar = document.getElementById("Btn_IA_Generar");
const Creacion_CargandoIA = document.getElementById("Creacion_CargandoIA");
const Creacion_ResultadoIA = document.getElementById("Creacion_ResultadoIA");
const Creacion_ResultadoIA_Texto = document.getElementById("Creacion_ResultadoIA_Texto");
const Btn_IA_Regenerar = document.getElementById("Btn_IA_Regenerar");
const Btn_IA_AceptarPublicar = document.getElementById("Btn_IA_AceptarPublicar");

const Btn_Creacion_Volver = document.getElementById("Btn_Creacion_Volver");

const Prev_AreaAlumno = document.getElementById("Prev_AreaAlumno");
const Prev_TextoResumen = document.getElementById("Prev_TextoResumen");
const Btn_Prev_Volver = document.getElementById("Btn_Prev_Volver");
const Btn_Prev_Confirmar = document.getElementById("Btn_Prev_Confirmar");
const Prev_BloqueCodigo = document.getElementById("Prev_BloqueCodigo");
const Texto_CodigoPublicado = document.getElementById("Texto_CodigoPublicado");
const Btn_Prev_ListoPanel = document.getElementById("Btn_Prev_ListoPanel");

const Componente_Progreso = document.getElementById("Componente_Progreso");
const Progreso_Relleno = document.getElementById("Progreso_Relleno");
const Progreso_TextoPaso = document.getElementById("Progreso_TextoPaso");

const MiniChat_Toggle = document.getElementById("MiniChat_Toggle");
const MiniChat_Panel = document.getElementById("MiniChat_Panel");
const MiniChat_Mensajes = document.getElementById("MiniChat_Mensajes");
const MiniChat_Input = document.getElementById("MiniChat_Input");
const MiniChat_Enviar = document.getElementById("MiniChat_Enviar");
const Hero_Main_Layout = document.querySelector(".Hero_Main_Layout");

const CODIGO_DEMO = "DEMO123";
const Repo_Demo_Busqueda = {
  nombre: "Repositorio demostración",
  autor: "Prof. García",
  desc: "Material de ejemplo para probar la búsqueda por código en ZERO-LABS.",
};

let repositorioAbierto = { nombre: "", autor: "" };
let borradorCreacion = { nombre: "", desc: "", origen: "manual" };

function esCelular() {
  return typeof FormatoCelular !== "undefined" && FormatoCelular === true;
}

function hayPantallaSecundariaAbierta() {
  return (
    (Pantalla_Busqueda &&
      Pantalla_Busqueda.classList.contains(
        "Contenedor_BusquedaRepositorio_Activo",
      )) ||
    (Pantalla_Vista &&
      Pantalla_Vista.classList.contains("Contenedor_VistaRepositorio_Activo")) ||
    (Pantalla_Creacion &&
      Pantalla_Creacion.classList.contains(
        "Contenedor_CreacionRepositorio_Activo",
      )) ||
    (Pantalla_Previsualizacion &&
      Pantalla_Previsualizacion.classList.contains(
        "Contenedor_PrevisualizacionRepositorio_Activo",
      ))
  );
}

function sincronizarCapasPanel() {
  if (!Pantalla_PanelCentral) return;
  Pantalla_PanelCentral.classList.toggle(
    "PanelCentral_ConSuperior",
    hayPantallaSecundariaAbierta(),
  );
}

function cerrarMenuEspera() {
  if (MenuLateral_Panel_Espera)
    MenuLateral_Panel_Espera.classList.remove("MenuLateral_Panel_Abierto");
  if (MenuLateral_Cubierta_Espera) MenuLateral_Cubierta_Espera.hidden = true;
}

function abrirMenuEspera() {
  if (!esCelular()) return;
  if (MenuLateral_Cubierta_Espera) MenuLateral_Cubierta_Espera.hidden = false;
  if (MenuLateral_Panel_Espera)
    MenuLateral_Panel_Espera.classList.add("MenuLateral_Panel_Abierto");
}

function cerrarMenuPanel() {
  if (MenuLateral_Panel_Central)
    MenuLateral_Panel_Central.classList.remove("MenuLateral_Panel_Abierto");
  if (MenuLateral_Cubierta_Panel) MenuLateral_Cubierta_Panel.hidden = true;
}

function abrirMenuPanel() {
  if (!esCelular()) return;
  if (MenuLateral_Cubierta_Panel) MenuLateral_Cubierta_Panel.hidden = false;
  if (MenuLateral_Panel_Central)
    MenuLateral_Panel_Central.classList.add("MenuLateral_Panel_Abierto");
}

function overlayMostrar(el) {
  if (el) el.hidden = false;
}

function overlayOcultar(el) {
  if (el) el.hidden = true;
}

function abrirFormularioInstitucional(tituloVentana) {
  cerrarMenuEspera();
  cerrarMenuPanel();
  if (Overlay_Formulario_Titulo) Overlay_Formulario_Titulo.textContent = tituloVentana;
  if (Input_FormInst_Asunto) Input_FormInst_Asunto.value = "";
  if (Textarea_FormInst_Desc) Textarea_FormInst_Desc.value = "";
  overlayMostrar(Overlay_FormularioInstitucional);
}

function activarAnimacionPanelCentral() {
  if (!Hero_Main_Layout) return;
  Hero_Main_Layout.classList.remove("Hero_Main_Layout_Activa");
  void Hero_Main_Layout.offsetWidth;
  setTimeout(function () {
    Hero_Main_Layout.classList.add("Hero_Main_Layout_Activa");
  }, 1100);
}

function iniciarFlujoPrincipal() {
  cerrarMenuEspera();
  if (Overlay_LoginLocal_Celular) overlayOcultar(Overlay_LoginLocal_Celular);
  if (Overlay_LoginLocal_PC) overlayOcultar(Overlay_LoginLocal_PC);
  Pantalla_Espera.classList.add("Contenedor_Espera_Desactivado");
  Pantalla_Cargador.classList.add("Contenedor_Cargador_Activo");
  setTimeout(function () {
    Pantalla_Cargador.classList.remove("Contenedor_Cargador_Activo");
    Pantalla_PanelCentral.classList.add("Contenedor_PanelCentral_Activo");
    sincronizarCapasPanel();
    activarAnimacionPanelCentral();
  }, 3000);
}

function intentarEntrarDesdeEspera() {
  cerrarMenuEspera();
  if (!sesionActiva) {
    abrirOverlayLogin();
    return;
  }
  iniciarFlujoPrincipal();
}

function abrirOverlayLogin() {
  const pantallaEsperaEnPC =
    Pantalla_Espera && Pantalla_Espera.classList.contains("Estilo_PC");
  const usarOverlayPC = pantallaEsperaEnPC || !esCelular();

  overlayOcultar(Overlay_LoginLocal_Celular);
  overlayOcultar(Overlay_LoginLocal_PC);

  if (usarOverlayPC) {
    overlayMostrar(Overlay_LoginLocal_PC);
    return;
  }
  overlayMostrar(Overlay_LoginLocal_Celular);
}

function simularLoginLocal() {
  // En un sistema real, aquí validaríamos contra backend/Database.js
  sesionActiva = true;
  iniciarFlujoPrincipal();
}

if (MenuEspera_Abrir) {
  MenuEspera_Abrir.addEventListener("click", function () {
    abrirMenuEspera();
  });
}
if (MenuLateral_Cerrar_Espera) {
  MenuLateral_Cerrar_Espera.addEventListener("click", cerrarMenuEspera);
}
if (MenuLateral_Cubierta_Espera) {
  MenuLateral_Cubierta_Espera.addEventListener("click", cerrarMenuEspera);
}

if (MenuEspera_Reportar) {
  MenuEspera_Reportar.addEventListener("click", function () {
    abrirFormularioInstitucional("Reportar un problema");
  });
}
if (MenuEspera_Comentario) {
  MenuEspera_Comentario.addEventListener("click", function () {
    abrirFormularioInstitucional("Comentario");
  });
}
if (MenuEspera_Iniciar) {
  MenuEspera_Iniciar.addEventListener("click", intentarEntrarDesdeEspera);
}

if (MenuPanel_Abrir) {
  MenuPanel_Abrir.addEventListener("click", function () {
    abrirMenuPanel();
  });
}
if (MenuLateral_Cerrar_Panel) {
  MenuLateral_Cerrar_Panel.addEventListener("click", cerrarMenuPanel);
}
if (MenuLateral_Cubierta_Panel) {
  MenuLateral_Cubierta_Panel.addEventListener("click", cerrarMenuPanel);
}

if (MenuPanel_Mision) {
  MenuPanel_Mision.addEventListener("click", function () {
    cerrarMenuPanel();
    overlayMostrar(Overlay_TextoInstitucional);
  });
}
if (MenuPanel_Perfil) {
  MenuPanel_Perfil.addEventListener("click", function () {
    cerrarMenuPanel();
    if (PerfilUsuario_Nombre)
      PerfilUsuario_Nombre.textContent =
        usuarioActual.nombre || "Usuario no identificado";
    if (PerfilUsuario_Email)
      PerfilUsuario_Email.textContent = usuarioActual.email || "—";
    overlayMostrar(Overlay_PerfilUsuario);
  });
}
if (MenuPanel_Codigo) {
  MenuPanel_Codigo.addEventListener("click", function () {
    cerrarMenuPanel();
    Pantalla_Busqueda.classList.add("Contenedor_BusquedaRepositorio_Activo");
    sincronizarCapasPanel();
    if (Input_CodigoRepositorio) Input_CodigoRepositorio.focus();
  });
}
if (MenuPanel_Crear) {
  MenuPanel_Crear.addEventListener("click", function () {
    cerrarMenuPanel();
    cerrarPantallasSecundarias();
    Pantalla_Creacion.classList.add("Contenedor_CreacionRepositorio_Activo");
    sincronizarCapasPanel();
  });
}
if (MenuPanel_Salir) {
  MenuPanel_Salir.addEventListener("click", function () {
    cerrarMenuPanel();
    cerrarPantallasSecundarias();
    Pantalla_PanelCentral.classList.remove("Contenedor_PanelCentral_Activo");
    Pantalla_Espera.classList.remove("Contenedor_Espera_Desactivado");
    sincronizarCapasPanel();
  });
}

if (Btn_Login_Acceder_Cel) {
  Btn_Login_Acceder_Cel.addEventListener("click", simularLoginLocal);
}
if (Btn_Login_Acceder_PC) {
  Btn_Login_Acceder_PC.addEventListener("click", simularLoginLocal);
}

if (Btn_CerrarLoginLocal_Cel) {
  Btn_CerrarLoginLocal_Cel.addEventListener("click", () => overlayOcultar(Overlay_LoginLocal_Celular));
}
if (Btn_CerrarLoginLocal_PC) {
  Btn_CerrarLoginLocal_PC.addEventListener("click", () => overlayOcultar(Overlay_LoginLocal_PC));
}

if (Btn_FormInst_Cerrar) {
  Btn_FormInst_Cerrar.addEventListener("click", function () {
    overlayOcultar(Overlay_FormularioInstitucional);
  });
}
if (Btn_FormInst_Enviar) {
  Btn_FormInst_Enviar.addEventListener("click", function () {
    var asunto = (Input_FormInst_Asunto && Input_FormInst_Asunto.value) || "";
    var cuerpo =
      (Textarea_FormInst_Desc && Textarea_FormInst_Desc.value) || "";
    /* INTEGRACIÓN: sustituir mailto por API del instituto */
    var mail = "soporte@instituto.edu";
    window.location.href =
      "mailto:" +
      mail +
      "?subject=" +
      encodeURIComponent(asunto) +
      "&body=" +
      encodeURIComponent(cuerpo);
    overlayOcultar(Overlay_FormularioInstitucional);
  });
}

if (Btn_Cerrar_TextoInstitucional) {
  Btn_Cerrar_TextoInstitucional.addEventListener("click", function () {
    overlayOcultar(Overlay_TextoInstitucional);
  });
}
if (Btn_Cerrar_PerfilUsuario) {
  Btn_Cerrar_PerfilUsuario.addEventListener("click", function () {
    overlayOcultar(Overlay_PerfilUsuario);
  });
}
if (Btn_Cerrar_ListaRecursos) {
  Btn_Cerrar_ListaRecursos.addEventListener("click", function () {
    overlayOcultar(Overlay_ListaRecursos);
  });
}
if (Btn_Cerrar_MakerRepos) {
  Btn_Cerrar_MakerRepos.addEventListener("click", function () {
    overlayOcultar(Overlay_MakerRepos);
  });
}

function overlayCerrarSiFondoClick(ev, overlay) {
  if (ev.target === overlay) overlayOcultar(overlay);
}

[
  Overlay_LoginLocal_Celular,
  Overlay_LoginLocal_PC,
  Overlay_FormularioInstitucional,
  Overlay_TextoInstitucional,
  Overlay_PerfilUsuario,
  Overlay_ListaRecursos,
  Overlay_MakerRepos,
].forEach(function (ov) {
  if (ov)
    ov.addEventListener("click", function (e) {
      overlayCerrarSiFondoClick(e, ov);
    });
});

function abrirOverlayRecursoDesdeTarjeta(btn) {
  if (!btn || !Overlay_ListaRecursos_Items || !Overlay_ListaRecursos_Titulo)
    return;
  var tituloCont = btn.getAttribute("data-contenedor-titulo") || "Recurso";
  var tituloRec = btn.getAttribute("data-recurso-titulo") || "";
  var url = btn.getAttribute("data-recurso-url") || "#";
  Overlay_ListaRecursos_Titulo.textContent = tituloCont;
  Overlay_ListaRecursos_Items.innerHTML = "";
  var fila = document.createElement("div");
  fila.className = "Overlay_FilaRecurso";
  var t = document.createElement("span");
  t.className = "Overlay_FilaRecurso_Titulo";
  t.textContent = tituloRec;
  var b = document.createElement("button");
  b.type = "button";
  b.className = "Boton_Primario";
  b.textContent = "Abrir";
  b.addEventListener("click", function () {
    window.location.href = url;
  });
  fila.appendChild(t);
  fila.appendChild(b);
  Overlay_ListaRecursos_Items.appendChild(fila);
  overlayMostrar(Overlay_ListaRecursos);
}

if (Pantalla_PanelCentral) {
  Pantalla_PanelCentral.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".Tarjeta_RecursoCarril");
    if (btn) abrirOverlayRecursoDesdeTarjeta(btn);
  });
}

if (Btn_Maker_Abrir) {
  Btn_Maker_Abrir.addEventListener("click", function () {
    overlayMostrar(Overlay_MakerRepos);
  });
}

Boton_Iniciar.addEventListener("click", intentarEntrarDesdeEspera);

function cerrarPantallasSecundarias() {
  Pantalla_Busqueda.classList.remove("Contenedor_BusquedaRepositorio_Activo");
  Pantalla_Vista.classList.remove("Contenedor_VistaRepositorio_Activo");
  Pantalla_Creacion.classList.remove("Contenedor_CreacionRepositorio_Activo");
  Pantalla_Previsualizacion.classList.remove(
    "Contenedor_PrevisualizacionRepositorio_Activo",
  );
  if (Busqueda_Cargando) Busqueda_Cargando.hidden = true;
  if (Busqueda_NoEncontrado) Busqueda_NoEncontrado.hidden = true;
  if (Busqueda_ResultadoOK) Busqueda_ResultadoOK.hidden = true;
  sincronizarCapasPanel();
}

function irAPanelCentral() {
  cerrarPantallasSecundarias();
  Pantalla_PanelCentral.classList.add("Contenedor_PanelCentral_Activo");
  sincronizarCapasPanel();
}

function Progreso_Ejecutar(pasos, alTerminar) {
  if (!Componente_Progreso || !Progreso_Relleno || !Progreso_TextoPaso) {
    alTerminar();
    return;
  }
  Componente_Progreso.hidden = false;
  Progreso_Relleno.style.width = "0%";
  var i = 0;
  function paso() {
    if (i >= pasos.length) {
      Componente_Progreso.hidden = true;
      Progreso_Relleno.style.width = "0%";
      alTerminar();
      return;
    }
    Progreso_TextoPaso.textContent = pasos[i];
    Progreso_Relleno.style.width = ((i + 1) / pasos.length) * 100 + "%";
    i++;
    setTimeout(paso, 800);
  }
  paso();
}

function generarCodigoPublicacion() {
  return (
    "ZL-" +
    Math.random().toString(36).slice(2, 8).toUpperCase() +
    "-" +
    Math.random().toString(36).slice(2, 6).toUpperCase()
  );
}

if (Btn_Abrir_Busqueda) {
  Btn_Abrir_Busqueda.addEventListener("click", function () {
    Pantalla_Busqueda.classList.add("Contenedor_BusquedaRepositorio_Activo");
    sincronizarCapasPanel();
    if (Input_CodigoRepositorio) Input_CodigoRepositorio.focus();
  });
}

if (Btn_Busqueda_Volver) {
  Btn_Busqueda_Volver.addEventListener("click", function () {
    Pantalla_Busqueda.classList.remove("Contenedor_BusquedaRepositorio_Activo");
    if (Busqueda_Cargando) Busqueda_Cargando.hidden = true;
    if (Busqueda_NoEncontrado) Busqueda_NoEncontrado.hidden = true;
    if (Busqueda_ResultadoOK) Busqueda_ResultadoOK.hidden = true;
    sincronizarCapasPanel();
  });
}

function resetBusquedaUI() {
  if (Busqueda_NoEncontrado) Busqueda_NoEncontrado.hidden = true;
  if (Busqueda_ResultadoOK) Busqueda_ResultadoOK.hidden = true;
}

if (Btn_BuscarRepositorio) {
  Btn_BuscarRepositorio.addEventListener("click", function () {
    var cod = (Input_CodigoRepositorio && Input_CodigoRepositorio.value) || "";
    cod = cod.trim().toUpperCase();
    resetBusquedaUI();
    if (Busqueda_Cargando) Busqueda_Cargando.hidden = false;
    setTimeout(function () {
      if (Busqueda_Cargando) Busqueda_Cargando.hidden = true;
      if (cod === CODIGO_DEMO) {
        if (Preview_Nombre) Preview_Nombre.textContent = Repo_Demo_Busqueda.nombre;
        if (Preview_Autor) Preview_Autor.textContent = Repo_Demo_Busqueda.autor;
        if (Preview_Desc) Preview_Desc.textContent = Repo_Demo_Busqueda.desc;
        if (Busqueda_ResultadoOK) Busqueda_ResultadoOK.hidden = false;
      } else {
        if (Busqueda_NoEncontrado) Busqueda_NoEncontrado.hidden = false;
      }
    }, 1400);
  });
}

if (Btn_Abrir_Repositorio_Busqueda) {
  Btn_Abrir_Repositorio_Busqueda.addEventListener("click", function () {
    repositorioAbierto = {
      nombre: Repo_Demo_Busqueda.nombre,
      autor: Repo_Demo_Busqueda.autor,
    };
    if (Vista_NombreRepo) Vista_NombreRepo.textContent = repositorioAbierto.nombre;
    if (Vista_AutorRepo_Texto) Vista_AutorRepo_Texto.textContent = repositorioAbierto.autor;
    Pantalla_Busqueda.classList.remove("Contenedor_BusquedaRepositorio_Activo");
    Pantalla_Vista.classList.add("Contenedor_VistaRepositorio_Activo");
    sincronizarCapasPanel();
    if (MiniChat_Panel) MiniChat_Panel.hidden = true;
    if (MiniChat_Toggle) MiniChat_Toggle.setAttribute("aria-expanded", "false");
    if (MiniChat_Mensajes) MiniChat_Mensajes.innerHTML = "";
  });
}

if (Btn_Vista_Volver) {
  Btn_Vista_Volver.addEventListener("click", function () {
    Pantalla_Vista.classList.remove("Contenedor_VistaRepositorio_Activo");
    sincronizarCapasPanel();
  });
}

function MiniChat_AgregarBurbuja(texto, esAlumno) {
  if (!MiniChat_Mensajes) return;
  var d = document.createElement("div");
  d.className =
    "MiniChat_Burbuja " +
    (esAlumno ? "MiniChat_Burbuja_Alumno" : "MiniChat_Burbuja_IA");
  d.textContent = texto;
  MiniChat_Mensajes.appendChild(d);
  MiniChat_Mensajes.scrollTop = MiniChat_Mensajes.scrollHeight;
}

if (MiniChat_Toggle && MiniChat_Panel) {
  MiniChat_Toggle.addEventListener("click", function () {
    var abierto = MiniChat_Toggle.getAttribute("aria-expanded") === "true";
    MiniChat_Panel.hidden = abierto;
    MiniChat_Toggle.setAttribute("aria-expanded", abierto ? "false" : "true");
  });
}

function MiniChat_EnviarMensaje() {
  var t = (MiniChat_Input && MiniChat_Input.value.trim()) || "";
  if (!t) return;
  MiniChat_AgregarBurbuja(t, true);
  if (MiniChat_Input) MiniChat_Input.value = "";
  if (typeof ProcesosIA !== "undefined" && ProcesosIA.simularRespuestaChat) {
    ProcesosIA.simularRespuestaChat(t, {
      nombreRepo: repositorioAbierto.nombre,
    }).then(function (r) {
      MiniChat_AgregarBurbuja(r.texto, false);
    });
  }
}

if (MiniChat_Enviar) MiniChat_Enviar.addEventListener("click", MiniChat_EnviarMensaje);
if (MiniChat_Input) {
  MiniChat_Input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") MiniChat_EnviarMensaje();
  });
}

if (Btn_Creacion_Volver) {
  Btn_Creacion_Volver.addEventListener("click", function () {
    Pantalla_Creacion.classList.remove("Contenedor_CreacionRepositorio_Activo");
    sincronizarCapasPanel();
  });
}

function Creacion_ActivarModoManual() {
  if (Btn_Modo_Manual) {
    Btn_Modo_Manual.classList.add("activo");
    Btn_Modo_Manual.setAttribute("aria-selected", "true");
  }
  if (Btn_Modo_IA) {
    Btn_Modo_IA.classList.remove("activo");
    Btn_Modo_IA.setAttribute("aria-selected", "false");
  }
  if (Creacion_Manual) Creacion_Manual.hidden = false;
  if (Creacion_IA) Creacion_IA.hidden = true;
}

function Creacion_ActivarModoIA() {
  if (Btn_Modo_IA) {
    Btn_Modo_IA.classList.add("activo");
    Btn_Modo_IA.setAttribute("aria-selected", "true");
  }
  if (Btn_Modo_Manual) {
    Btn_Modo_Manual.classList.remove("activo");
    Btn_Modo_Manual.setAttribute("aria-selected", "false");
  }
  if (Creacion_IA) Creacion_IA.hidden = false;
  if (Creacion_Manual) Creacion_Manual.hidden = true;
}

if (Btn_Modo_Manual) Btn_Modo_Manual.addEventListener("click", Creacion_ActivarModoManual);
if (Btn_Modo_IA) Btn_Modo_IA.addEventListener("click", Creacion_ActivarModoIA);

function abrirPrevisualizacion() {
  Pantalla_Creacion.classList.remove("Contenedor_CreacionRepositorio_Activo");
  var texto =
    borradorCreacion.nombre +
    "\n\n" +
    borradorCreacion.desc;
  if (Prev_TextoResumen) Prev_TextoResumen.textContent = texto || "—";
  if (Prev_BloqueCodigo) Prev_BloqueCodigo.hidden = true;
  Pantalla_Previsualizacion.classList.add(
    "Contenedor_PrevisualizacionRepositorio_Activo",
  );
  sincronizarCapasPanel();
}

if (Btn_Manual_Prevista) {
  Btn_Manual_Prevista.addEventListener("click", function () {
    borradorCreacion = {
      nombre: (Input_Manual_Nombre && Input_Manual_Nombre.value) || "Sin título",
      desc: (Input_Manual_Desc && Input_Manual_Desc.value) || "",
      origen: "manual",
    };
    abrirPrevisualizacion();
  });
}

if (Btn_Manual_Publicar) {
  Btn_Manual_Publicar.addEventListener("click", function () {
    borradorCreacion = {
      nombre: (Input_Manual_Nombre && Input_Manual_Nombre.value) || "Sin título",
      desc: (Input_Manual_Desc && Input_Manual_Desc.value) || "",
      origen: "manual",
    };
    abrirPrevisualizacion();
  });
}

if (Btn_IA_Generar) {
  Btn_IA_Generar.addEventListener("click", function () {
    if (Creacion_CargandoIA) Creacion_CargandoIA.hidden = false;
    if (Creacion_ResultadoIA) Creacion_ResultadoIA.hidden = true;
    var datos = {
      tema: (Input_IA_Tema && Input_IA_Tema.value) || "",
      nivel: (Select_IA_Nivel && Select_IA_Nivel.value) || "",
      tipo: (Select_IA_Tipo && Select_IA_Tipo.value) || "",
      notas: (Input_IA_Notas && Input_IA_Notas.value) || "",
    };
    setTimeout(function () {
      if (typeof ProcesosIA === "undefined" || !ProcesosIA.simularGeneracionRepositorio) {
        if (Creacion_CargandoIA) Creacion_CargandoIA.hidden = true;
        return;
      }
      ProcesosIA.simularGeneracionRepositorio(datos).then(function (r) {
        if (Creacion_ResultadoIA_Texto)
          Creacion_ResultadoIA_Texto.textContent = r.resumenTexto;
        if (Creacion_ResultadoIA) Creacion_ResultadoIA.hidden = false;
        if (Creacion_CargandoIA) Creacion_CargandoIA.hidden = true;
      });
    }, 1200);
  });
}

if (Btn_IA_Regenerar) {
  Btn_IA_Regenerar.addEventListener("click", function () {
    if (Creacion_ResultadoIA) Creacion_ResultadoIA.hidden = true;
    if (Btn_IA_Generar) Btn_IA_Generar.click();
  });
}

if (Btn_IA_AceptarPublicar) {
  Btn_IA_AceptarPublicar.addEventListener("click", function () {
    var tema = (Input_IA_Tema && Input_IA_Tema.value) || "Repositorio IA";
    var cuerpo =
      (Creacion_ResultadoIA_Texto && Creacion_ResultadoIA_Texto.textContent) || "";
    borradorCreacion = {
      nombre: tema,
      desc: cuerpo,
      origen: "ia",
    };
    abrirPrevisualizacion();
  });
}

if (Btn_Prev_Volver) {
  Btn_Prev_Volver.addEventListener("click", function () {
    Pantalla_Previsualizacion.classList.remove(
      "Contenedor_PrevisualizacionRepositorio_Activo",
    );
    Pantalla_Creacion.classList.add("Contenedor_CreacionRepositorio_Activo");
    if (borradorCreacion.origen === "ia") Creacion_ActivarModoIA();
    else Creacion_ActivarModoManual();
    sincronizarCapasPanel();
  });
}

if (Btn_Prev_Confirmar) {
  Btn_Prev_Confirmar.addEventListener("click", function () {
    Progreso_Ejecutar(
      ["Validando paquete del repositorio…", "Subiendo al instituto…", "Publicación lista"],
      function () {
        if (Texto_CodigoPublicado)
          Texto_CodigoPublicado.textContent = generarCodigoPublicacion();
        if (Prev_BloqueCodigo) Prev_BloqueCodigo.hidden = false;
        if (Prev_AreaAlumno) Prev_AreaAlumno.hidden = true;
        if (Btn_Prev_Confirmar) Btn_Prev_Confirmar.hidden = true;
        if (Btn_Prev_Volver) Btn_Prev_Volver.hidden = true;
      },
    );
  });
}

if (Btn_Prev_ListoPanel) {
  Btn_Prev_ListoPanel.addEventListener("click", function () {
    if (Prev_AreaAlumno) Prev_AreaAlumno.hidden = false;
    if (Btn_Prev_Confirmar) Btn_Prev_Confirmar.hidden = false;
    if (Btn_Prev_Volver) Btn_Prev_Volver.hidden = false;
    if (Prev_BloqueCodigo) Prev_BloqueCodigo.hidden = true;
    Pantalla_Previsualizacion.classList.remove(
      "Contenedor_PrevisualizacionRepositorio_Activo",
    );
    irAPanelCentral();
  });
}
