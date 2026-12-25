// Cultura general · ¿Qué fue antes?
// Salen cuatro inventos, acontecimientos o construcciones y hay que elegir el más antiguo (o el más reciente).
// Fácil: fechas muy separadas · Avanzado: más cercanas. La solución los muestra ordenados con su año.
// Las fechas antiguas son aproximadas («hacia»); nunca salen juntas dos fechas casi iguales.
const { pick, shuffle } = require('../bank-utils');

const NOW = 2026;
// [hecho, año (negativo = antes de Cristo), aproximado]
const FACTS = [
  ['Se construye Stonehenge', -3000, 1], ['Se construye la pirámide de Keops', -2560, 1], ['Desaparecen los últimos mamuts', -2000, 1],
  ['Se celebran los primeros Juegos Olímpicos en Grecia', -776], ['Se funda Roma', -753, 1], ['Muere Cleopatra', -30],
  ['Se inaugura el Coliseo de Roma', 80], ['Se empieza a construir la Mezquita de Córdoba', 785], ['Ya se enseña en la Universidad de Oxford', 1096, 1],
  ['Se funda la Universidad de Salamanca', 1218], ['Los aztecas fundan Tenochtitlan', 1325], ['Gutenberg inventa la imprenta', 1450, 1],
  ['Colón llega a América', 1492], ['Leonardo empieza a pintar la Gioconda', 1503], ['Elcano completa la primera vuelta al mundo', 1522],
  ['Se publica el Quijote', 1605], ['Se funda la Universidad de Harvard', 1636], ['Newton publica la ley de la gravedad', 1687],
  ['Independencia de Estados Unidos', 1776], ['Revolución francesa', 1789], ['Jenner crea la primera vacuna (viruela)', 1796],
  ['Se inventa la draisiana, antepasada de la bicicleta', 1817], ['Se hace la primera fotografía', 1826], ['Se patenta el fax', 1843],
  ['Empieza la guerra de Secesión de EE. UU.', 1861], ['Bell patenta el teléfono', 1876], ['Edison presenta su bombilla', 1879],
  ['Se inventa la Coca-Cola', 1886], ['Se inaugura la torre Eiffel', 1889], ['Los hermanos Lumière presentan el cine', 1895],
  ['Los hermanos Wright hacen el primer vuelo en avión', 1903], ['Se hunde el Titanic', 1912], ['Empieza la Primera Guerra Mundial', 1914],
  ['Se descubre la penicilina', 1928], ['Se juega el primer Mundial de fútbol', 1930], ['Se patenta el futbolín', 1937],
  ['Empieza la Segunda Guerra Mundial', 1939], ['Se pone en marcha el primer ordenador electrónico (ENIAC)', 1945], ['Empieza a emitir TVE', 1956],
  ['Se lanza el Sputnik, primer satélite artificial', 1957], ['Se crea el Chupa Chups', 1958], ['Sale a la venta la muñeca Barbie', 1959],
  ['Los Beatles publican su primer disco', 1963], ['El ser humano llega a la Luna', 1969], ['Se envía el primer correo electrónico', 1971],
  ['Se aprueba la Constitución española', 1978], ['Sale el Walkman de Sony', 1979], ['Sale el videojuego Pac-Man', 1980],
  ['Se vende el primer CD de música', 1982], ['Cae el muro de Berlín', 1989], ['Se publica la primera página web', 1991],
  ['Juegos Olímpicos de Barcelona', 1992], ['Se funda Google', 1998], ['Nace Wikipedia', 2001], ['Llegan los billetes de euro', 2002],
  ['Nace Facebook', 2004], ['Nace YouTube', 2005], ['Se presenta el primer iPhone', 2007], ['Nace WhatsApp', 2009],
  ['España gana el Mundial de fútbol', 2010], ['Nace Instagram', 2010], ['Sale Minecraft', 2011], ['Sale Fortnite', 2017],
  ['Empieza la pandemia de COVID-19', 2020], ['Se lanza ChatGPT', 2022],
];

const year = (y, approx) => (y < 0 ? `${approx ? 'hacia el ' : ''}${-y} a. C.` : `${approx ? 'hacia ' : ''}${y}`);
// «Distancia» relativa: diferencia en escala logarítmica de los años transcurridos hasta hoy
const dist = (a, b) => Math.abs(Math.log((NOW - a) / (NOW - b)));

function antesGen(used, level = 'basic') {
  const adv = level === 'advanced';
  for (let tries = 0; tries < 300; tries++) {
    const first = Math.random() < 0.75; // 3 de cada 4: ¿cuál fue antes?
    const minD = adv ? 0.18 : 0.7, maxSpan = adv ? 1.6 : Infinity;
    const seed = pick(FACTS);
    const chosen = [seed];
    for (const f of shuffle(FACTS)) {
      if (chosen.length === 4) break;
      if (chosen.some((c) => c === f || Math.abs(c[1] - f[1]) < 3 || dist(c[1], f[1]) < minD)) continue;
      if (dist(seed[1], f[1]) > maxSpan) continue;
      chosen.push(f);
    }
    if (chosen.length < 4) continue;
    const sorted = chosen.slice().sort((a, b) => a[1] - b[1]);
    const correct = first ? sorted[0] : sorted[3];
    const id = `antes:${correct[0]}:${first ? 'a' : 'r'}`;
    if (used.has(id) && tries < 200) continue; // si ya han salido casi todas, se permite repetir
    used.add(id);
    const options = shuffle(chosen.map((c) => c[0]));
    return {
      text: first ? '¿Qué ocurrió <b>antes</b>?' : '¿Qué ocurrió <b>más recientemente</b>?',
      options, correctIndex: options.indexOf(correct[0]), formula: correct[0],
      steps: sorted.map((c) => `${c === correct ? '<b>' : ''}${year(c[1], c[2])}: ${c[0]}${c === correct ? '</b>' : ''}`).join('<br>'),
    };
  }
  throw new Error('antesGen: sin combinación');
}
antesGen.leveled = true;
module.exports = antesGen;
