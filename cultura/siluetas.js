// Cultura general · Siluetas de países
// Se ve la silueta de un país (sin nombres ni fronteras vecinas) y hay que decir cuál es.
// Fácil: las opciones falsas son de otros continentes · Avanzado: todas del mismo continente.
// Todos los países salen en los dos niveles; en fácil, primero los de forma más conocida.
const { makeOptions, pickUnused, shuffle } = require('../bank-utils');
const DATA = require('./siluetas-data');

const svg = (d) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${d}"/></svg>`;
const REG = { eu: 'Europa', am: 'América', as: 'Asia', af: 'África', oc: 'Oceanía' };

function siluetaGen(used, level = 'basic') {
  const adv = level === 'advanced';
  const items = DATA.map(([code, name, reg, lv, d]) => ({ id: 'sil:' + code, code, name, reg, lv, d }));
  // fácil: 3 de cada 4 veces un país de forma muy conocida
  const pool = !adv && Math.random() < 0.75 ? items.filter((x) => x.lv === 'b') : items;
  const o = pickUnused(pool, used);
  const same = shuffle(items.filter((x) => x.code !== o.code && x.reg === o.reg));
  const other = shuffle(items.filter((x) => x.reg !== o.reg));
  const wrong = (adv ? [...same, ...other] : [...other.slice(0, 2), ...same.slice(0, 1), ...other.slice(2)]).slice(0, 3).map((x) => x.name);
  const { options, correctIndex } = makeOptions(o.name, wrong);
  return {
    text: `<span class="xl-tag">Silueta</span> ¿De qué país es esta silueta?<span class="q-shape">${svg(o.d)}</span>`,
    options, correctIndex, formula: o.name,
    steps: `${o.name} está en ${REG[o.reg]}.<span class="obj-credit">Mapa: Natural Earth (dominio público)</span>`,
  };
}
siluetaGen.leveled = true;
module.exports = siluetaGen;
