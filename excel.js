// Bloque "Funciones de Excel" (Excel en español: separador de argumentos «;» y coma decimal).
// Dos tipos de preguntas, ambos con nivel fácil y avanzado:
//   1) Banco de preguntas teóricas (básicas, funciones, referencias, formato condicional, tablas dinámicas).
//   2) Preguntas de cálculo con una mini hoja de cálculo generada al azar.

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Fórmula o valor de Excel con estilo de código
const f = (s) => `<code class="xl">${esc(s)}</code>`;
const num = (n) => String(Math.round(n * 100) / 100).replace('.', ',');

// Opciones: la primera es la correcta. Se eliminan duplicados y se barajan.
function makeOptions(correct, wrong) {
  const seen = new Set([correct]);
  const ws = [];
  for (const w of wrong) { if (!seen.has(w)) { seen.add(w); ws.push(w); } if (ws.length === 3) break; }
  const options = shuffle([correct, ...ws]);
  return { options, correctIndex: options.indexOf(correct) };
}

// =====================================================================
// 1) BANCO DE PREGUNTAS TEÓRICAS
// [nivel, tema, enunciado (HTML), correcta, [incorrectas], explicación]
// Los textos con fórmulas usan F`...` para darles formato de código.
// =====================================================================
const F = (strings, ...vals) => strings.reduce((acc, s, i) => acc + s + (i < vals.length ? f(vals[i]) : ''), '');

const BANK = [
  // ---------- Básicas ----------
  ['b', 'Básicas', '¿Con qué símbolo debe empezar una fórmula en Excel?', f('='), [f('#'), f('$'), f('&')], 'Toda fórmula empieza por el signo igual: así Excel sabe que debe calcularla.'],
  ['b', 'Básicas', '¿Cómo se llama la intersección de una fila y una columna?', 'Celda', ['Rango', 'Hoja', 'Libro'], 'Cada celda se identifica por su columna (letra) y su fila (número), por ejemplo B7.'],
  ['b', 'Básicas', F`¿Qué indica la referencia ${'B7'}?`, 'Columna B, fila 7', ['Fila B, columna 7', 'Hoja B, celda 7', 'Las celdas de la B a la 7'], 'En una referencia, primero va la letra de la columna y después el número de la fila.'],
  ['b', 'Básicas', '¿Cómo se llama un archivo de Excel?', 'Libro', ['Hoja', 'Tabla', 'Documento'], 'Un archivo de Excel es un libro, y cada libro puede contener varias hojas.'],
  ['b', 'Básicas', F`¿Qué celdas abarca el rango ${'A1:A10'}?`, 'De A1 a A10 (10 celdas)', ['Solo A1 y A10', 'A1 dividido entre A10', 'De A1 a J1'], 'Los dos puntos indican un rango continuo desde la primera celda hasta la última.'],
  ['b', 'Básicas', '¿Qué operador se usa para multiplicar?', f('*'), [f('x'), f('·'), f('^')], 'En Excel se multiplica con el asterisco: =A1*B1.'],
  ['b', 'Básicas', '¿Qué operador se usa para elevar a una potencia?', f('^'), [f('**'), f('*'), f('¬')], 'El acento circunflejo eleva a una potencia: =2^3 da 8.'],
  ['b', 'Básicas', '¿Qué operador une (concatena) dos textos?', f('&'), [f('+'), f('#'), f('%')], 'El ampersand une textos: =A1&" "&B1.'],
  ['b', 'Básicas', F`¿Qué resultado da la fórmula ${'=2+3*4'}?`, '14', ['20', '24', '9'], 'Excel respeta la prioridad de operadores: primero 3*4 = 12 y después 2 + 12 = 14.'],
  ['b', 'Básicas', F`¿Qué resultado da la fórmula ${'=(2+3)*4'}?`, '20', ['14', '24', '9'], 'Los paréntesis se calculan primero: (2+3) = 5 y 5*4 = 20.'],
  ['b', 'Básicas', '¿Cómo se llama el pequeño cuadrado de la esquina inferior derecha de la celda seleccionada, que sirve para copiar fórmulas o rellenar series?', 'Controlador de relleno', ['Cuadro de nombres', 'Barra de fórmulas', 'Copiar formato'], 'Arrastrando el controlador de relleno se copian fórmulas o se continúan series (1, 2, 3… o enero, febrero…).'],
  ['b', 'Básicas', '¿Dónde se ve y se puede editar el contenido real (por ejemplo, la fórmula) de la celda activa?', 'En la barra de fórmulas', ['En la barra de estado', 'En el cuadro de nombres', 'En la cinta de opciones'], 'La celda muestra el resultado; la barra de fórmulas muestra la fórmula que hay detrás.'],
  ['b', 'Básicas', '¿Qué significa que una celda muestre ########?', 'La columna es demasiado estrecha para mostrar el número', ['Hay una división entre cero', 'La fórmula está mal escrita', 'La celda está protegida'], 'Basta con ensanchar la columna para ver el valor.'],
  ['b', 'Básicas', '¿Cómo alinea Excel por defecto los números en una celda?', 'A la derecha', ['A la izquierda', 'Centrados', 'Justificados'], 'Por defecto los números se alinean a la derecha y los textos a la izquierda.'],
  ['a', 'Básicas', F`¿Qué indica el error ${'#¡DIV/0!'}?`, 'Se está dividiendo entre cero o entre una celda vacía', ['Se usa texto donde se esperaba un número', 'La referencia ya no es válida', 'El nombre de la función está mal escrito'], '#¡VALOR! indica texto donde va un número, #¡REF! una referencia no válida y #¿NOMBRE? una función mal escrita.'],
  ['a', 'Básicas', F`¿Qué indica el error ${'#¿NOMBRE?'}?`, 'Excel no reconoce el nombre de una función o de un rango', ['Se divide entre cero', 'La columna es demasiado estrecha', 'BUSCARV no encuentra el valor'], 'Suele aparecer al escribir mal una función, por ejemplo =SUMAR(A1:A5) en lugar de =SUMA(A1:A5).'],
  ['a', 'Básicas', F`¿Qué indica el error ${'#¡REF!'}?`, 'La fórmula apunta a una celda que ya no existe (por ejemplo, se ha eliminado)', ['Hay texto en una operación numérica', 'Se divide entre cero', 'No se encuentra el valor buscado'], 'Aparece, por ejemplo, al eliminar una fila o columna a la que hacía referencia la fórmula.'],
  ['a', 'Básicas', '¿Qué tecla permite editar directamente el contenido de la celda activa?', 'F2', ['F4', 'F1', 'F9'], 'F2 entra en modo edición de la celda; F4 cambia el tipo de referencia mientras se edita una fórmula.'],

  // ---------- Funciones ----------
  ['b', 'Funciones', '¿Qué función calcula la media aritmética de un rango?', f('PROMEDIO'), [f('MEDIA'), f('MEDIANA'), f('MODA')], 'PROMEDIO suma los valores y divide entre cuántos hay. MEDIANA y MODA son otras medidas distintas.'],
  ['b', 'Funciones', F`¿Qué devuelve ${'=MAX(B2:B20)'}?`, 'El valor más alto del rango', ['El último valor del rango', 'La suma del rango', 'El número de celdas del rango'], 'MAX devuelve el valor máximo; MIN, el mínimo.'],
  ['b', 'Funciones', F`¿Qué devuelve ${'=MIN(B2:B20)'}?`, 'El valor más bajo del rango', ['El primer valor del rango', 'El número de celdas vacías', 'La media del rango'], 'MIN devuelve el valor mínimo del rango.'],
  ['b', 'Funciones', F`¿Qué cuenta la función ${'CONTAR'}?`, 'Las celdas que contienen números', ['Las celdas que no están vacías', 'Las celdas vacías', 'Las celdas que cumplen una condición'], 'CONTAR solo cuenta números (y fechas). Para contar todas las celdas no vacías se usa CONTARA.'],
  ['b', 'Funciones', F`¿Qué cuenta la función ${'CONTARA'}?`, 'Las celdas que no están vacías', ['Solo las celdas con números', 'Solo las celdas con texto', 'Las celdas vacías'], 'CONTARA cuenta cualquier celda con contenido: números, textos, fechas, valores lógicos…'],
  ['b', 'Funciones', F`¿Cuál es la estructura de la función ${'SI'}?`, f('=SI(prueba_lógica;valor_si_verdadero;valor_si_falso)'), [f('=SI(valor_si_verdadero;prueba_lógica;valor_si_falso)'), f('=SI(prueba_lógica;valor_si_falso;valor_si_verdadero)'), f('=SI(rango;criterio;rango_suma)')], 'Primero la condición, después lo que se muestra si se cumple y por último lo que se muestra si no se cumple.'],
  ['b', 'Funciones', F`¿Cuándo devuelve VERDADERO la función ${'Y'}?`, 'Cuando se cumplen todas las condiciones', ['Cuando se cumple al menos una condición', 'Cuando no se cumple ninguna', 'Siempre que haya dos condiciones'], 'Y exige que todas las condiciones sean verdaderas; O se conforma con una.'],
  ['b', 'Funciones', F`¿Cuándo devuelve VERDADERO la función ${'O'}?`, 'Cuando se cumple al menos una condición', ['Solo cuando se cumplen todas', 'Cuando no se cumple ninguna', 'Cuando hay exactamente una condición'], 'O devuelve FALSO únicamente si ninguna condición se cumple.'],
  ['b', 'Funciones', F`¿Para qué sirve ${'SUMAR.SI'}?`, 'Para sumar solo las celdas que cumplen un criterio', ['Para sumar un rango y mostrar un aviso si es negativo', 'Para contar las celdas que cumplen un criterio', 'Para sumar varias hojas a la vez'], 'Por ejemplo, sumar solo las ventas de la zona «Norte».'],
  ['b', 'Funciones', F`¿Qué hace ${'BUSCARV'}?`, 'Busca un valor en la primera columna de una tabla y devuelve un dato de la misma fila', ['Busca un valor en la primera fila y devuelve un dato de la misma columna', 'Ordena una tabla verticalmente', 'Cuenta cuántas veces aparece un valor'], 'La V es de «vertical»: busca hacia abajo en la primera columna del rango.'],
  ['b', 'Funciones', F`¿Qué resultado da ${'=Y(5>3;2>4)'}?`, 'FALSO', ['VERDADERO', '#¡VALOR!', '0'], 'La primera condición se cumple pero la segunda no, y Y exige que se cumplan todas.'],
  ['b', 'Funciones', F`¿Qué resultado da ${'=O(5>3;2>4)'}?`, 'VERDADERO', ['FALSO', '#¡VALOR!', '1'], 'Basta con que se cumpla una condición (5>3) para que O devuelva VERDADERO.'],
  ['a', 'Funciones', F`¿Cuál es la estructura correcta de ${'SUMAR.SI.CONJUNTO'}?`, f('=SUMAR.SI.CONJUNTO(rango_suma;rango_criterios1;criterio1;…)'), [f('=SUMAR.SI.CONJUNTO(rango_criterios1;criterio1;rango_suma)'), f('=SUMAR.SI.CONJUNTO(criterio1;rango_criterios1;rango_suma)'), f('=SUMAR.SI.CONJUNTO(rango_suma;criterio1;rango_criterios1)')], 'Ojo: en SUMAR.SI.CONJUNTO el rango que se suma va el primero; en SUMAR.SI va el último.'],
  ['a', 'Funciones', 'Las zonas están en A2:A50 y las ventas en B2:B50. ¿Qué fórmula suma las ventas de la zona «Norte»?', f('=SUMAR.SI(A2:A50;"Norte";B2:B50)'), [f('=SUMAR.SI(B2:B50;"Norte";A2:A50)'), f('=SUMA(A2:A50;"Norte")'), f('=CONTAR.SI(A2:A50;"Norte")')], 'Primero el rango donde se busca el criterio, después el criterio y por último el rango que se suma.'],
  ['a', 'Funciones', '¿Qué fórmula suma las ventas (B2:B50) mayores de 1.000 €?', f('=SUMAR.SI(B2:B50;">1000")'), [f('=SUMAR.SI(B2:B50;>1000)'), f('=SUMA(B2:B50>1000)'), f('=SI(B2:B50>1000;SUMA)')], 'Los criterios con operadores se escriben entre comillas. Si se omite el rango_suma, se suma el mismo rango del criterio.'],
  ['a', 'Funciones', F`¿Qué significa el último argumento ${'FALSO'} en ${'=BUSCARV(A2;Tabla;3;FALSO)'}?`, 'Que busque una coincidencia exacta', ['Que busque una coincidencia aproximada', 'Que devuelva FALSO si no lo encuentra', 'Que no distinga mayúsculas'], 'Con FALSO (o 0) busca el valor exacto. Con VERDADERO u omitido busca una coincidencia aproximada y la primera columna debe estar ordenada.'],
  ['a', 'Funciones', F`¿Qué devuelve ${'BUSCARV'} con coincidencia exacta si no encuentra el valor buscado?`, f('#N/A'), [f('0'), f('#¡REF!'), 'Una celda vacía'], '#N/A significa «no disponible». Se puede controlar con SI.ERROR.'],
  ['a', 'Funciones', F`En ${'=BUSCARV("P-03";A2:D50;3;FALSO)'}, ¿de qué columna se obtiene el resultado?`, 'De la columna C', ['De la columna D', 'De la columna B', 'De la columna A'], 'El 3 indica la tercera columna del rango A:D, que es la C.'],
  ['a', 'Funciones', F`¿Cuál es una limitación de ${'BUSCARV'}?`, 'Solo busca en la primera columna del rango y no puede devolver datos de columnas situadas a su izquierda', ['Solo funciona con números', 'No admite rangos de más de 100 filas', 'Solo puede devolver datos de la última columna'], 'Por eso la columna de búsqueda debe ser la primera del rango seleccionado.'],
  ['a', 'Funciones', F`¿Cómo trata ${'PROMEDIO'} las celdas vacías y las celdas con texto del rango?`, 'Las ignora: no cuentan ni en la suma ni en el número de valores', ['Las cuenta como ceros', 'Devuelve un error', 'Las cuenta como unos'], 'Las celdas con un 0 sí cuentan; las vacías o con texto no.'],
  ['a', 'Funciones', '¿Qué fórmula muestra «Aprobado» si la nota de A2 es al menos 5 y la asistencia de B2 supera el 80 %, y «Suspenso» en otro caso?', f('=SI(Y(A2>=5;B2>0,8);"Aprobado";"Suspenso")'), [f('=SI(O(A2>=5;B2>0,8);"Aprobado";"Suspenso")'), f('=Y(SI(A2>=5;B2>0,8);"Aprobado";"Suspenso")'), f('=SI(A2>=5;B2>0,8;"Aprobado";"Suspenso")')], 'Para exigir dos condiciones a la vez se mete la función Y como prueba lógica de SI.'],

  // ---------- Referencias absolutas ----------
  ['b', 'Referencias', F`¿Qué tipo de referencia es ${'$A$1'}?`, 'Absoluta: no cambia al copiar la fórmula', ['Relativa: se ajusta al copiar', 'Mixta: solo fija la columna', 'Una referencia a otra hoja'], 'El símbolo $ fija la columna y la fila.'],
  ['b', 'Referencias', F`¿Qué tipo de referencia es ${'A1'}?`, 'Relativa: se ajusta al copiar la fórmula', ['Absoluta: nunca cambia', 'Mixta', 'Circular'], 'Sin símbolos $, la referencia se desplaza al copiar la fórmula a otra celda.'],
  ['b', 'Referencias', '¿Qué tecla alterna entre referencia relativa, absoluta y mixta mientras se edita una fórmula?', 'F4', ['F2', 'F9', 'Ctrl'], 'Cada pulsación de F4 cambia A1 → $A$1 → A$1 → $A1 → A1.'],
  ['b', 'Referencias', 'Los precios están en B2:B20 y el tipo de IVA en E1. ¿Qué fórmula escribirías en C2 para copiarla hacia abajo?', f('=B2*$E$1'), [f('=B2*E1'), f('=$B$2*E1'), f('=$B$2*$E$1')], 'El precio debe cambiar en cada fila (relativa) y el tipo de IVA debe quedarse fijo (absoluta).'],
  ['a', 'Referencias', F`¿Qué queda fijo en la referencia mixta ${'$A1'}?`, 'La columna A', ['La fila 1', 'La columna y la fila', 'Nada'], 'El $ va delante de lo que se fija: en $A1 la columna; en A$1 la fila.'],
  ['a', 'Referencias', F`¿Qué queda fijo en la referencia mixta ${'A$1'}?`, 'La fila 1', ['La columna A', 'La columna y la fila', 'Nada'], 'El $ delante del 1 fija la fila; la columna sí cambia al copiar hacia los lados.'],
  ['a', 'Referencias', F`En C2 hay ${'=B2*C1'} con el tipo de IVA en C1. Al copiarla a C3 da un resultado erróneo. ¿Por qué?`, 'Porque C1 pasa a ser C2: habría que fijarla como $C$1', ['Porque falta el signo =', 'Porque B2 debería ser absoluta', 'Porque no se pueden copiar fórmulas hacia abajo'], 'Las referencias relativas se desplazan al copiar; la celda del tipo de IVA debe ser absoluta.'],
  ['a', 'Referencias', '¿Qué referencia necesitas para hacer una tabla de multiplicar copiando una sola fórmula, con los números en la columna A y en la fila 1?', 'Referencias mixtas, como $A2*B$1', ['Solo referencias relativas, como A2*B1', 'Solo referencias absolutas, como $A$2*$B$1', 'Una referencia circular'], 'Hay que fijar la columna de un factor y la fila del otro para que cada celda multiplique su fila por su columna.'],

  // ---------- Formato condicional ----------
  ['b', 'Formato condicional', '¿Para qué sirve el formato condicional?', 'Para cambiar automáticamente el aspecto de las celdas según su valor', ['Para impedir que se escriban ciertos valores', 'Para proteger las celdas con contraseña', 'Para ordenar los datos de mayor a menor'], 'Por ejemplo, poner en rojo las notas inferiores a 5.'],
  ['b', 'Formato condicional', '¿En qué pestaña de la cinta de opciones está el botón de formato condicional?', 'Inicio', ['Insertar', 'Datos', 'Revisar'], 'Inicio > Estilos > Formato condicional.'],
  ['b', 'Formato condicional', '¿Cuál de estas opciones NO es un tipo de formato condicional?', 'Validación de datos', ['Barras de datos', 'Escalas de color', 'Conjuntos de iconos'], 'La validación de datos (pestaña Datos) limita lo que se puede escribir; no cambia el formato.'],
  ['b', 'Formato condicional', 'Si cambia el valor de una celda con formato condicional, ¿qué pasa con su formato?', 'Se actualiza automáticamente', ['Hay que volver a aplicar la regla', 'Se pierde el formato', 'Solo cambia al guardar el libro'], 'Las reglas se evalúan continuamente.'],
  ['a', 'Formato condicional', '¿Qué opción usarías para resaltar los clientes que aparecen repetidos en una lista?', 'Resaltar reglas de celdas > Valores duplicados', ['Reglas superiores e inferiores > 10 superiores', 'Barras de datos', 'Ordenar y filtrar'], 'La regla de valores duplicados (o únicos) marca los valores que se repiten.'],
  ['a', 'Formato condicional', '¿Qué opción marca automáticamente las 10 ventas más altas de un rango?', 'Reglas superiores e inferiores > 10 superiores', ['Resaltar reglas de celdas > Mayor que 10', 'Escalas de color', 'Filtro > Top 10'], 'Las reglas superiores e inferiores resaltan los N valores (o el N %) más altos o más bajos.'],
  ['a', 'Formato condicional', F`Para colorear toda la fila de un pedido cuando el importe de la columna C supera 1.000 € (aplicado a A2:E50), ¿qué fórmula pondrías en la regla?`, f('=$C2>1000'), [f('=C2>1000'), f('=$C$2>1000'), f('=C$2>1000')], 'El $ delante de C hace que todas las columnas de la fila miren a la columna C; la fila queda relativa para que cada fila use su propio importe.'],
  ['a', 'Formato condicional', '¿Dónde se modifica la prioridad u orden de varias reglas de formato condicional?', 'En Formato condicional > Administrar reglas', ['En Archivo > Opciones', 'En Datos > Ordenar', 'En Revisar > Proteger hoja'], 'Desde Administrar reglas se editan, eliminan y reordenan las reglas.'],

  // ---------- Tablas dinámicas ----------
  ['b', 'Tablas dinámicas', '¿Para qué sirve una tabla dinámica?', 'Para resumir y analizar muchos datos agrupándolos por categorías', ['Para crear un gráfico animado', 'Para grabar una macro', 'Para proteger una tabla con contraseña'], 'Permite, por ejemplo, ver en segundos las ventas por zona y por mes.'],
  ['b', 'Tablas dinámicas', '¿En qué pestaña se inserta una tabla dinámica?', 'Insertar', ['Inicio', 'Datos', 'Vista'], 'Insertar > Tabla dinámica.'],
  ['b', 'Tablas dinámicas', '¿Cuáles son las cuatro áreas de una tabla dinámica?', 'Filtros, Columnas, Filas y Valores', ['Títulos, Datos, Totales y Notas', 'Encabezado, Cuerpo, Pie y Margen', 'Filtros, Gráficos, Fórmulas y Valores'], 'Se arrastran los campos de la lista a cada una de esas áreas.'],
  ['b', 'Tablas dinámicas', 'Al arrastrar un campo numérico (por ejemplo, Importe) al área de Valores, ¿cómo lo resume Excel por defecto?', 'Con la suma', ['Con el promedio', 'Con el máximo', 'Con la cuenta'], 'Los campos numéricos se suman por defecto; los de texto se cuentan.'],
  ['a', 'Tablas dinámicas', 'Si se arrastra un campo de texto (por ejemplo, Cliente) al área de Valores, ¿qué muestra la tabla dinámica?', 'Cuántos registros hay (cuenta)', ['La suma de los textos', 'Un error', 'El primer cliente de la lista'], 'Los campos de texto no se pueden sumar, así que Excel los resume con la cuenta.'],
  ['a', 'Tablas dinámicas', 'Has modificado los datos de origen de una tabla dinámica. ¿Qué tienes que hacer para que se reflejen?', 'Actualizar la tabla dinámica', ['Nada: se actualiza sola al instante', 'Borrarla y crearla de nuevo', 'Guardar y cerrar el libro'], 'Las tablas dinámicas no se recalculan solas: botón derecho > Actualizar (o pestaña Analizar > Actualizar).'],
  ['a', 'Tablas dinámicas', '¿Para qué sirve la segmentación de datos en una tabla dinámica?', 'Para filtrar la tabla de forma visual con botones', ['Para dividir la tabla en varias hojas', 'Para cambiar los colores', 'Para crear campos calculados'], 'La segmentación muestra botones para filtrar con un clic, por ejemplo por zona o por año.'],
  ['a', 'Tablas dinámicas', '¿Cómo ves qué porcentaje del total representa cada zona en una tabla dinámica?', 'Configuración de campo de valor > Mostrar valores como > % del total general', ['Insertando una columna con la fórmula =%', 'Cambiando el formato de celda a porcentaje', 'Con formato condicional'], 'Mostrar valores como permite ver porcentajes, diferencias, totales acumulados…'],
  ['a', 'Tablas dinámicas', 'Tienes ventas diarias en la tabla dinámica y quieres verlas por meses y trimestres. ¿Qué opción usas?', 'Agrupar (sobre el campo de fecha)', ['Segmentación de datos', 'Formato condicional', 'Quitar duplicados'], 'Al agrupar un campo de fecha se elige el nivel: días, meses, trimestres o años.'],
  ['a', 'Tablas dinámicas', '¿Qué conviene hacer con los datos de origen para que las filas nuevas se incluyan en la tabla dinámica al actualizar?', 'Convertirlos en una tabla de Excel (Insertar > Tabla)', ['Ponerlos en negrita', 'Ordenarlos alfabéticamente', 'Copiarlos en otra hoja'], 'Una tabla de Excel crece sola al añadir filas, y la tabla dinámica la toma entera al actualizar.'],
].map(([lv, sub, text, correct, wrong, why], i) => ({ id: 'xl:' + i, advanced: lv === 'a', sub, text, correct, wrong, why }));

function pickUnused(list, used) {
  const free = list.filter((x) => !used.has(x.id));
  const item = pick(free.length ? free : list);
  used.add(item.id);
  return item;
}

const bankGen = (used, level = 'basic') => {
  const item = pickUnused(BANK.filter((x) => x.advanced === (level === 'advanced')), used);
  const { options, correctIndex } = makeOptions(item.correct, item.wrong);
  return {
    text: `<span class="xl-tag">${item.sub}</span> ${item.text}`,
    options, correctIndex,
    formula: item.correct, steps: item.why,
  };
};

// =====================================================================
// 2) PREGUNTAS DE CÁLCULO CON MINI HOJA
// =====================================================================
const COLS = 'ABCDEFGH';
// rows: matriz de celdas (fila 1 = encabezados). null = celda vacía.
function sheet(rows) {
  const n = Math.max(...rows.map((r) => r.length));
  let h = '<table class="xl-sheet"><tr><th></th>' + COLS.slice(0, n).split('').map((c) => `<th>${c}</th>`).join('') + '</tr>';
  rows.forEach((r, i) => {
    h += `<tr><th>${i + 1}</th>`;
    for (let j = 0; j < n; j++) {
      const v = r[j];
      const isNum = typeof v === 'number';
      h += `<td class="${isNum ? 'n' : ''}${i === 0 ? ' hd' : ''}">${v === null || v === undefined ? '' : isNum ? num(v) : esc(v)}</td>`;
    }
    h += '</tr>';
  });
  return h + '</table>';
}
const ask = (rows, formula) => `${sheet(rows)}<span class="xl-ask">¿Qué resultado da ${f(formula)}?</span>`;
const nums = (k, a, b, step = 1) => Array.from({ length: k }, () => rnd(a / step, b / step) * step);

const calcEasy = [
  // MAX / MIN
  () => {
    const v = nums(5, 100, 990, 10);
    const fn = pick(['MAX', 'MIN']);
    const res = fn === 'MAX' ? Math.max(...v) : Math.min(...v);
    const other = fn === 'MAX' ? Math.min(...v) : Math.max(...v);
    return {
      rows: [['Mes', 'Ventas'], ...['Ene', 'Feb', 'Mar', 'Abr', 'May'].map((m, i) => [m, v[i]])], formula: `=${fn}(B2:B6)`,
      correct: num(res), wrong: [num(other), num(v.reduce((a, b) => a + b, 0)), num(v[4]), num(v[0])],
      why: `${fn} devuelve el valor ${fn === 'MAX' ? 'más alto' : 'más bajo'} del rango B2:B6: ${num(res)}.`,
    };
  },
  // PROMEDIO sin huecos
  () => {
    const v = nums(4, 2, 10);
    const rest = v.slice(0, 3).reduce((a, b) => a + b, 0);
    let last = v[3]; while ((rest + last) % 4 !== 0) last++;
    v[3] = last;
    const sum = rest + last;
    return {
      rows: [['Alumno', 'Nota'], ['Ana', v[0]], ['Luis', v[1]], ['Eva', v[2]], ['Pau', v[3]]], formula: '=PROMEDIO(B2:B5)',
      correct: num(sum / 4), wrong: [num(sum), num(Math.max(...v)), num(sum / 3), num(Math.min(...v))],
      why: `PROMEDIO suma las notas (${num(sum)}) y divide entre 4: ${num(sum / 4)}.`,
    };
  },
  // SI simple con texto
  () => {
    const nota = rnd(1, 10);
    const res = nota >= 5 ? 'Aprobado' : 'Suspenso';
    return {
      rows: [['Alumno', 'Nota'], ['Marta', nota]], formula: '=SI(B2>=5;"Aprobado";"Suspenso")',
      correct: res, wrong: [res === 'Aprobado' ? 'Suspenso' : 'Aprobado', 'VERDADERO', 'FALSO'],
      why: `La nota (${nota}) ${nota >= 5 ? 'sí' : 'no'} es mayor o igual que 5, así que SI devuelve «${res}».`,
    };
  },
  // SI con cálculo (comisión)
  () => {
    const v = rnd(4, 30) * 100;
    const res = v > 1000 ? v * 0.1 : 0;
    return {
      rows: [['Comercial', 'Ventas'], ['Raúl', v]], formula: '=SI(B2>1000;B2*0,1;0)',
      correct: num(res), wrong: [num(v > 1000 ? 0 : v * 0.1), num(v), num(v * 1.1), num(v * 0.01)],
      why: `${num(v)} ${v > 1000 ? 'supera' : 'no supera'} 1.000, así que el resultado es ${v > 1000 ? `${num(v)} × 0,1 = ${num(res)}` : '0'}.`,
    };
  },
  // BUSCARV sencillo
  () => {
    const prods = shuffle(['Silla', 'Mesa', 'Lámpara', 'Estantería', 'Sofá', 'Armario']).slice(0, 4);
    const prices = shuffle([45, 120, 35, 210, 480, 260, 90, 150]).slice(0, 4);
    const k = rnd(0, 3);
    const code = `P-0${k + 1}`;
    return {
      rows: [['Código', 'Producto', 'Precio'], ...prods.map((p, i) => [`P-0${i + 1}`, p, prices[i]])],
      formula: `=BUSCARV("${code}";A2:C5;3;FALSO)`,
      correct: num(prices[k]), wrong: [prods[k], num(prices[(k + 1) % 4]), '#N/A', num(prices[(k + 3) % 4])],
      why: `Busca «${code}» en la primera columna, lo encuentra en la fila ${k + 2} y devuelve la 3.ª columna del rango (Precio): ${num(prices[k])}.`,
    };
  },
  // CONTAR sencillo (números y textos, sin huecos)
  () => {
    const cells = shuffle([...nums(rnd(2, 4), 10, 99), ...shuffle(['n/d', 'baja', 'pdte.']).slice(0, rnd(1, 2))]);
    const n = cells.filter((x) => typeof x === 'number').length;
    return {
      rows: [['Dato'], ...cells.map((c) => [c])], formula: `=CONTAR(A2:A${cells.length + 1})`,
      correct: num(n), wrong: [num(cells.length), num(cells.length - n), num(cells.filter((x) => typeof x === 'number').reduce((a, b) => a + b, 0))],
      why: `CONTAR solo cuenta las celdas con números: hay ${n}. Los textos no se cuentan.`,
    };
  },
  // Copiar fórmula: relativa o absoluta pura
  () => copyRefQuestion(false),
];

const calcAdvanced = [
  // SI anidado
  () => {
    const nota = rnd(2, 10);
    const res = nota >= 9 ? 'Sobresaliente' : nota >= 7 ? 'Notable' : nota >= 5 ? 'Aprobado' : 'Suspenso';
    return {
      rows: [['Alumno', 'Nota'], ['Iker', nota]], formula: '=SI(B2>=9;"Sobresaliente";SI(B2>=7;"Notable";SI(B2>=5;"Aprobado";"Suspenso")))',
      correct: res, wrong: ['Sobresaliente', 'Notable', 'Aprobado', 'Suspenso'],
      why: `Se evalúan las condiciones en orden y se devuelve la primera que se cumple: con un ${nota}, «${res}».`,
    };
  },
  // SI con Y / O
  () => {
    const a = rnd(2, 9), b = rnd(2, 9);
    const fn = pick(['Y', 'O']);
    const ok = fn === 'Y' ? a >= 5 && b >= 5 : a >= 5 || b >= 5;
    const res = ok ? 'Apto' : 'No apto';
    return {
      rows: [['Alumno', 'Teoría', 'Práctica'], ['Sara', a, b]], formula: `=SI(${fn}(B2>=5;C2>=5);"Apto";"No apto")`,
      correct: res, wrong: [ok ? 'No apto' : 'Apto', 'VERDADERO', 'FALSO'],
      why: `${fn === 'Y' ? 'Y exige que se cumplan las dos condiciones' : 'O exige que se cumpla al menos una condición'}: teoría ${a} y práctica ${b}, así que el resultado es «${res}».`,
    };
  },
  // CONTAR vs CONTARA con huecos y textos
  () => {
    const cells = shuffle([...nums(rnd(2, 4), 10, 99), ...shuffle(['n/d', 'baja', 'pdte.']).slice(0, rnd(1, 2)), ...Array(rnd(1, 2)).fill(null)]);
    const nNum = cells.filter((x) => typeof x === 'number').length;
    const nFull = cells.filter((x) => x !== null).length;
    const fn = pick(['CONTAR', 'CONTARA']);
    const res = fn === 'CONTAR' ? nNum : nFull;
    return {
      rows: [['Dato'], ...cells.map((c) => [c])], formula: `=${fn}(A2:A${cells.length + 1})`,
      correct: num(res), wrong: [num(fn === 'CONTAR' ? nFull : nNum), num(cells.length), num(cells.length - nFull), num(res + 1)],
      why: fn === 'CONTAR' ? `CONTAR solo cuenta las celdas con números: ${nNum}.` : `CONTARA cuenta todas las celdas no vacías (números y textos): ${nFull}.`,
    };
  },
  // PROMEDIO con celda vacía y texto
  () => {
    const v = nums(3, 2, 10);
    while (v.reduce((a, b) => a + b, 0) % 3 !== 0) v[2]++;
    const sum = v.reduce((a, b) => a + b, 0);
    const cells = shuffle([...v, null, 'NP']);
    return {
      rows: [['Alumno', 'Nota'], ...['Ana', 'Luis', 'Eva', 'Pau', 'Leo'].map((n, i) => [n, cells[i]])], formula: '=PROMEDIO(B2:B6)',
      correct: num(sum / 3), wrong: [num(sum / 5), num(sum / 4), num(sum), num(Math.max(...v))],
      why: `PROMEDIO ignora la celda vacía y el texto «NP»: suma ${num(sum)} y divide entre 3 notas = ${num(sum / 3)}.`,
    };
  },
  // SUMAR.SI por texto o por número
  () => {
    const zones = Array.from({ length: 5 }, () => pick(['Norte', 'Sur']));
    if (!zones.includes('Norte')) zones[0] = 'Norte';
    if (!zones.includes('Sur')) zones[4] = 'Sur';
    const v = nums(5, 200, 990, 10);
    const rows = [['Zona', 'Ventas'], ...zones.map((z, i) => [z, v[i]])];
    if (Math.random() < 0.5) {
      const z = pick(['Norte', 'Sur']);
      const res = v.filter((_, i) => zones[i] === z).reduce((a, b) => a + b, 0);
      const other = v.filter((_, i) => zones[i] !== z).reduce((a, b) => a + b, 0);
      return {
        rows, formula: `=SUMAR.SI(A2:A6;"${z}";B2:B6)`,
        correct: num(res), wrong: [num(other), num(res + other), num(zones.filter((x) => x === z).length), num(Math.max(...v))],
        why: `Suma solo las ventas de las filas cuya zona es «${z}»: ${num(res)}.`,
      };
    }
    const lim = 500;
    const res = v.filter((x) => x > lim).reduce((a, b) => a + b, 0);
    const low = v.filter((x) => x <= lim).reduce((a, b) => a + b, 0);
    return {
      rows, formula: `=SUMAR.SI(B2:B6;">${lim}")`,
      correct: num(res), wrong: [num(low), num(res + low), num(v.filter((x) => x > lim).length), num(res + 1)],
      why: `Suma solo las ventas mayores que ${lim}: ${num(res)}. Sin rango_suma, se suma el propio rango del criterio.`,
    };
  },
  // SUMAR.SI.CONJUNTO
  () => {
    const data = Array.from({ length: 6 }, () => [pick(['Norte', 'Sur']), pick(['Enero', 'Febrero']), rnd(20, 99) * 10]);
    data[0][0] = 'Norte'; data[0][1] = 'Enero';
    const z = 'Norte', m = 'Enero';
    const res = data.filter((r) => r[0] === z && r[1] === m).reduce((a, r) => a + r[2], 0);
    const onlyZ = data.filter((r) => r[0] === z).reduce((a, r) => a + r[2], 0);
    const onlyM = data.filter((r) => r[1] === m).reduce((a, r) => a + r[2], 0);
    const total = data.reduce((a, r) => a + r[2], 0);
    return {
      rows: [['Zona', 'Mes', 'Ventas'], ...data], formula: `=SUMAR.SI.CONJUNTO(C2:C7;A2:A7;"${z}";B2:B7;"${m}")`,
      correct: num(res), wrong: [num(onlyZ), num(onlyM), num(total), num(res + 10)],
      why: `Suma las ventas que cumplen a la vez zona «${z}» y mes «${m}»: ${num(res)}.`,
    };
  },
  // BUSCARV: devuelve otra columna o #N/A
  () => {
    const names = shuffle(['García', 'López', 'Pérez', 'Sanz', 'Ruiz', 'Gil']).slice(0, 4);
    const cities = shuffle(['Logroño', 'Burgos', 'Soria', 'Haro', 'Nájera', 'Calahorra']).slice(0, 4);
    const debt = shuffle([120, 340, 75, 980, 410, 230]).slice(0, 4);
    const rows = [['ID', 'Cliente', 'Ciudad', 'Deuda'], ...names.map((n, i) => [100 + i + 1, n, cities[i], debt[i]])];
    if (Math.random() < 0.3) {
      return {
        rows, formula: '=BUSCARV(105;A2:D5;2;FALSO)',
        correct: '#N/A', wrong: [names[3], '0', '#¡REF!', names[0]],
        why: 'El ID 105 no existe en la primera columna; con coincidencia exacta (FALSO), BUSCARV devuelve #N/A.',
      };
    }
    const k = rnd(0, 3), col = pick([2, 3, 4]);
    const val = rows[k + 1][col - 1];
    const show = (x) => (typeof x === 'number' ? num(x) : x);
    const wrong = [2, 3, 4].filter((c) => c !== col).map((c) => show(rows[k + 1][c - 1])).concat([show(rows[((k + 1) % 4) + 1][col - 1]), '#N/A']);
    return {
      rows, formula: `=BUSCARV(${101 + k};A2:D5;${col};FALSO)`,
      correct: show(val), wrong,
      why: `Busca el ID ${101 + k} en la columna A y devuelve la columna ${col} del rango (${rows[0][col - 1]}): ${show(val)}.`,
    };
  },
  // Copiar fórmula con referencias mixtas
  () => copyRefQuestion(true),
];

// ---------- Copiar fórmulas: desplazamiento de referencias ----------
const colIdx = (c) => COLS.indexOf(c);
function refStr(r) { return (r.absC ? '$' : '') + COLS[r.c] + (r.absR ? '$' : '') + r.r; }
function shift(r, dc, dr, ignoreAbs = false) {
  return { ...r, c: r.absC && !ignoreAbs ? r.c : r.c + dc, r: r.absR && !ignoreAbs ? r.r : r.r + dr };
}
function copyRefQuestion(mixed) {
  for (let tries = 0; tries < 50; tries++) {
    const kinds = mixed ? [[true, false], [false, true]] : [[false, false], [true, true]];
    const r1 = { c: rnd(0, 2), r: rnd(1, 4), absC: false, absR: false };
    const [ac, ar] = pick(kinds);
    const r2 = { c: rnd(0, 3), r: rnd(1, 4), absC: ac, absR: ar };
    if (mixed) { r1.absC = Math.random() < 0.5; r1.absR = !r1.absC && Math.random() < 0.5; }
    const op = pick(['*', '+', '-']);
    // La celda de origen (columna E o F) nunca coincide con las referencias (columnas A-D): sin referencias circulares
    const src = { c: rnd(4, 5), r: rnd(2, 5) };
    const dc = mixed ? rnd(0, 2) : 0, dr = rnd(1, 3);
    if (dc === 0 && dr === 0) continue;
    const dst = { c: src.c + dc, r: src.r + dr };
    const formula = `=${refStr(r1)}${op}${refStr(r2)}`;
    const ok = `=${refStr(shift(r1, dc, dr))}${op}${refStr(shift(r2, dc, dr))}`;
    const wrong = [
      formula,
      `=${refStr(shift(r1, dc, dr, true))}${op}${refStr(shift(r2, dc, dr, true))}`,
      `=${refStr(shift(r1, dc, dr))}${op}${refStr(r2)}`,
      `=${refStr(r1)}${op}${refStr(shift(r2, dc, dr))}`,
      `=${refStr(shift({ ...r1, absC: !r1.absC, absR: !r1.absR }, dc, dr)).replace(/\$/g, '')}${op}${refStr(shift({ ...r2, absC: !r2.absC, absR: !r2.absR }, dc, dr)).replace(/\$/g, '')}`,
    ].filter((w) => w !== ok);
    if (new Set(wrong).size < 3) continue;
    const srcRef = COLS[src.c] + src.r, dstRef = COLS[dst.c] + dst.r;
    return {
      custom: true,
      text: `<span class="xl-tag">Referencias</span> En ${f(srcRef)} está la fórmula ${f(formula)}. Si se copia a ${f(dstRef)}, ¿qué fórmula quedará?`,
      correct: f(ok), wrong: wrong.map(f),
      why: `Al copiar de ${srcRef} a ${dstRef} la fórmula se desplaza ${dc} columna(s) y ${dr} fila(s); lo que lleva $ delante no cambia.`,
    };
  }
}

function calcGen(list) {
  return () => {
    const q = pick(list)();
    if (q.custom) {
      const { options, correctIndex } = makeOptions(q.correct, q.wrong);
      return { text: q.text, options, correctIndex, formula: q.correct, steps: q.why };
    }
    // Si no hay 3 incorrectas distintas, se rellena con valores numéricos cercanos
    const wrong = [...new Set(q.wrong.filter((w) => w !== q.correct))];
    const val = Number(String(q.correct).replace(/\./g, '').replace(',', '.'));
    if (!isNaN(val)) {
      const step = Number.isInteger(val) && Math.abs(val) >= 50 ? 10 : 1;
      for (const k of [1, -1, 2, -2, 3, -3, 4, 5]) {
        if (wrong.length >= 3) break;
        const cand = val + k * step;
        if (cand >= 0 && !wrong.includes(num(cand)) && num(cand) !== q.correct) wrong.push(num(cand));
      }
    }
    const { options, correctIndex } = makeOptions(f(q.correct), wrong.map((w) => f(w)));
    return { text: ask(q.rows, q.formula), options, correctIndex, formula: f(q.correct), steps: q.why };
  };
}
const calcEasyGen = calcGen(calcEasy), calcAdvGen = calcGen(calcAdvanced);
const excelCalcGen = (used, level = 'basic') => (level === 'advanced' ? calcAdvGen() : calcEasyGen());

const excelGens = [bankGen, excelCalcGen];
excelGens.forEach((g) => (g.leveled = true));

module.exports = { excelGens, BANK, calcEasy, calcAdvanced };
