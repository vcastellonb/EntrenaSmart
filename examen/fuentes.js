let _fuentes = {};

function cargarFuente(nombre, direccion, minutos) {
  _fuentes[nombre] = { datos: null, momento: null, direccion: direccion };
  _pedirFuente(nombre);
  if (minutos > 0) {
    setInterval(function () {
      _pedirFuente(nombre);
    }, minutos * 60 * 1000);
  }
}

function datosDe(nombre) {
  if (_fuentes[nombre] === undefined) {
    console.warn("fuentes.js: no hay ninguna fuente llamada \"" + nombre + "\". Revisa cargarFuente().");
    return null;
  }
  return _fuentes[nombre].datos;
}

function segundosSinDatos(nombre) {
  let fuente = _fuentes[nombre];
  if (fuente === undefined || fuente.momento === null) {
    return Infinity;
  }
  return (Date.now() - fuente.momento) / 1000;
}

function conectarFlujo(nombre, direccion, mensajeInicial) {
  _fuentes[nombre] = { datos: null, momento: null, direccion: direccion, eventos: [], mensaje: mensajeInicial };
  _abrirFlujo(nombre);
}

function eventosDe(nombre) {
  let fuente = _fuentes[nombre];
  if (fuente === undefined || fuente.eventos === undefined) {
    console.warn("fuentes.js: no hay ningún flujo llamado \"" + nombre + "\". Revisa conectarFlujo().");
    return [];
  }
  return fuente.eventos;
}

function cuantosEventos(nombre, segundos) {
  let eventos = eventosDe(nombre);
  let desde = Date.now() - segundos * 1000;
  let cuenta = 0;
  for (let i = eventos.length - 1; i >= 0; i--) {
    if (eventos[i]._llegada < desde) {
      break;
    }
    cuenta++;
  }
  return cuenta;
}

function _abrirFlujo(nombre) {
  let fuente = _fuentes[nombre];
  let alRecibir = function (texto) {
    let datos;
    try {
      datos = JSON.parse(texto);
    } catch (e) {
      datos = texto;
    }
    fuente.datos = datos;
    fuente.momento = Date.now();
    fuente.eventos.push({ datos: datos, momento: typeof millis === "function" ? millis() : 0, _llegada: Date.now() });
    if (fuente.eventos.length > 1000) {
      fuente.eventos.shift();
    }
  };
  let reconectar = function (motivo) {
    console.warn("fuentes.js: se cortó el flujo \"" + nombre + "\" (" + motivo + "). Reconectando en 5 segundos.");
    setTimeout(function () {
      _abrirFlujo(nombre);
    }, 5000);
  };

  if (fuente.direccion.indexOf("wss://") === 0 || fuente.direccion.indexOf("ws://") === 0) {
    let conexion = new WebSocket(fuente.direccion);
    conexion.onopen = function () {
      if (fuente.mensaje !== undefined) {
        conexion.send(typeof fuente.mensaje === "string" ? fuente.mensaje : JSON.stringify(fuente.mensaje));
      }
    };
    conexion.onmessage = function (m) {
      alRecibir(m.data);
    };
    conexion.onclose = function () {
      reconectar("conexión cerrada");
    };
  } else {
    let conexion = new EventSource(fuente.direccion);
    conexion.onmessage = function (m) {
      alRecibir(m.data);
    };
    conexion.onerror = function () {
      conexion.close();
      reconectar("error en el flujo");
    };
  }
}

function _pedirFuente(nombre) {
  let fuente = _fuentes[nombre];
  let control = new AbortController();
  let espera = setTimeout(function () {
    control.abort();
  }, 20000);

  fetch(fuente.direccion, { signal: control.signal })
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("respuesta " + respuesta.status);
      }
      return respuesta.json();
    })
    .then(function (json) {
      fuente.datos = json;
      fuente.momento = Date.now();
    })
    .catch(function (error) {
      let motivo = error.name === "AbortError" ? "no respondió en 20 segundos" : error.message;
      console.warn("fuentes.js: no llegaron datos de \"" + nombre + "\" (" + motivo + ")");
    })
    .finally(function () {
      clearTimeout(espera);
    });
}
