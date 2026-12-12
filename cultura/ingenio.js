// Cultura general · Retos de ingenio
// Acertijos, trampas mentales y preguntas con truco (banco) + ilusiones ópticas dibujadas en SVG.
// En las ilusiones las medidas cambian en cada partida: unas veces son iguales y otras no,
// así que no basta con saberse el truco: hay que mirar bien.
const { bankGen, makeOptions, shuffle, pick } = require('../bank-utils');

const bank = bankGen('ing', [
  // ---- Fácil ----
  ['b', 'Pregunta con truco', '¿Qué pesa más, un kilo de paja o un kilo de hierro?', 'Pesan lo mismo', ['El hierro', 'La paja', 'Depende del tamaño'], 'Un kilo es un kilo, sea de lo que sea.'],
  ['b', 'Pregunta con truco', '¿Cuántos animales de cada especie metió Moisés en el arca?', 'Ninguno: el del arca fue Noé', ['Dos', 'Uno', 'Siete'], 'Trampa de lectura: el cerebro completa la historia sin fijarse en el nombre.'],
  ['b', 'Pregunta con truco', 'Un tren eléctrico va hacia el norte y el viento sopla hacia el sur. ¿Hacia dónde va el humo?', 'No hay humo: es un tren eléctrico', ['Hacia el sur', 'Hacia el norte', 'Hacia arriba'], 'Los trenes eléctricos no echan humo.'],
  ['b', 'Pregunta con truco', 'Un médico te da 3 pastillas y te dice que tomes una cada media hora. ¿Cuánto tardas en tomarlas todas?', 'Una hora', ['Hora y media', 'Media hora', 'Dos horas'], 'La primera a los 0 minutos, la segunda a los 30 y la tercera a los 60.'],
  ['b', 'Pregunta con truco', 'Entras a oscuras en una cabaña con una vela, una lámpara de aceite y una chimenea, y solo tienes una cerilla. ¿Qué enciendes primero?', 'La cerilla', ['La vela', 'La lámpara', 'La chimenea'], 'Sin encender la cerilla no puedes encender nada.'],
  ['b', 'Pregunta con truco', '¿Qué palabra se escribe mal en todos los diccionarios?', '«Mal»', ['«Diccionario»', '«Error»', 'Ninguna'], 'La palabra «mal» siempre se escribe «mal».'],
  ['b', 'Pregunta con truco', '¿Cuántas veces puedes restar 5 de 25?', 'Una vez', ['Cinco veces', 'Infinitas veces', 'Cuatro veces'], 'Después ya no restas de 25, sino de 20.'],
  ['b', 'Pregunta con truco', 'El padre de María tiene cinco hijas: Lala, Lele, Lili y Lolo. ¿Cómo se llama la quinta?', 'María', ['Lulu', 'Lola', 'No se puede saber'], 'El enunciado ya lo dice: es el padre de María.'],
  ['b', 'Pregunta con truco', '¿En qué lugar va el jueves antes que el miércoles?', 'En el diccionario', ['En el calendario chino', 'En ningún sitio', 'En Australia'], 'Por orden alfabético, «jueves» va antes que «miércoles».'],
  ['b', 'Adivinanza', '«Tengo agujas y no sé coser, tengo números y no sé leer.» ¿Qué soy?', 'Un reloj', ['Un calendario', 'Un libro', 'Una calculadora'], 'Las agujas son las manecillas.'],
  ['b', 'Adivinanza', '«Oro parece, plata no es.» ¿Qué es?', 'El plátano', ['La naranja', 'El limón', 'El oro'], 'La respuesta está escondida: «plata no es».'],
  ['b', 'Adivinanza', '¿Qué cosa desaparece en cuanto la nombras?', 'El silencio', ['La sombra', 'El eco', 'Un secreto'], 'Al decir «silencio», ya no hay silencio.'],
  ['b', 'Adivinanza', '¿Qué cosa se hace más grande cuanto más le quitas?', 'Un agujero', ['Una deuda', 'Una sombra', 'Una montaña'], 'Cuanta más tierra quitas, mayor es el agujero.'],
  ['b', 'Adivinanza', '¿Qué cosa se moja mientras seca?', 'Una toalla', ['Una esponja', 'El sol', 'Un paraguas'], 'Se moja al secarte.'],
  ['b', 'Adivinanza', '¿Qué es lo que sube y nunca baja?', 'La edad', ['Un globo', 'La temperatura', 'El humo'], 'Cumplir años solo va en una dirección.'],
  ['b', 'Serie', '¿Qué letra sigue? L, M, X, J, V, …', 'S', ['D', 'L', 'K'], 'Son las iniciales de los días de la semana: el siguiente es el sábado.'],
  ['b', 'Serie', '¿Qué número sigue? 2, 4, 8, 16, …', '32', ['24', '20', '30'], 'Cada número es el doble del anterior.'],
  ['b', 'Lógica', 'Juan es más alto que Pedro, y Pedro es más alto que Luis. ¿Quién es el más bajo?', 'Luis', ['Pedro', 'Juan', 'No se puede saber'], 'Juan > Pedro > Luis.'],
  // ---- Avanzado ----
  ['a', 'Trampa mental', 'Un bate y una pelota cuestan 1,10 € en total. El bate cuesta 1 € más que la pelota. ¿Cuánto cuesta la pelota?', '0,05 €', ['0,10 €', '0,01 €', '0,15 €'], 'Si la pelota costara 0,10, el bate costaría 1,10 y sumarían 1,20. Es la pregunta más famosa del «test de reflexión cognitiva».'],
  ['a', 'Trampa mental', 'Si 5 máquinas tardan 5 minutos en hacer 5 piezas, ¿cuánto tardan 100 máquinas en hacer 100 piezas?', '5 minutos', ['100 minutos', '20 minutos', '1 minuto'], 'Cada máquina hace una pieza en 5 minutos, trabajen las que trabajen.'],
  ['a', 'Trampa mental', 'Unos nenúfares duplican su superficie cada día y tardan 48 días en cubrir un lago. ¿Cuántos días tardan en cubrir la mitad?', '47 días', ['24 días', '12 días', '46 días'], 'Si al día 48 está todo cubierto, el día anterior estaba la mitad.'],
  ['a', 'Trampa mental', 'Lanzas una moneda normal y sale cara 5 veces seguidas. ¿Qué probabilidad hay de que la siguiente sea cara?', '50 %', ['Casi 0 %', 'Más del 90 %', '25 %'], 'La moneda no tiene memoria. Creer lo contrario es la «falacia del jugador».'],
  ['a', 'Trampa mental', 'Un ladrillo pesa 1 kg más medio ladrillo. ¿Cuánto pesa el ladrillo?', '2 kg', ['1,5 kg', '1 kg', '3 kg'], 'Si medio ladrillo pesa 1 kg, el ladrillo entero pesa 2 kg.'],
  ['a', 'Trampa mental', 'Si 3 gatos cazan 3 ratones en 3 minutos, ¿cuántos gatos hacen falta para cazar 100 ratones en 100 minutos?', '3 gatos', ['100 gatos', '33 gatos', '30 gatos'], 'Cada gato caza un ratón cada 3 minutos: 3 gatos cazan 100 ratones en 100 minutos.'],
  ['a', 'Trampa mental', 'Un reloj tarda 5 segundos en dar las 6 campanadas. ¿Cuánto tarda en dar las 12?', '11 segundos', ['10 segundos', '12 segundos', '6 segundos'], 'Entre 6 campanadas hay 5 intervalos de 1 segundo; entre 12 hay 11.'],
  ['a', 'Trampa mental', 'Divide 30 entre un medio y súmale 10. ¿Qué número obtienes?', '70', ['25', '40', '50'], 'Dividir entre ½ es multiplicar por 2: 30 × 2 + 10 = 70.'],
  ['a', 'Trampa mental', 'Si escribes todos los números del 1 al 100, ¿cuántas veces escribes la cifra 9?', '20', ['10', '11', '19'], 'Diez veces como unidad (9, 19… 99) y diez como decena (90… 99).'],
  ['a', 'Trampa mental', 'Tienes dos monedas que suman 30 céntimos y una de ellas no es de 10. ¿Qué monedas son?', 'Una de 20 y una de 10', ['Tres de 10', 'Una de 25 y una de 5', 'No es posible'], 'Una no es de 10… pero la otra sí.'],
  ['a', 'Serie', '¿Qué letra sigue? U, D, T, C, C, S, S, …', 'O', ['N', 'D', 'E'], 'Son las iniciales de los números: uno, dos, tres… siete, ocho.'],
  ['a', 'Serie', '¿Qué número sigue? 1, 1, 2, 3, 5, 8, …', '13', ['11', '12', '16'], 'Cada número es la suma de los dos anteriores: es la sucesión de Fibonacci.'],
  ['a', 'Serie', '¿Qué número sigue? 2, 6, 12, 20, 30, …', '42', ['40', '36', '44'], 'Se suma 4, 6, 8, 10… y ahora 12.'],
  ['a', 'Serie', '¿Qué número sigue? 1, 4, 9, 16, 25, …', '36', ['30', '35', '49'], 'Son los cuadrados: 1², 2², 3²… 6².'],
  ['a', 'Ilusiones', '¿Cómo se llama la ilusión en la que dos líneas iguales parecen distintas por las puntas de flecha de sus extremos?', 'Ilusión de Müller-Lyer', ['Ilusión de Ebbinghaus', 'Efecto Stroop', 'Ilusión de Ponzo'], 'La describió el psicólogo alemán Franz Müller-Lyer en 1889.'],
  ['a', 'Ilusiones', '¿Qué es el «efecto Stroop»?', 'La dificultad para decir el color de la tinta cuando la palabra nombra otro color', ['Ver movimiento en una imagen quieta', 'Oír un sonido que no existe', 'Ver caras en las nubes'], 'Leer es tan automático que interfiere con nombrar el color.'],
  ['a', 'Ilusiones', '¿Cómo se llama la tendencia a ver caras en enchufes, nubes o fachadas?', 'Pareidolia', ['Sinestesia', 'Déjà vu', 'Daltonismo'], 'El cerebro está muy preparado para detectar caras.'],
]);

// ---------- Ilusiones y retos visuales dibujados en SVG ----------
const BG = '<rect x="0" y="0" width="320" height="180" rx="14" fill="#1b1035"/>';
const svg = (inner, h = 180) => `<svg class="q-illu" viewBox="0 0 320 ${h}" xmlns="http://www.w3.org/2000/svg">${BG}${inner}</svg>`;
const lab = (x, y, t) => `<text x="${x}" y="${y}" fill="#ffd400" font-size="18" font-weight="700" font-family="sans-serif" text-anchor="middle">${t}</text>`;
const R = (n) => Math.round(n * 10) / 10;

// Devuelve la longitud de A y B: iguales o una mayor (más diferencia en fácil)
function sizes(base, adv) {
  const r = Math.random();
  if (r < 0.5) return { a: base, b: base, ans: 'eq' };
  const d = base * (adv ? 0.08 : 0.16);
  return r < 0.75 ? { a: base + d, b: base, ans: 'a' } : { a: base, b: base + d, ans: 'b' };
}
const OPTS = (a, b, eq) => ({ a, b, eq, x: 'No se puede saber sin medir' });

function mullerLyer(adv) {
  const s = sizes(150, adv);
  const line = (y, L, out) => {
    const x1 = 160 - L / 2, x2 = 160 + L / 2, k = out ? -1 : 1;
    const head = (x, dir) => `<path d="M${R(x + dir * k * 16)} ${y - 14} L${R(x)} ${y} L${R(x + dir * k * 16)} ${y + 14}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return `<line x1="${R(x1)}" y1="${y}" x2="${R(x2)}" y2="${y}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${head(x1, 1)}${head(x2, -1)}`;
  };
  // Una línea con las puntas hacia fuera y otra hacia dentro (al azar cuál)
  const swap = Math.random() < 0.5;
  const inner = line(60, s.a, swap) + line(130, s.b, !swap) + lab(22, 66, 'A') + lab(22, 136, 'B');
  return { inner, s, q: '¿Qué línea horizontal es más larga?', o: OPTS('La línea A', 'La línea B', 'Miden lo mismo'), name: 'la ilusión de Müller-Lyer: las puntas de flecha engañan al ojo' };
}
function ebbinghaus(adv) {
  const s = sizes(19, adv);
  const ring = (cx, cy, r, big) => {
    const n = big ? 5 : 8, rr = big ? 21 : 7, d = r + (big ? 30 : 13);
    let o = `<circle cx="${cx}" cy="${cy}" r="${R(r)}" fill="#ff9f1c"/>`;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; o += `<circle cx="${R(cx + d * Math.cos(a))}" cy="${R(cy + d * Math.sin(a))}" r="${rr}" fill="#7c8cff"/>`; }
    return o;
  };
  const swap = Math.random() < 0.5;
  const inner = ring(85, 90, s.a, swap) + ring(235, 90, s.b, !swap) + lab(85, 172, 'A') + lab(235, 172, 'B');
  return { inner, s, q: '¿Qué círculo naranja es más grande?', o: OPTS('El círculo A', 'El círculo B', 'Son iguales'), name: 'la ilusión de Ebbinghaus: lo que rodea a cada círculo cambia cómo lo vemos' };
}
function ponzo(adv) {
  const s = sizes(70, adv);
  const rails = '<line x1="120" y1="12" x2="40" y2="172" stroke="#7c8cff" stroke-width="4"/><line x1="200" y1="12" x2="280" y2="172" stroke="#7c8cff" stroke-width="4"/>';
  const bar = (y, L, c) => `<line x1="${R(160 - L / 2)}" y1="${y}" x2="${R(160 + L / 2)}" y2="${y}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
  const inner = rails + bar(48, s.a, '#ffd400') + bar(140, s.b, '#ffd400') + lab(160, 32, 'A') + lab(160, 166, 'B');
  return { inner, s, q: '¿Qué barra amarilla es más larga?', o: OPTS('La barra A (arriba)', 'La barra B (abajo)', 'Miden lo mismo'), name: 'la ilusión de Ponzo: las líneas que se juntan dan sensación de profundidad' };
}
function verticalT(adv) {
  const s = sizes(120, adv);   // a = vertical, b = horizontal
  const inner = `<line x1="${R(160 - s.b / 2)}" y1="160" x2="${R(160 + s.b / 2)}" y2="160" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`
    + `<line x1="160" y1="160" x2="160" y2="${R(160 - s.a)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  return { inner, s, q: '¿Qué línea es más larga, la vertical o la horizontal?', o: OPTS('La vertical', 'La horizontal', 'Miden lo mismo'), name: 'la ilusión vertical-horizontal: las líneas verticales parecen más largas' };
}
function illusionGen(used, level = 'basic') {
  const adv = level === 'advanced';
  const pickd = pick([mullerLyer, ebbinghaus, ponzo, verticalT])(adv);
  const { s, o } = pickd;
  const correct = o[s.ans];
  const options = [o.a, o.b, o.eq, o.x];          // siempre en el mismo orden: A, B, iguales, no se sabe
  const correctIndex = options.indexOf(correct);
  const diff = s.ans === 'eq' ? 'Son exactamente iguales' : `Esta vez no eran iguales: la respuesta es «${correct}», un ${adv ? 8 : 16} % mayor`;
  return {
    text: `<span class="xl-tag">Ilusión óptica</span> ${pickd.q}${svg(pickd.inner)}`,
    options, correctIndex, formula: correct,
    steps: `${diff}. Es ${pickd.name}.`,
  };
}

// ¿Cuántos cuadrados hay en una cuadrícula de n × n?
function squaresGen(used, level = 'basic') {
  const n = level === 'advanced' ? pick([4, 5]) : pick([2, 3]);
  const total = (n * (n + 1) * (2 * n + 1)) / 6;
  const c = 150 / n; let g = '';
  for (let i = 0; i <= n; i++) {
    g += `<line x1="${R(85 + i * c)}" y1="15" x2="${R(85 + i * c)}" y2="165" stroke="#fff" stroke-width="4"/>`;
    g += `<line x1="85" y1="${R(15 + i * c)}" x2="235" y2="${R(15 + i * c)}" stroke="#fff" stroke-width="4"/>`;
  }
  const wrong = shuffle([n * n, n * n + 1, total - 1, total + n, total + 1, (n + 1) * (n + 1)].filter((x) => x !== total));
  const { options, correctIndex } = makeOptions(String(total), wrong.map(String));
  const parts = []; for (let k = 1; k <= n; k++) parts.push(`${(n - k + 1) ** 2} de ${k}×${k}`);
  return {
    text: `<span class="xl-tag">Mira bien</span> ¿Cuántos cuadrados hay en total en esta figura?${svg(g)}`,
    options, correctIndex, formula: String(total),
    steps: `No solo cuentan los pequeños: ${parts.join(', ')}.`,
  };
}

// Efecto Stroop: la palabra dice un color y está pintada de otro
const COLORS = [['ROJO', '#ff3b3b', 'Rojo'], ['AZUL', '#3b8bff', 'Azul'], ['VERDE', '#2ee66b', 'Verde'], ['AMARILLO', '#ffd400', 'Amarillo'], ['NARANJA', '#ff8c1a', 'Naranja'], ['MORADO', '#b26bff', 'Morado']];
function stroopGen(used, level = 'basic') {
  const [word, , wname] = pick(COLORS);
  const ink = pick(COLORS.filter((c) => c[0] !== word));
  const ask = level === 'advanced' || Math.random() < 0.6 ? 'color' : 'word';
  const correct = ask === 'color' ? ink[2] : wname;
  const others = COLORS.map((c) => c[2]).filter((x) => x !== ink[2] && x !== wname);
  const { options, correctIndex } = makeOptions(correct, [ask === 'color' ? wname : ink[2], ...shuffle(others)].slice(0, 3));
  const inner = `<text x="160" y="112" fill="${ink[1]}" font-size="54" font-weight="900" font-family="sans-serif" text-anchor="middle">${word}</text>`;
  return {
    text: `<span class="xl-tag">Efecto Stroop</span> ${ask === 'color' ? '¿De qué <b>color</b> está pintada la palabra?' : '¿Qué <b>palabra</b> pone, sin fijarte en el color?'}${svg(inner)}`,
    options, correctIndex, formula: correct,
    steps: 'Leer es tan automático que cuesta nombrar el color de la tinta cuando la palabra dice otro: es el efecto Stroop.',
  };
}

for (const g of [illusionGen, squaresGen, stroopGen]) g.leveled = true;

module.exports = { bank, illusionGen, squaresGen, stroopGen };
