// Utilidades comunes para los bloques basados en bancos de preguntas.

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Opciones barajadas: la correcta + hasta 3 incorrectas distintas
function makeOptions(correct, wrong) {
  const seen = new Set([correct]);
  const ws = [];
  for (const w of shuffle(wrong)) { if (!seen.has(w)) { seen.add(w); ws.push(w); } if (ws.length === 3) break; }
  const options = shuffle([correct, ...ws]);
  return { options, correctIndex: options.indexOf(correct) };
}

// Elige un elemento no usado todavía en la partida (si se agotan, repite)
function pickUnused(list, used) {
  const free = list.filter((x) => !used.has(x.id));
  const item = pick(free.length ? free : list);
  used.add(item.id);
  return item;
}

// Banco de preguntas teóricas.
// rows: [nivel 'b'|'a', subtema, enunciado, correcta, [incorrectas], explicación]
function bankGen(prefix, rows) {
  const bank = rows.map(([lv, sub, text, correct, wrong, why], i) => ({ id: `${prefix}:b${i}`, advanced: lv === 'a', sub, text, correct, wrong, why }));
  const gen = (used, level = 'basic') => {
    const item = pickUnused(bank.filter((x) => x.advanced === (level === 'advanced')), used);
    const { options, correctIndex } = makeOptions(item.correct, item.wrong);
    return { text: `<span class="xl-tag">${item.sub}</span> ${item.text}`, options, correctIndex, formula: item.correct, steps: item.why };
  };
  gen.leveled = true;
  gen.bank = bank;
  return gen;
}

// Preguntas de clasificar: se muestra un caso y hay que elegir su categoría.
// cats: { clave: { label, why } } · order: orden fijo de las categorías en las opciones
// rows: [nivel, clave de la categoría, caso, nota opcional]
// Si hay más de 4 categorías se muestran la correcta y 3 al azar (siempre en el mismo orden).
function classifyGen(prefix, { tag, question, cats, order, rows }) {
  const items = rows.map(([lv, cat, text, note], i) => ({ id: `${prefix}:c${i}`, advanced: lv === 'a', cat, text, note: note || '' }));
  for (const it of items) if (!cats[it.cat]) throw new Error(`Categoría desconocida ${it.cat} en ${prefix}`);
  const gen = (used, level = 'basic') => {
    const it = pickUnused(items.filter((x) => x.advanced === (level === 'advanced')), used);
    let keys = order;
    if (order.length > 4) {
      const others = shuffle(order.filter((k) => k !== it.cat)).slice(0, 3);
      keys = order.filter((k) => k === it.cat || others.includes(k));
    }
    return {
      text: `<span class="xl-tag">${tag}</span> ${it.text}<span class="sub">${question}</span>`,
      options: keys.map((k) => cats[k].label), correctIndex: keys.indexOf(it.cat),
      formula: cats[it.cat].label, steps: it.note || cats[it.cat].why,
    };
  };
  gen.leveled = true;
  gen.items = items;
  return gen;
}

module.exports = { pick, shuffle, esc, makeOptions, pickUnused, bankGen, classifyGen };
