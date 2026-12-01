# Bitácora del equipo — Unidad 2

Una entrada por clase, llenada al cierre — tres minutos bastan. No hace falta prosa: basta
que cualquiera del equipo pueda leerla el domingo y recordar por qué se decidió cada cosa.

La columna que más pesa en el informe final es **"Qué se descartó y por qué"**. Una idea
descartada con una razón concreta vale más que una entrega prolija sin registro de nada.

| Clase | Fecha | Qué hicimos | Qué se descartó y por qué | Quién |
|---|---|---|---|---|
| 1 — El enjambre | | | | |
| 2 — La variación | | | | |
| 3 — El movimiento y sus límites | | | | |
| 4 — El taller del equipo | | | | |
| 5 — Las responsabilidades | | | | |
| 6 — La vecindad | | | | |
| 7 — La emergencia | | | | |
| 8 — Prueba y cierre | | | | |

## Decisiones del equipo, para no perderlas

Anota acá las decisiones que el equipo va tomando y **por qué**, apenas las tomen — son lo
primero que el informe va a pedir justificar, y el domingo antes de entregar ya nadie se
acuerda de la razón.

- **Qué hace nuestro enjambre** (una frase, decidida en la Clase 4):
- **Regla de borde elegida** y por qué esa y no otra (Clase 3):
- **Parámetros de la regla de vecindad** y por qué esos valores (Clase 6 en adelante):
- **Otras decisiones** que valga la pena recordar:

# Bitácora - Entrena Smart

## Integrantes

- Vicente Castellón
- Fabián Miranda
- Fernanda Castro
- Millaray Muñoz

## 29/11/2026 - Desarrollo del proyecto

### Elección del tema

Decidimos hacer un dashboard enfocado en las personas que realizan deporte al aire libre en Santiago. La idea es que puedan revisar las condiciones antes de salir a entrenar y decidir si mantienen su entrenamiento, lo adaptan o entrenan bajo techo.

### Búsqueda de las fuentes

Elegimos trabajar con dos API de Open-Meteo, una de clima y otra de calidad del aire. Probamos ambas en el navegador para ver qué datos nos entregaban.

En un principio podíamos utilizar más variables, pero preferimos quedarnos con la temperatura, la sensación térmica, el AQI y el PM2.5 para no llenar la pantalla de información innecesaria.

### Creación del indicador

Como la temperatura y la calidad del aire tienen distintas unidades de medida, decidimos convertir sus valores a una misma escala.

Utilizamos tres niveles:

- 0: bajo.
- 0.5: moderado.
- 1: alto.

Después sumamos ambos niveles y utilizamos la función `map()` para obtener un puntaje de 0 a 100.

Por el momento decidimos darle la misma importancia a las dos fuentes.

### Diseño del dashboard

El primer diseño tenía un fondo claro, pero después lo cambiamos por uno oscuro con colores verdes, amarillos y rojos, ya que nos pareció más acorde con la temática deportiva.

Dejamos el puntaje como elemento principal y debajo pusimos los datos de cada fuente para que se puedan revisar fácilmente.

### Simulaciones y fallas

Agregamos distintas teclas para poder cambiar los datos sin depender de las condiciones ambientales del momento.

También incorporamos la posibilidad de simular que una fuente deja de funcionar o que sus datos son antiguos.

Decidimos que, cuando esto ocurra, no se muestre ningún puntaje, ya que no tendría sentido dar una recomendación si falta información.

### División del trabajo

Separamos el código en cuatro partes:

- Fabián: clima.
- Fernanda: calidad del aire.
- Millaray: diseño del dashboard.
- Vicente: indicador y recomendación.

Todos los archivos se conectan mediante el HTML principal.

### Uso de IA

Utilizamos ChatGPT para apoyarnos con la programación, simplificar el código, resolver dudas y ordenar la documentación del proyecto.

### Próximos pasos

- Realizar y registrar las entrevistas.
- Revisar si los rangos que elegimos son adecuados.
- Terminar de comprobar el funcionamiento de los archivos separados.
- Registrar los aportes individuales.
- Preparar el informe y la presentación.


## 30/11/2026 - Corrección después de la presentación

Después de la presentación, el profesor nos indicó
que debíamos reorganizar las carpetas del proyecto.

Creamos una carpeta llamada examen e integramos todo
el código en un solo sketch.js, separando mediante
comentarios la parte correspondiente a cada integrante.

Mantuvimos el funcionamiento original del dashboard
y el archivo fuentes.js entregado por el profesor.

Ademas, agregar que el contenido de los trabajos anteriores para el certamen uno, dos y tres que habia en la carpeta de cada integrante, fueron eliminados, ya que, como grupo al entender mal el estructuramiento de carpetas, eliminamos el trabajo que habia y pusimos el que ahora esta comentado. Porfavor tener eso en cuenta al momento de corregir nuestro examen, muchas gracias.