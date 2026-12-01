
// Fuente de calidad del aire y calibración

/*let usarAireSimulado = false;

let direccionAire =
  "https://air-quality-api.open-meteo.com/v1/air-quality" +
  "?latitude=-33.45&longitude=-70.66" +
  "&current=us_aqi,pm2_5&timezone=GMT";

let minutosAire = 60;
let limiteAire = 120 * 60;

let aqiModerado = 50;
let aqiAlto = 100;

let escenarioAire = 0;
let fallaAire = false;
let viejoAire = false;

let aire = null;
let estadoAire = "sin datos";


// Lectura de los datos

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


// Calibración de calidad del aire

function nivelAire(a) {

  if (a > aqiAlto) {
    return 1;
  }

  if (a > aqiModerado) {
    return 0.5;
  }

  return 0;
} */
