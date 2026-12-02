// Análisis patrimonial, financiero y económico del balance (se añade al bloque «Masas patrimoniales»).
const { pick, makeOptions, bankGen } = require('./bank-utils');

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const r2 = (x) => Math.sign(x) * Math.round((Math.abs(x) + 1e-9) * 100) / 100;
const fmt = (x, dec = 2) => {
  const [e, d] = Math.abs(x).toFixed(dec).split('.');
  return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (d ? ',' + d : '');
};
const eur = (x) => fmt(x, 0) + ' €';
const ratio = (x) => fmt(x, 2);
const pct = (x) => fmt(x * 100, 2) + ' %';

// ---------------------------------------------------------------------
// Teoría
// ---------------------------------------------------------------------
const theory = bankGen('an', [
  // ---- Tipos de análisis (fácil) ----
  ['b', 'Análisis del balance', '¿Qué estudia el análisis patrimonial?', 'La composición y el equilibrio de las masas patrimoniales del balance', ['La capacidad de la empresa para obtener beneficios', 'Solo la evolución de las ventas', 'El cálculo de los impuestos de la empresa'], 'Suele hacerse calculando el peso de cada masa sobre el total (análisis vertical) y su evolución (análisis horizontal).'],
  ['b', 'Análisis del balance', '¿Qué estudia el análisis financiero?', 'La capacidad de la empresa para pagar sus deudas (liquidez y solvencia)', ['La rentabilidad de la empresa', 'La plantilla de la empresa', 'Los precios de la competencia'], 'Utiliza el fondo de maniobra y ratios como el de liquidez, tesorería o endeudamiento.'],
  ['b', 'Análisis del balance', '¿Qué estudia el análisis económico?', 'La rentabilidad: la capacidad de la empresa para generar beneficios con sus recursos', ['La capacidad para pagar las deudas a corto plazo', 'La composición del activo', 'El número de trabajadores'], 'Utiliza la rentabilidad económica (ROA) y la rentabilidad financiera (ROE), entre otros indicadores.'],
  // ---- Fondo de maniobra (fácil) ----
  ['b', 'Fondo de maniobra', '¿Cómo se calcula el fondo de maniobra?', 'Activo corriente − pasivo corriente', ['Activo no corriente − pasivo no corriente', 'Patrimonio neto − pasivo corriente', 'Activo total − patrimonio neto'], 'También puede calcularse como (patrimonio neto + pasivo no corriente) − activo no corriente.'],
  ['b', 'Fondo de maniobra', '¿Qué indica un fondo de maniobra positivo?', 'Que el activo corriente es suficiente para pagar las deudas a corto plazo', ['Que la empresa tiene beneficios', 'Que la empresa no tiene deudas', 'Que la empresa está en quiebra'], 'Significa que parte del activo corriente está financiado con recursos permanentes.'],
  // ---- Ratios (fácil) ----
  ['b', 'Ratios', '¿Cómo se calcula el ratio de liquidez (o de solvencia a corto plazo)?', 'Activo corriente / pasivo corriente', ['Pasivo corriente / activo corriente', 'Disponible / activo total', 'Patrimonio neto / pasivo'], 'Un valor superior a 1 indica que el activo corriente cubre las deudas a corto plazo.'],
  ['b', 'Ratios', 'Si el ratio de liquidez es menor que 1, ¿cómo es el fondo de maniobra?', 'Negativo', ['Positivo', 'Igual a cero', 'No se puede saber'], 'Si AC / PC < 1, entonces AC < PC y AC − PC es negativo.'],
  ['b', 'Rentabilidad', '¿Cómo se calcula la rentabilidad financiera (ROE)?', 'Beneficio neto / patrimonio neto', ['Beneficio antes de intereses e impuestos / activo total', 'Ventas / activo total', 'Beneficio neto / ventas'], 'Mide lo que ganan los propietarios por cada euro que han invertido.'],
  ['b', 'Rentabilidad', '¿Cómo se calcula la rentabilidad económica (ROA)?', 'Beneficio antes de intereses e impuestos (BAII) / activo total', ['Beneficio neto / patrimonio neto', 'Activo corriente / pasivo corriente', 'Ventas / patrimonio neto'], 'Mide el rendimiento de todos los recursos invertidos, con independencia de cómo se financien.'],
  // ---- Ratios y situaciones (avanzado) ----
  ['a', 'Ratios', '¿Cómo se calcula el ratio de tesorería (prueba ácida)?', '(Realizable + disponible) / pasivo corriente', ['Activo corriente / pasivo corriente', 'Existencias / pasivo corriente', 'Disponible / activo total'], 'No incluye las existencias porque son la parte menos líquida del activo corriente.'],
  ['a', 'Ratios', '¿Qué puede indicar un ratio de disponibilidad (disponible / pasivo corriente) muy alto?', 'Que la empresa tiene demasiado dinero ocioso en caja y bancos, sin rentabilizar', ['Que la empresa está en quiebra', 'Que la empresa tiene demasiadas deudas', 'Que las existencias están mal valoradas'], 'Un exceso de liquidez también es un problema: ese dinero podría invertirse.'],
  ['a', 'Ratios', '¿Qué indica un ratio de endeudamiento muy alto?', 'Una fuerte dependencia de la financiación ajena y mayor riesgo financiero', ['Que la empresa tiene mucha liquidez', 'Que la empresa es muy rentable', 'Que la empresa no tiene deudas'], 'Suele calcularse como pasivo exigible / (patrimonio neto + pasivo), aunque hay libros que lo calculan sobre el patrimonio neto.'],
  ['a', 'Ratios', '¿Qué indica un ratio de garantía (activo total / pasivo exigible) inferior a 1?', 'Que el activo no alcanza para pagar todas las deudas: situación de quiebra técnica', ['Que la empresa tiene mucha liquidez', 'Que el fondo de maniobra es positivo', 'Que la empresa no tiene deudas a largo plazo'], 'Si el activo es menor que el pasivo exigible, el patrimonio neto es negativo.'],
  ['a', 'Situaciones', '¿En qué situación patrimonial se encuentra una empresa con patrimonio neto negativo?', 'Desequilibrio financiero total (quiebra técnica)', ['Equilibrio financiero normal', 'Equilibrio financiero total', 'Desequilibrio financiero a corto plazo'], 'Sus deudas son mayores que todo su activo.'],
  ['a', 'Situaciones', '¿Qué situación se da cuando el fondo de maniobra es negativo pero el patrimonio neto es positivo?', 'Desequilibrio financiero a corto plazo (suspensión de pagos técnica)', ['Quiebra técnica', 'Equilibrio financiero total', 'Equilibrio financiero normal'], 'Parte del activo no corriente se está financiando con deudas a corto plazo.'],
  ['a', 'Situaciones', '¿Qué situación tiene una empresa que no tiene ninguna deuda (todo el activo financiado con patrimonio neto)?', 'Equilibrio financiero total', ['Equilibrio financiero normal', 'Desequilibrio financiero a corto plazo', 'Quiebra técnica'], 'Es poco habitual: casi todas las empresas tienen algún pasivo.'],
  ['a', 'Rentabilidad', '¿En qué dos factores se puede descomponer la rentabilidad económica?', 'Margen sobre ventas (BAII / ventas) × rotación del activo (ventas / activo)', ['Liquidez × endeudamiento', 'Fondo de maniobra × solvencia', 'Beneficio neto × patrimonio neto'], 'Una empresa puede ser rentable vendiendo con mucho margen o vendiendo mucho volumen.'],
  ['a', 'Rentabilidad', '¿Cuándo es positivo el apalancamiento financiero (endeudarse aumenta la ROE)?', 'Cuando la rentabilidad económica es mayor que el coste de la deuda', ['Cuando la empresa no tiene deudas', 'Cuando el coste de la deuda es mayor que la rentabilidad económica', 'Siempre que haya beneficios'], 'Si los recursos ajenos rinden más de lo que cuestan, la diferencia aumenta el beneficio de los propietarios.'],
  ['a', 'Análisis del balance', '¿Qué diferencia hay entre el análisis vertical y el horizontal del balance?', 'El vertical calcula el peso de cada masa sobre el total en un año; el horizontal compara su evolución entre varios años', ['El vertical analiza el activo y el horizontal, el pasivo', 'No hay diferencia', 'El vertical se hace con ratios y el horizontal, con gráficos'], 'Se suelen combinar para tener una visión completa.'],
]);

// ---------------------------------------------------------------------
// Balance aleatorio
// ---------------------------------------------------------------------
// tipo: 'normal' (FM > 0), 'corto' (FM < 0, PN > 0), 'quiebra' (PN < 0), 'total' (sin deudas)
function makeBalance(tipo = 'normal') {
  const k = () => rnd(2, 60) * 1000;
  for (let i = 0; i < 500; i++) {
    const anc = rnd(40, 300) * 1000, ex = k(), re = k(), di = rnd(1, 30) * 1000;
    const ac = ex + re + di, at = anc + ac;
    let pc, pnc, pn;
    if (tipo === 'total') { pc = 0; pnc = 0; pn = at; }
    else if (tipo === 'normal') { pc = Math.round(ac * rnd(35, 80) / 100 / 1000) * 1000; pnc = rnd(0, 120) * 1000; pn = at - pc - pnc; }
    else if (tipo === 'corto') { pc = Math.round(ac * rnd(115, 170) / 100 / 1000) * 1000; pnc = rnd(0, 60) * 1000; pn = at - pc - pnc; }
    else { pn = -rnd(5, 60) * 1000; pc = Math.round(ac * rnd(110, 180) / 100 / 1000) * 1000; pnc = at - pn - pc; }
    const ok = tipo === 'quiebra' ? pnc >= 0 : pn > 0 && pc >= (tipo === 'total' ? 0 : 1000);
    if (ok) return { anc, ex, re, di, ac, at, pn, pnc, pc, pe: pnc + pc };
  }
  return null;
}
function balanceTable(b) {
  const row = (c, v, cls = '') => `<tr><td class="${cls}">${c}</td><td class="n ${cls}">${fmt(v, 0)}</td></tr>`;
  return `<table class="xl-sheet"><tr><td class="hd">Balance</td><td class="hd">€</td></tr>` +
    row('Activo no corriente', b.anc) + row('Existencias', b.ex) + row('Realizable (clientes…)', b.re) + row('Disponible (caja y bancos)', b.di) +
    row('Patrimonio neto', b.pn) + row('Pasivo no corriente', b.pnc) + row('Pasivo corriente', b.pc) + '</table>';
}

function calc(text, correct, wrong, formula, steps, format = ratio) {
  const seen = new Set([format(correct)]);
  const ws = wrong.map(format).filter((w) => !seen.has(w) && seen.add(w));
  for (const f of [1.1, 0.9, 1.25, 0.8, 1.5, 0.6]) {
    if (ws.length >= 3) break;
    const s = format(format === eur ? Math.round(correct * f / 1000) * 1000 || correct + 1000 : correct * f);
    if (!seen.has(s)) { seen.add(s); ws.push(s); }
  }
  const { options, correctIndex } = makeOptions(format(correct), ws);
  return { text: `<span class="xl-tag">Análisis del balance</span> ${text}`, options, correctIndex, formula, steps };
}
const ask = (b, q) => `${balanceTable(b)}<span class="xl-ask">${q}</span>`;

const calcEasy = [
  // Fondo de maniobra
  () => {
    const b = makeBalance(pick(['normal', 'normal', 'corto']));
    const fm = b.ac - b.pc;
    return calc(ask(b, '¿Cuál es el <b>fondo de maniobra</b>?'), fm, [b.anc - b.pnc, b.pn - b.pc, -fm, b.ac - b.pe],
      'FM = activo corriente − pasivo corriente', `AC = ${fmt(b.ex, 0)} + ${fmt(b.re, 0)} + ${fmt(b.di, 0)} = ${eur(b.ac)} → ${eur(b.ac)} − ${eur(b.pc)} = <b>${eur(fm)}</b>`, eur);
  },
  // Ratio de liquidez
  () => {
    const b = makeBalance(pick(['normal', 'corto']));
    const r = b.ac / b.pc;
    return calc(ask(b, '¿Cuál es el <b>ratio de liquidez</b> (activo corriente / pasivo corriente)?'), r, [b.pc / b.ac, (b.re + b.di) / b.pc, b.at / b.pe, b.di / b.pc],
      'Liquidez = AC / PC', `${eur(b.ac)} / ${eur(b.pc)} = <b>${ratio(r)}</b>`);
  },
  // Rentabilidad financiera
  () => {
    const pn = rnd(10, 200) * 1000, roe = rnd(2, 30) / 100, bn = Math.round(pn * roe), at = pn + rnd(10, 200) * 1000;
    return calc(`Una empresa tiene un patrimonio neto de ${eur(pn)}, un activo total de ${eur(at)} y ha obtenido un beneficio neto de ${eur(bn)}. ¿Cuál es su <b>rentabilidad financiera (ROE)</b>?`,
      bn / pn, [bn / at, pn / bn / 100, (bn / pn) * 0.75, at / pn / 10], 'ROE = beneficio neto / patrimonio neto', `${eur(bn)} / ${eur(pn)} = <b>${pct(bn / pn)}</b>`, pct);
  },
];

const SITS = {
  total: 'Equilibrio financiero total',
  normal: 'Equilibrio financiero normal',
  corto: 'Desequilibrio financiero a corto plazo',
  quiebra: 'Desequilibrio financiero total (quiebra técnica)',
};
const calcAdvanced = [
  // Ratio de tesorería (prueba ácida)
  () => {
    const b = makeBalance(pick(['normal', 'corto']));
    const r = (b.re + b.di) / b.pc;
    return calc(ask(b, '¿Cuál es el <b>ratio de tesorería</b> (prueba ácida)?'), r, [b.ac / b.pc, b.di / b.pc, (b.ex + b.re) / b.pc, b.pc / (b.re + b.di)],
      'Tesorería = (realizable + disponible) / PC', `(${fmt(b.re, 0)} + ${fmt(b.di, 0)}) / ${fmt(b.pc, 0)} = <b>${ratio(r)}</b>`);
  },
  // Ratio de endeudamiento (con la fórmula indicada)
  () => {
    const b = makeBalance('normal');
    const r = b.pe / (b.pn + b.pe);
    return calc(ask(b, '¿Cuál es el <b>ratio de endeudamiento</b>, calculado como pasivo exigible / (patrimonio neto + pasivo exigible)?'), r, [b.pe / b.pn, b.pn / (b.pn + b.pe), b.pc / b.at, b.pnc / b.at],
      'Endeudamiento = (PNC + PC) / (PN + PNC + PC)', `(${fmt(b.pnc, 0)} + ${fmt(b.pc, 0)}) / ${fmt(b.at, 0)} = <b>${ratio(r)}</b>`);
  },
  // Ratio de garantía (con la fórmula indicada)
  () => {
    const b = makeBalance(pick(['normal', 'corto', 'quiebra']));
    const r = b.at / b.pe;
    return calc(ask(b, '¿Cuál es el <b>ratio de garantía</b>, calculado como activo total / pasivo exigible?'), r, [b.pe / b.at, b.ac / b.pc, b.pn / b.pe, b.at / b.pc],
      'Garantía = activo total / (PNC + PC)', `${fmt(b.at, 0)} / (${fmt(b.pnc, 0)} + ${fmt(b.pc, 0)}) = <b>${ratio(r)}</b>${r < 1 ? ' (menor que 1: quiebra técnica)' : ''}`);
  },
  // Rentabilidad económica a partir de la cuenta de resultados
  () => {
    const at = rnd(10, 100) * 10000, roa = rnd(3, 20) / 100, baii = Math.round(at * roa / 100) * 100;
    const gf = Math.round(baii * rnd(10, 40) / 100 / 100) * 100;
    return calc(`Una empresa tiene un activo total de ${eur(at)}. Su beneficio antes de intereses e impuestos (BAII) es de ${eur(baii)} y ha pagado ${eur(gf)} de intereses. ¿Cuál es su <b>rentabilidad económica (ROA)</b>?`,
      baii / at, [(baii - gf) / at, ((baii - gf) * 0.75) / at, baii / (at / 2), gf / at], 'ROA = BAII / activo total', `${eur(baii)} / ${eur(at)} = <b>${pct(baii / at)}</b>`, pct);
  },
  // Rentabilidad financiera con impuesto
  () => {
    const pn = rnd(10, 150) * 1000, baii = rnd(5, 60) * 1000, gf = Math.round(baii * rnd(10, 40) / 100 / 100) * 100;
    const bn = (baii - gf) * 0.75;
    return calc(`Patrimonio neto: ${eur(pn)}. BAII: ${eur(baii)}. Gastos financieros: ${eur(gf)}. Impuesto sobre beneficios: 25 %. ¿Cuál es la <b>rentabilidad financiera (ROE)</b>?`,
      bn / pn, [baii / pn, (baii - gf) / pn, (baii * 0.75) / pn, bn / (pn * 2)], 'ROE = beneficio neto / PN · BN = (BAII − gastos financieros) × (1 − 25 %)',
      `BN = (${fmt(baii, 0)} − ${fmt(gf, 0)}) × 0,75 = ${eur(bn)} → ${eur(bn)} / ${eur(pn)} = <b>${pct(bn / pn)}</b>`, pct);
  },
  // Diagnóstico de la situación patrimonial
  () => {
    const tipo = pick(['normal', 'corto', 'quiebra', 'normal', 'corto', 'total']);
    const b = makeBalance(tipo);
    const wrong = Object.keys(SITS).filter((k) => k !== tipo).map((k) => SITS[k]);
    const { options, correctIndex } = makeOptions(SITS[tipo], wrong);
    const why = {
      total: 'No tiene deudas: todo el activo está financiado con patrimonio neto.',
      normal: `El fondo de maniobra es positivo (${eur(b.ac - b.pc)}) y el patrimonio neto también.`,
      corto: `El patrimonio neto es positivo, pero el fondo de maniobra es negativo (${eur(b.ac - b.pc)}).`,
      quiebra: `El patrimonio neto es negativo (${eur(b.pn)}): el activo no cubre todas las deudas.`,
    }[tipo];
    return { text: `<span class="xl-tag">Análisis del balance</span> ${ask(b, '¿En qué <b>situación patrimonial</b> se encuentra la empresa?')}`, options, correctIndex, formula: SITS[tipo], steps: why };
  },
];

const analysisCalc = (used, level = 'basic') => pick(level === 'advanced' ? calcAdvanced : calcEasy)();
analysisCalc.leveled = true;

module.exports = { analysisTheory: theory, analysisCalc, calcEasy, calcAdvanced, makeBalance };
