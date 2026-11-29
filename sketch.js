
// ENTRENA SMART - Examen de Innovación Tecnológica
// Para: persona que entrena al aire libre en Santiago (nombre pendiente).
// Decisión: mantener, adaptar o trasladar el entrenamiento al interior.
// Fuentes: Open-Meteo clima y calidad del aire (datos de modelos).
// Umbrales provisorios, pendientes de calibración y validación.


// Configuración inicial

function setup() {

  createCanvas(960, 660);

  cargarFuente("clima", direccionClima, minutosClima);

  cargarFuente("aire", direccionAire, minutosAire);
}


// Funcionamiento principal

function draw() {

  background(15, 24, 35);

  clima = leerClima();
  aire = leerAire();

  estadoClima = estadoFuente(
    "clima", clima, usarClimaSimulado,
    viejoClima, limiteClima
  );

  estadoAire = estadoFuente(
    "aire", aire, usarAireSimulado,
    viejoAire, limiteAire
  );

  puntaje = calcularIndicador();

  dibujarCabecera();
  dibujarIndicador();
  dibujarClima();
  dibujarAire();
  dibujarPie();
}


// Controles de prueba

function keyPressed() {

  // Simulación del clima

  if (key === "1" || key === "2" || key === "3") {
    usarClimaSimulado = true;
  }

  if (key === "1") escenarioClima = 0;
  if (key === "2") escenarioClima = 1;
  if (key === "3") escenarioClima = 2;


  // Simulación del aire

  if (key === "4" || key === "5" || key === "6") {
    usarAireSimulado = true;
  }

  if (key === "4") escenarioAire = 0;
  if (key === "5") escenarioAire = 1;
  if (key === "6") escenarioAire = 2;


  // Fallas de las fuentes

  if (key === "f" || key === "F") {
    fallaClima = !fallaClima;
  }

  if (key === "g" || key === "G") {
    fallaAire = !fallaAire;
  }


  // Datos antiguos

  if (key === "v" || key === "V") {
    viejoClima = !viejoClima;
  }

  if (key === "b" || key === "B") {
    viejoAire = !viejoAire;
  }


  // Regresar a los datos reales

  if (key === "r" || key === "R") {

    usarClimaSimulado = false;
    usarAireSimulado = false;

    fallaClima = false;
    fallaAire = false;

    viejoClima = false;
    viejoAire = false;
  }
}
