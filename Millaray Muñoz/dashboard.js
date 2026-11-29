
// Diseño del dashboard


function textoNivel(n) {

  if (n === 1) {
    return "alto";
  }

  if (n === 0.5) {
    return "moderado";
  }

  return "bajo";
}


// Colores del indicador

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


// Funciones de dibujo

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


// Cabecera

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


// Indicador principal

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


// Estado visual de cada fuente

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


// Tarjeta de clima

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


// Tarjeta de calidad del aire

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


// Pie de página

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
