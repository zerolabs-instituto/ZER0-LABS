/* Detección de dispositivo y clases .Estilo_Celular / .Estilo_PC en contenedores. */

var FormatoCelular = false;

const Pantalla_Espera_El = document.getElementById("Pantalla_Espera");
const Pantalla_Cargador_El = document.getElementById("Pantalla_Cargador");
const Pantalla_PanelCentral_El = document.getElementById("Pantalla_PanelCentral");
const Pantalla_Busqueda_El = document.getElementById("Pantalla_BusquedaRepositorio");
const Pantalla_Vista_El = document.getElementById("Pantalla_VistaRepositorio");
const Pantalla_Creacion_El = document.getElementById("Pantalla_CreacionRepositorio");
const Pantalla_Previsualizacion_El = document.getElementById("Pantalla_PrevisualizacionRepositorio");

const Pantallas_Con_Estilo = [
  Pantalla_Espera_El,
  Pantalla_Cargador_El,
  Pantalla_PanelCentral_El,
  Pantalla_Busqueda_El,
  Pantalla_Vista_El,
  Pantalla_Creacion_El,
  Pantalla_Previsualizacion_El,
].filter(Boolean);

function Estilo_Por_Dispositivo() {
  const modo = FormatoCelular ? "Estilo_Celular" : "Estilo_PC";
  const otro = FormatoCelular ? "Estilo_PC" : "Estilo_Celular";
  Pantallas_Con_Estilo.forEach(function (el) {
    el.classList.remove(otro);
    el.classList.add(modo);
  });
}

(function () {
  const ua = navigator.userAgent || "";
  FormatoCelular =
    /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(ua) ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  Estilo_Por_Dispositivo();
})();

/* Carrusel informativo del panel */
const Carrusel_Pista = document.getElementById("Carrusel_Pista");
const Carrusel_Puntos = document.getElementById("Carrusel_Puntos");
let indiceCarrusel = 0;
const totalSlidesCarrusel = Carrusel_Pista ? Carrusel_Pista.children.length : 0;
const msAutoplayCarrusel = 5000;
let intervaloCarrusel = null;

function Carrusel_IrA(i) {
  if (!Carrusel_Pista || !Carrusel_Puntos || totalSlidesCarrusel < 1) return;
  indiceCarrusel =
    ((i % totalSlidesCarrusel) + totalSlidesCarrusel) % totalSlidesCarrusel;
  Carrusel_Pista.style.transform =
    "translateX(-" + indiceCarrusel * 100 + "%)";
  Carrusel_Puntos.querySelectorAll(".Carrusel_Punto").forEach(function (btn, idx) {
    btn.classList.toggle("activo", idx === indiceCarrusel);
  });
}

function Carrusel_Siguiente() {
  Carrusel_IrA(indiceCarrusel + 1);
}

function Carrusel_ReiniciarTimer() {
  if (intervaloCarrusel) clearInterval(intervaloCarrusel);
  intervaloCarrusel = setInterval(Carrusel_Siguiente, msAutoplayCarrusel);
}

if (Carrusel_Pista && Carrusel_Puntos && totalSlidesCarrusel > 0) {
  Carrusel_Puntos.querySelectorAll(".Carrusel_Punto").forEach(function (btn) {
    btn.addEventListener("click", function () {
      Carrusel_IrA(Number(btn.dataset.slide));
      Carrusel_ReiniciarTimer();
    });
  });
  Carrusel_ReiniciarTimer();
}


// 1. Tu lista de frases (puedes agregar todas las que quieras)
const frases = [
    "¡Qué onda, shute! ¿Viniste a estudiar o solo a ver qué estamos haciendo nosotros? Poné atención, vos.",
    "Si te preguntan qué estás tomando, recordá: 'GALLO, LA MEJOR CERVEZA'... aunque vos puro juguito de caja todavía.",
    "No te hagás el 'maje', que ya sabemos que dejaste la tarea para última hora. ¡Dale viaje que el tiempo vuela!",
    "Miralo ve, entrando a la plataforma con cara de que no rompe un plato... pero bien que sos un gran inquieto.",
    "Aquí entre nos: si no sabés la respuesta, no le echés la culpa al internet. ¡Echale ganas, cerote! (con cariño, va).",
    "¿Andás buscando copia o de verdad vas a aprender algo hoy? No seas pura lata y demostrá que sos pilas.",
    "Bienvenido, ¡gran chispudo! A ver si hoy sí te ganás el pase para los paches del jueves, porque andás bien frito.",
    "No andés de 'caquero' presumiendo lo que no sabés; aquí venimos a darle con todo a la química y la biología.",
    "Si sentís que no entendés nada, es porque cargás el sueño del siglo. ¡Despertate, que no estamos en el puerto!",
    "¡Ala gran! ¿Otra vez por aquí? Se ve que te encanta el estudio... o que no tenés nada más que hacer, shute."
];

// 2. Función para elegir y escribir la frase
function generarFraseAleatoria() {
    const elementoP = document.getElementById('frase-dinamicaGT');
    
    // Elegimos una frase al azar de la lista
    const fraseElegida = frases[Math.floor(Math.random() * frases.length)];
    
    // Insertamos la frase en el HTML
    elementoP.textContent = fraseElegida;
}

// 3. Ejecutar cuando la página cargue
window.onload = generarFraseAleatoria;





const misImagenesInicioSecion = [
    '../img/InicairSesionZero-Labs1.jpg',
    '../img/InicairSesionZero-Labs2.jpg',
    '../img/InicairSesionZero-Labs3.jpg',
    '../img/InicairSesionZero-Labs4.jpg',
    '../img/InicairSesionZero-Labs5.jpg'
];

function cambiarFondoAleatorio() {
    const indiceAzar = Math.floor(Math.random() * misImagenesInicioSecion.length);
    const imagenSeleccionada = misImagenesInicioSecion[indiceAzar];
    
    // Si tus imágenes están en una carpeta, recuerda poner la ruta: 'fotos/' + ...
    const rutaImagen = imagenSeleccionada; 

    // Aplicamos el background-image al div
    document.getElementById('miContenedorInicioSesionPC').style.backgroundImage = `url('${rutaImagen}')`;
    document.getElementById('miContenedorInicioSesionCell').style.backgroundImage = `url('${rutaImagen}')`;
}

const misImagenesMisionVision = [
    '../img/misionVisionZero-Labs1.jpg',
    '../img/misionVisionZero-Labs2.jpg',
    '../img/misionVisionZero-Labs3.jpg'
];

function cambiarFondoAleatorioMisionVision(){
    const indiceAzar = Math.floor(Math.random() * misImagenesMisionVision.length);
    const imagenSeleccionada = misImagenesMisionVision[indiceAzar];
    
    // Si tus imágenes están en una carpeta, recuerda poner la ruta: 'fotos/' + ...
    const rutaImagen = imagenSeleccionada; 

    // Aplicamos el background-image al div
    document.getElementById('miContenedorMisionVision').style.backgroundImage = `linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent), url('${rutaImagen}')`;
}

// Ejecutar al cargar
window.onload = cambiarFondoAleatorioMisionVision;
window.onload = cambiarFondoAleatorio;

// 1. Obtenemos el elemento por su ID
const txtFecha = document.getElementById('fecha-actual');

// 2. Creamos la fecha y definimos el formato (Día, Mes, Año)
const hoy = new Date();
const opciones = { day: 'numeric', month: 'long', year: 'numeric' };

// 3. Formateamos a español y convertimos TODO a MAYÚSCULAS
const fechaMayuscula = hoy.toLocaleDateString('es-ES', opciones).toUpperCase();

// 4. Lo insertamos en el HTML
txtFecha.textContent = fechaMayuscula;
