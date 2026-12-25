// Cultura general · ¿Cuál es más…?
// Salen cuatro cosas de la misma lista y hay que elegir la que tiene más (o menos) de algo:
// altura, habitantes, peso, velocidad, longitud, superficie o antigüedad.
// Fácil: valores muy distintos entre sí · Avanzado: más parecidos (pero nunca tanto como para discutir).
// Datos aproximados de fuentes de referencia; la solución muestra los cuatro valores ordenados.
const { pick, shuffle } = require('../bank-utils');

const fmt = (v) => (v >= 100 ? Math.round(v).toLocaleString('es-ES').replace(/^(\d)(\d{3})$/, '$1.$2') : String(v).replace('.', ','));
const año = (v) => (v < 0 ? `hacia el ${fmt(-v)} a. C.` : `${v}`);

// Cada lista: pregunta para el mayor y para el menor, unidad, cómo comparar ('ratio' o 'gap' en años) y datos
const LISTS = [
  { key: 'alt', max: '¿Cuál es el más alto?', min: '¿Cuál es el más bajo?', unit: 'm', mode: 'ratio', tag: 'Altura', note: 'altura total, con antena o aguja si la tiene',
    items: [['El Burj Khalifa (Dubái)', 828], ['La torre Eiffel (París)', 330], ['La estatua de la Libertad (con pedestal)', 93], ['La pirámide de Keops', 139], ['La torre inclinada de Pisa', 56],
      ['El Empire State Building (Nueva York)', 443], ['El Cristo Redentor de Río (con pedestal)', 38], ['La Giralda (Sevilla)', 104], ['La Shanghai Tower', 632], ['Las torres Petronas (Kuala Lumpur)', 452],
      ['El Coliseo de Roma', 48], ['El Atomium (Bruselas)', 102], ['La Torre de Cristal (Madrid)', 249], ['La torre de Tokio', 333], ['La torre Picasso (Madrid)', 157], ['El Big Ben (Londres)', 96]] },
  { key: 'mon', max: '¿Qué montaña es la más alta?', min: '¿Qué montaña es la más baja?', unit: 'm', mode: 'ratio', tag: 'Montañas',
    items: [['El Everest', 8849], ['El Aconcagua', 6961], ['El Kilimanjaro', 5895], ['El Mont Blanc', 4806], ['El Teide', 3715], ['El Mulhacén', 3479], ['El monte Fuji', 3776], ['El Moncayo', 2314],
      ['El San Lorenzo (La Rioja)', 2271], ['El Elbrus', 5642], ['El Denali (McKinley)', 6190], ['El Vesubio', 1281], ['El Ben Nevis (Escocia)', 1345], ['El Montserrat', 1236], ['El Etna', 3357]] },
  { key: 'pai', max: '¿Qué país tiene más habitantes?', min: '¿Qué país tiene menos habitantes?', unit: 'millones de habitantes', mode: 'ratio', tag: 'Población',
    items: [['India', 1450], ['Estados Unidos', 340], ['Indonesia', 280], ['Brasil', 212], ['Nigeria', 230], ['México', 131], ['Japón', 124], ['Alemania', 84], ['Francia', 68], ['Italia', 59],
      ['España', 49], ['Argentina', 46], ['Canadá', 41], ['Marruecos', 37], ['Australia', 27], ['Portugal', 10.4], ['Noruega', 5.5], ['Islandia', 0.39], ['Cuba', 11], ['Chile', 20], ['Perú', 34],
      ['Colombia', 53], ['Egipto', 115], ['Rusia', 144], ['Corea del Sur', 52], ['Andorra', 0.08]] },
  { key: 'ciu', max: '¿Qué ciudad española tiene más habitantes?', min: '¿Qué ciudad española tiene menos habitantes?', unit: 'habitantes', mode: 'ratio', tag: 'Ciudades',
    items: [['Madrid', 3400000], ['Barcelona', 1700000], ['Valencia', 800000], ['Sevilla', 685000], ['Málaga', 590000], ['Bilbao', 345000], ['Logroño', 152000], ['Nájera', 8300], ['Murcia', 470000],
      ['Palma', 430000], ['Valladolid', 298000], ['Pamplona', 205000], ['Soria', 40000], ['Teruel', 36000], ['Burgos', 174000], ['Haro', 11500], ['Calahorra', 25000], ['Santander', 172000], ['Cuenca', 54000]] },
  { key: 'pes', max: '¿Qué animal pesa más?', min: '¿Qué animal pesa menos?', unit: 'kg (adulto, aproximado)', mode: 'ratio', tag: 'Peso',
    items: [['La ballena azul', 150000], ['El elefante africano', 6000], ['La jirafa', 1200], ['El rinoceronte blanco', 2300], ['El oso polar', 450], ['El gorila', 160], ['El caballo', 500],
      ['El avestruz', 120], ['La orca', 5000], ['El panda gigante', 100], ['El canguro rojo', 85], ['El labrador', 30], ['El gato', 4.5], ['El conejo', 2], ['El cerdo', 250], ['La oveja', 70], ['El pingüino emperador', 30], ['El colibrí', 0.004]] },
  { key: 'vel', max: '¿Qué animal es el más rápido?', min: '¿Qué animal es el más lento?', unit: 'km/h (velocidad máxima)', mode: 'ratio', tag: 'Velocidad',
    items: [['El halcón peregrino (en picado)', 320], ['El guepardo', 110], ['El avestruz', 70], ['El ser humano (Usain Bolt)', 44], ['El elefante', 40], ['El caracol', 0.05], ['El perezoso', 0.25],
      ['El ratón', 13], ['El oso pardo', 50], ['El delfín', 55], ['La gallina', 15]] },
  { key: 'rio', max: '¿Qué río es el más largo?', min: '¿Qué río es el más corto?', unit: 'km', mode: 'ratio', tag: 'Ríos',
    items: [['El Nilo', 6650], ['El Misisipi', 3730], ['El Danubio', 2850], ['El Volga', 3530], ['El Rin', 1230], ['El Tajo', 1007], ['El Ebro', 930], ['El Guadalquivir', 657], ['El Támesis', 346], ['El Sena', 777],
      ['El Najerilla', 92], ['El Yangtsé', 6300], ['El Loira', 1006], ['El Tíber', 405], ['El Segura', 325]] },
  { key: 'sup', max: '¿Qué país es el más grande?', min: '¿Qué país es el más pequeño?', unit: 'km²', mode: 'ratio', tag: 'Superficie',
    items: [['Rusia', 17098000], ['Canadá', 9985000], ['Brasil', 8516000], ['Australia', 7692000], ['India', 3287000], ['Argentina', 2780000], ['Argelia', 2382000], ['México', 1964000], ['España', 506000],
      ['Alemania', 357000], ['Italia', 301000], ['Reino Unido', 243000], ['Portugal', 92000], ['Suiza', 41000], ['Bélgica', 30700], ['Andorra', 468], ['Mónaco', 2], ['Ciudad del Vaticano', 0.49], ['Islandia', 103000], ['Malta', 316]] },
  { key: 'ant', max: '¿Cuál es el más antiguo?', min: '¿Cuál es el más moderno?', unit: '', mode: 'gap', tag: 'Antigüedad', yearly: true,
    items: [['Stonehenge', -3000], ['La pirámide de Keops', -2560], ['El Partenón (Atenas)', -438], ['El Coliseo de Roma', 80], ['El acueducto de Segovia', 100], ['La Mezquita de Córdoba', 785], ['La catedral de Notre Dame (inicio)', 1163],
      ['La Alhambra (inicio)', 1238], ['Machu Picchu', 1450], ['El Taj Mahal', 1653], ['La torre Eiffel', 1889], ['El puente Golden Gate', 1937], ['La Ópera de Sídney', 1973], ['El Guggenheim de Bilbao', 1997], ['El Burj Khalifa', 2010]] },
];

function cualGen(used, level = 'basic') {
  const adv = level === 'advanced';
  for (let tries = 0; tries < 200; tries++) {
    const L = pick(LISTS);
    const isMax = Math.random() < 0.6;
    // separación mínima entre cualquier par de opciones
    const far = (a, b) => (L.mode === 'gap' ? Math.abs(a - b) >= (adv ? 60 : 400) : Math.max(a, b) / Math.min(a, b) >= (adv ? 1.2 : 1.8));
    // avanzado: se parte de un elemento al azar y se toman los más cercanos en valor (más difícil)
    const order = adv ? (() => { const s = L.items.slice().sort((a, b) => a[1] - b[1]); const i = Math.floor(Math.random() * s.length); return [...s.slice(i), ...s.slice(0, i).reverse()]; })() : shuffle(L.items);
    const chosen = [];
    for (const it of order) { if (chosen.every((c) => far(c[1], it[1]))) chosen.push(it); if (chosen.length === 4) break; }
    if (chosen.length < 4) continue;
    // en «antigüedad», «más» quiere decir el año más pequeño
    const sorted = chosen.slice().sort((a, b) => (L.mode === 'gap' ? a[1] - b[1] : b[1] - a[1]));
    const correct = isMax ? sorted[0] : sorted[3];
    const id = `cual:${L.key}:${correct[0]}:${isMax ? 'max' : 'min'}`;
    if (used.has(id)) continue;
    used.add(id);
    const options = shuffle(chosen.map((c) => c[0]));
    const val = (v) => (L.yearly ? año(v) : `${fmt(v)} ${L.unit}`);
    return {
      text: `<span class="xl-tag">${L.tag}</span> ${isMax ? L.max : L.min}`,
      options, correctIndex: options.indexOf(correct[0]), formula: correct[0],
      steps: sorted.map((c) => `${c === correct ? '<b>' : ''}${c[0]}: ${val(c[1])}${c === correct ? '</b>' : ''}`).join('<br>') + (L.note ? `<br><small>(${L.note})</small>` : ''),
    };
  }
  throw new Error('cualGen: sin combinación');
}
cualGen.leveled = true;
module.exports = cualGen;
