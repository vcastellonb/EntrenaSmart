
// Estado de fuentes, indicador y recomendación

/*let puntaje = null;


// Estado de las fuentes y calcular indicie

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


// Cruce de las dos fuentes / suma de los ajustes de clima y aire calibrados

function calcularIndicador() {

  if (estadoClima !== "al día" ||
      estadoAire !== "al día") {
    return null;
  }

  let suma = clima.nivel + aire.nivel;

  let resultado = map(suma, 0, 2, 100, 0);

  return constrain(resultado, 0, 100);
}
f

// Recomendación final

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
}*/
