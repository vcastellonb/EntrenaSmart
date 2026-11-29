
// ENTRENA SMART - Examen de Innovación Tecnológica
// Para: persona que entrena al aire libre en Santiago (nombre pendiente).
// Decisión: mantener, adaptar o trasladar el entrenamiento al interior.
// Fuentes: Open-Meteo clima y calidad del aire (datos de modelos).
// Umbrales provisorios, pendientes de calibración y validación.

// 1. CONFIGURACIÓN

let usarClimaSimulado = false;
let usarAireSimulado = false;

let direccionClima =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=-33.45&longitude=-70.66" +
  "&current=temperature_2m,apparent_temperature&timezone=GMT";

let direccionAire =
  "https://air-quality-api.open-meteo.com/v1/air-quality" +
  "?latitude=-33.45&longitude=-70.66" +
  "&current=us_aqi,pm2_5&timezone=GMT";

let minutosClima = 15;
let minutosAire = 60;

let limiteClima = 30 * 60;
let limiteAire = 120 * 60;

let frioComodo = 10;
let calorComodo = 25;
let frioExtremo = 5;
let calorExtremo = 30;

let aqiModerado = 50;
let aqiAlto = 100;


// 2. ESTADO

let escenarioClima = 0;
let escenarioAire = 0;

let fallaClima = false;
let fallaAire = false;

let viejoClima = false;
let viejoAire = false;

let clima = null;
let aire = null;

let estadoClima = "sin datos";
let estadoAire = "sin datos";

let puntaje = null;


// 3. INICIO Y FUNCIONAMIENTO

function setup() {
  createCanvas(960, 660);

  cargarFuente("clima", direccionClima, minutosClima);
  cargarFuente("aire", direccionAire, minutosAire);
}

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


// 4. FUENTE DE CLIMA

function leerClima() {

  if (fallaClima) return null;

  if (usarClimaSimulado) {
    let valores = [20, 28, 33];
    let t = valores[escenarioClima];

    return {
      temperatura: t,
      sensacion: t,
      nivel: nivelClima(t),
      hora: "simulado"
    };
  }

  let d = datosDe("clima");

  if (d === null) return null;

  if (d.current === null || d.current === undefined) {
    return null;
  }

  let t = d.current.temperature_2m;
  let s = d.current.apparent_temperature;

  if (t === null || t === undefined ||
      s === null || s === undefined) {
    return null;
  }

  if (!(t >= -100 && t <= 100 &&
        s >= -100 && s <= 100)) {
    return null;
  }

  return {
    temperatura: t,
    sensacion: s,
    nivel: nivelClima(s),
    hora: d.current.time
  };
}


// CALIBRACIÓN DEL CLIMA

function nivelClima(t) {

  if (t < frioExtremo || t > calorExtremo) {
    return 1;
  }

  if (t < frioComodo || t > calorComodo) {
    return 0.5;
  }

  return 0;
}


// 5. FUENTE DE AIRE

function leerAire() {

  if (fallaAire) return null;

  if (usarAireSimulado) {

    let valores = [35, 75, 130];
    let particulas = [6, 18, 45];

    let a = valores[escenarioAire];

    return {
      aqi: a,
      pm: particulas[escenarioAire],
      nivel: nivelAire(a),
      hora: "simulado"
    };
  }

  let d = datosDe("aire");

  if (d === null) return null;

  if (d.current === null || d.current === undefined) {
    return null;
  }

  let a = d.current.us_aqi;
  let p = d.current.pm2_5;

  if (a === null || a === undefined ||
      p === null || p === undefined) {
    return null;
  }

  if (!(a >= 0 && a < Infinity &&
        p >= 0 && p < Infinity)) {
    return null;
  }

  return {
    aqi: a,
    pm: p,
    nivel: nivelAire(a),
    hora: d.current.time
  };
}


// CALIBRACIÓN DEL AIRE

function nivelAire(a) {

  if (a > aqiAlto) {
    return 1;
  }

  if (a > aqiModerado) {
    return 0.5;
  }

  return 0;
}


// 6. ESTADO DE LAS FUENTES

function estadoFuente(nombre, dato, simulada, vieja, limite) {

  if (dato === null) {
    return "sin datos";
  }

  if (vieja) {
    return "dato viejo";
  }

  if (simulada) {
    return "al día";
  }

  let segundos = segundosSinDatos(nombre);

  if (segundos === Infinity) {
    return "sin datos";
  }

  if (segundos > limite) {
    return "dato viejo";
  }

  return "al día";
}


// 7. INDICADOR Y RECOMENDACIÓN

function calcularIndicador() {

  if (estadoClima !== "al día" ||
      estadoAire !== "al día") {
    return null;
  }

  let suma = clima.nivel + aire.nivel;

  let resultado = map(suma, 0, 2, 100, 0);

  return constrain(resultado, 0, 100);
}


function recomendar() {

  if (puntaje === null) {
    return "Sin información suficiente";
  }

  if (puntaje <= 50) {
    return "Considerar entrenar bajo techo";
  }

  if (puntaje < 100) {
    return "Adaptar el entrenamiento";
  }

  return "Mantener el plan previsto";
}


function textoNivel(n) {

  if (n === 1) {
    return "alto";
  }

  if (n === 0.5) {
    return "moderado";
  }

  return "bajo";
}


function colorIndicador() {

  if (puntaje === null) {
    return color(170, 185, 200);
  }

  if (puntaje <= 50) {
    return color(255, 122, 128);
  }

  if (puntaje < 100) {
    return color(255, 200, 100);
  }

  return color(104, 225, 162);
}


// 8. DISEÑO DE LA PANTALLA

function panel(x, y, ancho, alto) {
  noStroke();
  fill(26, 39, 54);
  rect(x, y, ancho, alto);
}


function escribir(mensaje, x, y, tam, tinta) {
  noStroke();
  fill(tinta);
  textSize(tam);
  text(mensaje, x, y);
}


// CABECERA

function dibujarCabecera() {

  escribir("ENTRENA SMART",
    30, 45, 32, color(104, 225, 162));

  escribir("Santiago, Chile | Decide antes de salir",
    30, 70, 16, color(210));

  let modo = "DATOS DE MODELOS";

  if (usarClimaSimulado || usarAireSimulado) {
    modo = "MODO SIMULACIÓN";
  }

  if (fallaClima || fallaAire ||
      viejoClima || viejoAire) {
    modo = modo + " | FALLA";
  }

  escribir(modo,
    620, 43, 14, color(255, 200, 100));
}


// INDICADOR PRINCIPAL

function dibujarIndicador() {

  panel(30, 90, 900, 240);

  let tinta = colorIndicador();

  escribir("PUNTAJE DE CONDICIONES",
    50, 120, 15, color(210));

  let resultado = "-- / 100";

  if (puntaje !== null) {
    resultado = puntaje + " / 100";
  }

  escribir(resultado,
    50, 180, 50, tinta);

  escribir(recomendar(),
    50, 220, 26, tinta);

  // Fondo de la barra

  fill(54, 70, 87);
  rect(50, 240, 860, 14);

  // Barra proporcional al puntaje

  if (puntaje !== null) {

    fill(tinta);

    rect(50, 240,
      map(puntaje, 0, 100, 0, 860), 14);

    escribir(
      "Ajuste: clima " + textoNivel(clima.nivel) +
      " | aire " + textoNivel(aire.nivel),
      50, 278, 15, color(220)
    );

  } else {

    escribir(
      "Falta información vigente de al menos una fuente.",
      50, 278, 15, color(220)
    );
  }

  // Leyenda

  escribir("0-50: Bajo techo",
    50, 310, 15, color(255, 122, 128));

  escribir("75: Adaptar",
    365, 310, 15, color(255, 200, 100));

  escribir("100: Mantener",
    690, 310, 15, color(104, 225, 162));
}


// ESTADO VISUAL DE CADA FUENTE

function dibujarEstado(estado, simulada, x, y) {

  let tinta = color(104, 225, 162);

  if (estado === "dato viejo") {
    tinta = color(255, 200, 100);
  }

  if (estado === "sin datos") {
    tinta = color(255, 122, 128);
  }

  if (simulada) {
    estado = estado + " | SIMULADA";
  }

  escribir(estado, x, y, 15, tinta);
}


// TARJETA DE CLIMA

function dibujarClima() {

  panel(30, 350, 440, 180);

  escribir("CLIMA | Open-Meteo",
    50, 380, 19, color(255));

  dibujarEstado(
    estadoClima, usarClimaSimulado, 50, 405
  );

  if (clima === null) {

    escribir("--",
      50, 450, 34, color(170));

  } else {

    escribir(nf(clima.sensacion, 1, 1) + " °C",
      50, 450, 34, color(255));

    escribir(
      "Sensación térmica | Temp.: " +
      nf(clima.temperatura, 1, 1) + " °C",
      50, 475, 14, color(220)
    );

    escribir(
      "Hora del modelo (UTC): " + clima.hora,
      50, 497, 13, color(190)
    );
  }

  escribir("Consulta cada " + minutosClima + " min",
    50, 517, 13, color(190));
}


// TARJETA DE AIRE

function dibujarAire() {

  panel(490, 350, 440, 180);

  escribir("AIRE | Open-Meteo / CAMS",
    510, 380, 19, color(255));

  dibujarEstado(
    estadoAire, usarAireSimulado, 510, 405
  );

  if (aire === null) {

    escribir("--",
      510, 450, 34, color(170));

  } else {

    escribir(aire.aqi + " US AQI",
      510, 450, 34, color(255));

    escribir(
      "PM2.5: " + nf(aire.pm, 1, 1) + " µg/m³ | estimado",
      510, 475, 14, color(220)
    );

    escribir(
      "Hora del modelo (UTC): " + aire.hora,
      510, 497, 13, color(190)
    );
  }

  escribir("Consulta cada " + minutosAire + " min",
    510, 517, 13, color(190));
}


// PIE DE PÁGINA

function dibujarPie() {

  escribir(
    "Puntaje orientativo: no garantiza seguridad ni evalúa lluvia, UV o viento por separado.",
    30, 555, 14, color(190)
  );

  escribir(
    "Consultar alertas oficiales y necesidades individuales.",
    30, 576, 14, color(190)
  );

  panel(30, 595, 900, 45);

  escribir(
    "1-3 Clima | 4-6 Aire | F/G Sin datos | V/B Dato viejo | R Volver a real",
    50, 623, 15, color(220)
  );
}


// 9. CONTROLES DE PRUEBA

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

