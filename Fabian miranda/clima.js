
// Fuente de clima y calibración

/*let usarClimaSimulado = false;

let direccionClima =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=-33.45&longitude=-70.66" +
  "&current=temperature_2m,apparent_temperature&timezone=GMT";

let minutosClima = 15;
let limiteClima = 30 * 60;

let frioComodo = 10;
let calorComodo = 25;
let frioExtremo = 5;
let calorExtremo = 30;

let escenarioClima = 0;
let fallaClima = false;
let viejoClima = false;

let clima = null;
let estadoClima = "sin datos";


// Lectura de los datos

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


// Calibración de la temperatura

function nivelClima(t) {

  if (t < frioExtremo || t > calorExtremo) {
    return 1;
  }

  if (t < frioComodo || t > calorComodo) {
    return 0.5;
  }

  return 0;
}
*/